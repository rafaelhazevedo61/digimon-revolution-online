package com.dro.modules.vippacks;

import com.dro.modules.player.infra.PlayerRepository;
import com.dro.modules.player.domain.Player;
import com.dro.modules.inventory.infra.*;
import com.dro.modules.inventory.domain.*;
import com.dro.modules.inventory.application.AddItemUseCase;
import com.dro.shared.audit.*;
import com.dro.shared.exception.*;
import com.dro.shared.security.*;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import java.time.Instant;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static com.dro.modules.vippacks.VipOrderDtos.*;

class VipOrderServiceTest {
 final VipOrderRepository orders=mock(VipOrderRepository.class);
 final PlayerRepository players=mock(PlayerRepository.class);
 final ItemDefinitionRepository items=mock(ItemDefinitionRepository.class);
 final InventoryRepository inventory=mock(InventoryRepository.class);
 final AddItemUseCase grant=mock(AddItemUseCase.class);
 final TransactionAuditPublisher audit=mock(TransactionAuditPublisher.class);
 final AdminAuditService adminAudit=mock(AdminAuditService.class);
 final VipOrderService service=new VipOrderService(orders,players,items,inventory,grant,audit,adminAudit);
 final UUID player=UUID.randomUUID(),admin=UUID.randomUUID(),id=UUID.randomUUID(),request=UUID.randomUUID();
 final String token=JwtTokenCodec.create(Map.of("sub",admin.toString(),"iss",JwtSettings.getIssuer(),"exp",Instant.now().plusSeconds(3600).getEpochSecond()),JwtSettings.getSecret());
 Order order(Status status){return new Order(id,"VIP_PACK_MEGA","CHEST_FRAGMENT_MEGA","Baú Mega",100,990,"https://game.test/qr.png",status,Instant.now(),status==Status.WAITING_PAYMENT?null:Instant.now(),status==Status.DELIVERED?Instant.now():null,null);}
 Stored stored(Status status){return new Stored(player,request,"CHEST_FRAGMENT_MEGA",order(status));}
 Offer offer(boolean enabled,Integer limit){return new Offer("VIP_PACK_MEGA","CHEST_FRAGMENT_MEGA","Baú Mega","CHEST_FRAGMENT_MEGA",100,990,limit,enabled,"https://game.test/qr.png",0);}
 Create create(){return new Create(request,"VIP_PACK_MEGA",990);}
 @BeforeEach void setup(){when(players.findByIdForUpdate(player)).thenReturn(Optional.of(mock(Player.class)));}
 @Test void creatingSnapshotsServerOfferAndDoesNotGrantOrCharge(){var offer=offer(true,2);when(orders.offer(offer.code())).thenReturn(Optional.of(offer));when(orders.insert(player,request,offer)).thenReturn(stored(Status.WAITING_PAYMENT));assertEquals(990,service.create(player,create()).priceInCents());verify(orders).insert(player,request,offer);verifyNoInteractions(grant,inventory,items,adminAudit);}
 @Test void retryReturnsSameOrderEvenAfterPriceOrCatalogChanges(){when(orders.previous(player,request)).thenReturn(Optional.of(stored(Status.DELIVERED)));assertEquals(id,service.create(player,create()).id());verify(orders,never()).offer(any());verify(orders,never()).insert(any(),any(),any());verifyNoInteractions(grant,audit);}
 @Test void requestIdCannotBeReusedForOtherPriceOrPack(){when(orders.previous(player,request)).thenReturn(Optional.of(stored(Status.WAITING_PAYMENT)));assertThrows(ConflictException.class,()->service.create(player,new Create(request,"OTHER",990)));assertThrows(ConflictException.class,()->service.create(player,new Create(request,"VIP_PACK_MEGA",1990)));}
 @Test void disabledCheckoutCannotCreateOrder(){when(orders.offer("VIP_PACK_MEGA")).thenReturn(Optional.of(offer(false,null)));assertThrows(ConflictException.class,()->service.create(player,create()));verify(orders,never()).insert(any(),any(),any());}
 @Test void changedPriceCannotSilentlyChangeAgreedAmount(){when(orders.offer("VIP_PACK_MEGA")).thenReturn(Optional.of(offer(true,null)));assertThrows(ConflictException.class,()->service.create(player,new Create(request,"VIP_PACK_MEGA",890)));}
 @Test void accountLimitCountsReservedAndDeliveredOrders(){when(orders.offer("VIP_PACK_MEGA")).thenReturn(Optional.of(offer(true,2)));when(orders.reserved(player,"VIP_PACK_MEGA")).thenReturn(2);assertThrows(ConflictException.class,()->service.create(player,create()));verify(orders,never()).insert(any(),any(),any());}
 @Test void duplicateOpenPackAndTooManyOpenOrdersAreRejected(){when(orders.offer("VIP_PACK_MEGA")).thenReturn(Optional.of(offer(true,null)));when(orders.openPack(player,"VIP_PACK_MEGA")).thenReturn(true);assertThrows(ConflictException.class,()->service.create(player,create()));when(orders.openPack(player,"VIP_PACK_MEGA")).thenReturn(false);when(orders.open(player)).thenReturn(5);assertThrows(ConflictException.class,()->service.create(player,create()));}
 @Test void playerCannotSubmitOrCancelSomeoneElsesOrder(){when(orders.lock(id,player)).thenReturn(Optional.empty());assertThrows(NotFoundException.class,()->service.submit(player,id));assertThrows(NotFoundException.class,()->service.cancel(player,id));verifyNoInteractions(grant,audit);}
 @Test void reportingPaymentDoesNotDeliverAndReplayIsHarmless(){when(orders.lock(id,player)).thenReturn(Optional.of(stored(Status.WAITING_PAYMENT)),Optional.of(stored(Status.UNDER_REVIEW)),Optional.of(stored(Status.UNDER_REVIEW)));assertEquals(Status.UNDER_REVIEW,service.submit(player,id).status());assertEquals(Status.UNDER_REVIEW,service.submit(player,id).status());verify(orders,times(1)).submit(id);verifyNoInteractions(grant,adminAudit);}
 @Test void playerCannotCancelAfterReportingPayment(){when(orders.lock(id,player)).thenReturn(Optional.of(stored(Status.UNDER_REVIEW)));assertThrows(ConflictException.class,()->service.cancel(player,id));verify(orders,never()).cancel(any(),any(),any());}
 @Test void waitingOrCancelledOrderCannotBeApproved(){for(Status status:List.of(Status.WAITING_PAYMENT,Status.CANCELLED)){when(orders.lockAdmin(id)).thenReturn(Optional.of(stored(status)));assertThrows(ConflictException.class,()->service.approve(token,id,new Approve("TX-"+id)));}verifyNoInteractions(grant,audit,adminAudit);}
 @Test void approvalCreditsSnapshotOnceAndAuditsOnce(){var item=mock(ItemDefinition.class);when(item.getId()).thenReturn(5L);when(item.getCategory()).thenReturn("CHEST");when(item.getMaxStack()).thenReturn(1000);when(items.findByCode("CHEST_FRAGMENT_MEGA")).thenReturn(Optional.of(item));when(orders.lockAdmin(id)).thenReturn(Optional.of(stored(Status.UNDER_REVIEW)),Optional.of(stored(Status.DELIVERED)),Optional.of(stored(Status.DELIVERED)));assertEquals(Status.DELIVERED,service.approve(token,id,new Approve("TX-"+id)).status());service.approve(token,id,new Approve("TX-"+id));verify(grant,times(1)).addMaterialToPlayer(player,item,100);verify(orders,times(1)).delivered(id,admin,("TX-"+id).toUpperCase(Locale.ROOT));verify(audit,times(1)).success(eq("vip-order-delivered:"+id),eq("VIP_ORDER_DELIVERED"),any(),any(),anyMap());verify(adminAudit,times(1)).success(any(),eq("ADMIN_VIP_ORDER_APPROVED"),any(),any(),any(),any(),anyMap());}
 @Test void fullInventoryLeavesOrderUnderReviewWithoutPartialGrant(){var item=mock(ItemDefinition.class);when(item.getId()).thenReturn(5L);when(item.getCategory()).thenReturn("CHEST");when(item.getMaxStack()).thenReturn(100);when(items.findByCode(any())).thenReturn(Optional.of(item));var existing=new InventoryItem();existing.setQuantity(50);when(inventory.findByPlayerIdAndItemDefinitionIdForUpdate(player,5L)).thenReturn(Optional.of(existing));when(orders.lockAdmin(id)).thenReturn(Optional.of(stored(Status.UNDER_REVIEW)));assertThrows(UnprocessableException.class,()->service.approve(token,id,new Approve("TX-"+id)));verifyNoInteractions(grant,audit,adminAudit);verify(orders,never()).delivered(any(),any(),any());}
 @Test void grantFailureCannotMarkOrderDelivered(){var item=mock(ItemDefinition.class);when(item.getId()).thenReturn(5L);when(item.getCategory()).thenReturn("CHEST");when(item.getMaxStack()).thenReturn(null);when(items.findByCode(any())).thenReturn(Optional.of(item));when(orders.lockAdmin(id)).thenReturn(Optional.of(stored(Status.UNDER_REVIEW)));doThrow(new IllegalStateException("inventory error")).when(grant).addMaterialToPlayer(player,item,100);assertThrows(IllegalStateException.class,()->service.approve(token,id,new Approve("TX-"+id)));verify(orders,never()).delivered(any(),any(),any());verifyNoInteractions(audit,adminAudit);}
 @Test void deliveredOrderCannotBeCancelled(){when(orders.lockAdmin(id)).thenReturn(Optional.of(stored(Status.DELIVERED)));assertThrows(ConflictException.class,()->service.adminCancel(token,id,new Cancel("teste")));verify(orders,never()).cancel(any(),any(),any());}
 @Test void adminCancellationRequiresReasonAndDoesNotGrant(){when(orders.lockAdmin(id)).thenReturn(Optional.of(stored(Status.UNDER_REVIEW)),Optional.of(stored(Status.CANCELLED)));assertEquals(Status.CANCELLED,service.adminCancel(token,id,new Cancel("Pagamento não localizado")).status());verify(orders).cancel(id,"Pagamento não localizado",admin);verifyNoInteractions(grant);}
 @Test void pageBoundsPreventUnboundedQueries(){assertThrows(BadRequestException.class,()->service.list(player,-1));assertThrows(BadRequestException.class,()->service.adminList(null,10001));verifyNoInteractions(orders);}
 @Test void qrConfigurationRejectsUnsafeUrls(){for(String url:List.of("javascript:alert(1)","http://game.test/a.png","https://user:pass@game.test/a.png","/assets/img/vip/qr-vip-1.svg"))assertFalse(VipPackService.validPaymentQr(url));assertTrue(VipPackService.validPaymentQr("https://game.test/real-qr.png"));}
 @Test void staleCatalogVersionCannotCreateAnOrder(){when(orders.offer("VIP_PACK_MEGA")).thenReturn(Optional.of(offer(true,null)));assertThrows(ConflictException.class,()->service.create(player,new Create(request,"VIP_PACK_MEGA",990,1)));verify(orders,never()).insert(any(),any(),any());}
 @Test void reusedPaymentReferenceReturnsConflictWithoutAudit(){var item=mock(ItemDefinition.class);when(item.getId()).thenReturn(5L);when(item.getCategory()).thenReturn("CHEST");when(item.getMaxStack()).thenReturn(null);when(items.findByCode(any())).thenReturn(Optional.of(item));when(orders.lockAdmin(id)).thenReturn(Optional.of(stored(Status.UNDER_REVIEW)));doThrow(new org.springframework.dao.DuplicateKeyException("payment reused")).when(orders).delivered(any(),any(),any());assertThrows(ConflictException.class,()->service.approve(token,id,new Approve("TXID-1")));verifyNoInteractions(audit,adminAudit);}
}
