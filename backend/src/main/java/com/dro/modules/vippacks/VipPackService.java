package com.dro.modules.vippacks;

import com.dro.modules.loot.infra.ChestDefinitionRepository;
import com.dro.shared.audit.AdminAuditService;
import com.dro.shared.exception.*;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
import static com.dro.modules.vippacks.VipPackDtos.*;

@Service
public class VipPackService {
 private final VipPackRepository repository;
 private final ChestDefinitionRepository chests;
 private final AdminAuditService audit;
 public VipPackService(VipPackRepository repository,ChestDefinitionRepository chests,AdminAuditService audit) {this.repository=repository;this.chests=chests;this.audit=audit;}
 @Transactional(readOnly=true) public Catalog catalog(){return new Catalog(true,repository.list(true));}
 @Transactional(readOnly=true) public List<Pack> list(){return repository.list(false);}
 @Transactional(readOnly=true) public List<Chest> chests(){return repository.chests();}
 static boolean validPaymentQr(String value){
  if(value==null||value.isBlank()||value.length()>1000)return false;
  try{var uri=java.net.URI.create(value);return "https".equalsIgnoreCase(uri.getScheme())&&uri.getHost()!=null&&uri.getUserInfo()==null&&uri.getFragment()==null;}catch(IllegalArgumentException e){return false;}
 }
 @Transactional public Pack save(String authorization,String code,Save request) {
  if(code!=null&&(!code.equals(request.code())||request.version()==null))throw new BadRequestException("Código e versão da oferta são obrigatórios e o código não pode ser alterado");
  if(Boolean.TRUE.equals(request.ordersEnabled())&&(!Boolean.TRUE.equals(request.active())||request.priceInCents()==null||!validPaymentQr(request.qrImageUrl())))throw new BadRequestException("Para aceitar pedidos, configure uma oferta visível, preço e URL HTTPS do QR Code real");
  if(request.qrImageUrl()!=null&&!request.qrImageUrl().isBlank()&&!validPaymentQr(request.qrImageUrl()))throw new BadRequestException("Informe uma URL HTTPS válida para a imagem do QR Code");
  var chest=chests.findWithCatalogByCode(request.chestCode()).orElseThrow(()->new BadRequestException("Baú não encontrado"));
  if(Boolean.TRUE.equals(request.active())&&(!chest.isActive()||chest.getLootTable()==null||!chest.getLootTable().isActive()||chest.getItemDefinition()==null))throw new BadRequestException("Escolha um baú ativo com tabela de loot ativa e item associado");
  if(code==null){try{repository.create(request);}catch(DuplicateKeyException e){throw new ConflictException("Já existe um pack com esse código");}}
  else if(!repository.update(request))throw new ConflictException("A oferta mudou ou não existe. Atualize o catálogo antes de salvar");
  Pack saved=repository.list(false).stream().filter(p->p.code().equals(request.code())).findFirst().orElseThrow(()->new NotFoundException("Pack não encontrado"));
  Map<String,Object> metadata=new LinkedHashMap<>();
  metadata.put("ordersEnabled",saved.ordersEnabled());metadata.put("chestCode",saved.chestCode());metadata.put("quantity",saved.quantity());metadata.put("priceInCents",saved.priceInCents());metadata.put("purchaseLimit",saved.purchaseLimit());metadata.put("active",saved.active());metadata.put("sortOrder",saved.sortOrder());metadata.put("version",saved.version());
  audit.success(authorization,"ADMIN_VIP_PACK_SAVED","VipPack",saved.code(),code==null?"create":"update","Catálogo de packs VIP atualizado",metadata);
  return saved;
 }
}
