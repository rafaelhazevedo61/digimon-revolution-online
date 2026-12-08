package com.dro.modules.vippacks;

import com.dro.modules.player.infra.PlayerRepository;
import com.dro.modules.inventory.infra.*;
import com.dro.modules.inventory.application.AddItemUseCase;
import com.dro.shared.audit.*;
import com.dro.shared.exception.*;
import com.dro.shared.util.TokenExtractor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
import static com.dro.modules.vippacks.VipOrderDtos.*;

/** Each state transition, inventory grant and audit shares the same SQL transaction. */
@Service
public class VipOrderService {
 private final VipOrderRepository orders;
 private final PlayerRepository players;
 private final ItemDefinitionRepository items;
 private final InventoryRepository inventory;
 private final AddItemUseCase grant;
 private final TransactionAuditPublisher audit;
 private final AdminAuditService adminAudit;
 public VipOrderService(VipOrderRepository orders,PlayerRepository players,ItemDefinitionRepository items,InventoryRepository inventory,AddItemUseCase grant,TransactionAuditPublisher audit,AdminAuditService adminAudit){this.orders=orders;this.players=players;this.items=items;this.inventory=inventory;this.grant=grant;this.audit=audit;this.adminAudit=adminAudit;}
 @Transactional public Order create(UUID player,Create request){
  players.findByIdForUpdate(player).orElseThrow(()->new NotFoundException("Jogador não encontrado"));
  var previous=orders.previous(player,request.requestId());
  if(previous.isPresent()){
   Order order=previous.get().order();
   if(!order.packCode().equals(request.packCode())||order.priceInCents()!=request.expectedPriceInCents())throw new ConflictException("Identificador já utilizado em outro pedido");
   return order;
  }
  Offer offer=orders.offer(request.packCode()).orElseThrow(()->new NotFoundException("Pack indisponível"));
  if(!offer.ordersEnabled()||offer.priceInCents()==null||!VipPackService.validPaymentQr(offer.qrImageUrl()))throw new ConflictException("Este pack ainda não aceita pedidos");
  if(offer.priceInCents()!=request.expectedPriceInCents()||offer.version()!=request.expectedVersion())throw new ConflictException("O preço mudou. Atualize a loja antes de criar o pedido");
  if(orders.openPack(player,offer.code()))throw new ConflictException("Você já possui um pedido aberto para este pack. Consulte Meus pedidos");
  if(orders.open(player)>=5)throw new ConflictException("Você já possui cinco pedidos abertos");
  if(offer.purchaseLimit()!=null&&orders.reserved(player,offer.code())>=offer.purchaseLimit())throw new ConflictException("Limite de compra deste pack atingido");
  Stored stored=orders.insert(player,request.requestId(),offer);
  audit.success("vip-order-created:"+stored.order().id(),"VIP_ORDER_CREATED","VIP_ORDER",stored.order().id().toString(),payload(stored));
  return stored.order();
 }
 @Transactional(readOnly=true) public Page list(UUID player,int page){var rows=orders.list(player,offset(page));return new Page(rows.stream().limit(20).toList(),rows.size()>20);}
 @Transactional(readOnly=true) public AdminPage adminList(Status status,int page){var rows=orders.adminList(status,offset(page));return new AdminPage(rows.stream().limit(20).toList(),rows.size()>20);}
 private int offset(int page){if(page<0||page>10000)throw new BadRequestException("Página inválida");return page*20;}
 @Transactional public Order submit(UUID player,UUID id){
  Stored stored=orders.lock(id,player).orElseThrow(()->new NotFoundException("Pedido não encontrado"));
  if(stored.order().status()==Status.UNDER_REVIEW||stored.order().status()==Status.DELIVERED)return stored.order();
  if(stored.order().status()!=Status.WAITING_PAYMENT)throw new ConflictException("Pedido cancelado");
  orders.submit(id);audit.success("vip-order-submitted:"+id,"VIP_ORDER_SUBMITTED","VIP_ORDER",id.toString(),payload(stored));
  return orders.lock(id,player).orElseThrow().order();
 }
 @Transactional public Order cancel(UUID player,UUID id){
  Stored stored=orders.lock(id,player).orElseThrow(()->new NotFoundException("Pedido não encontrado"));
  if(stored.order().status()==Status.CANCELLED)return stored.order();
  if(stored.order().status()!=Status.WAITING_PAYMENT)throw new ConflictException("Pedidos em análise só podem ser cancelados pelo suporte");
  orders.cancel(id,"Cancelado pelo jogador",null);
  audit.success("vip-order-cancelled:"+id,"VIP_ORDER_CANCELLED","VIP_ORDER",id.toString(),payload(stored));
  return orders.lock(id,player).orElseThrow().order();
 }
 @Transactional public Order approve(String authorization,UUID id,Approve request){
  UUID admin=TokenExtractor.extractPlayerId(authorization);
  Stored stored=orders.lockAdmin(id).orElseThrow(()->new NotFoundException("Pedido não encontrado"));
  if(stored.order().status()==Status.DELIVERED)return stored.order(); // Idempotent: no second inventory grant/audit.
  if(stored.order().status()!=Status.UNDER_REVIEW)throw new ConflictException("Somente pedidos em análise podem ser aprovados");
  players.findByIdForUpdate(stored.playerId()).orElseThrow(()->new NotFoundException("Jogador não encontrado"));
  var item=items.findByCode(stored.itemCode()).orElseThrow(()->new NotFoundException("Item do pedido indisponível"));
  if(!"CHEST".equalsIgnoreCase(item.getCategory()))throw new ConflictException("O item do pedido não é mais um baú. Procure o suporte");
  long current=inventory.findByPlayerIdAndItemDefinitionIdForUpdate(stored.playerId(),item.getId()).map(i->(long)i.getQuantity()).orElse(0L);
  long total=current+stored.order().quantity();
  if(total>Integer.MAX_VALUE||(item.getMaxStack()!=null&&total>item.getMaxStack()))throw new UnprocessableException("Inventário sem espaço para o pack inteiro. O pedido permanece em análise");
  grant.addMaterialToPlayer(stored.playerId(),item,stored.order().quantity());
  try{orders.delivered(id,admin,request.paymentReference().strip().toUpperCase(Locale.ROOT));}
  catch(org.springframework.dao.DuplicateKeyException e){throw new ConflictException("Identificador de pagamento já utilizado em outro pedido");}
  audit.success("vip-order-delivered:"+id,"VIP_ORDER_DELIVERED","VIP_ORDER",id.toString(),payload(stored));
  adminAudit.success(authorization,"ADMIN_VIP_ORDER_APPROVED","VIP_ORDER",id.toString(),"approve","Pagamento conferido e pack entregue",payload(stored));
  return orders.lockAdmin(id).orElseThrow().order();
 }
 @Transactional public Order adminCancel(String authorization,UUID id,Cancel request){
  UUID admin=TokenExtractor.extractPlayerId(authorization);
  Stored stored=orders.lockAdmin(id).orElseThrow(()->new NotFoundException("Pedido não encontrado"));
  if(stored.order().status()==Status.CANCELLED)return stored.order();
  if(stored.order().status()==Status.DELIVERED)throw new ConflictException("Pedido entregue não pode ser cancelado. Reembolso exige tratamento pelo suporte");
  if(request.reason().isBlank())throw new BadRequestException("Informe o motivo do cancelamento");
  orders.cancel(id,request.reason().strip(),admin);
  adminAudit.success(authorization,"ADMIN_VIP_ORDER_CANCELLED","VIP_ORDER",id.toString(),"cancel","Pedido cancelado após conferência manual",payload(stored));
  return orders.lockAdmin(id).orElseThrow().order();
 }
 private Map<String,Object> payload(Stored stored){Order order=stored.order();return Map.of("playerId",stored.playerId().toString(),"orderId",order.id().toString(),"packCode",order.packCode(),"itemCode",stored.itemCode(),"itemName",order.chestName(),"quantity",order.quantity(),"priceInCents",order.priceInCents());}
}
