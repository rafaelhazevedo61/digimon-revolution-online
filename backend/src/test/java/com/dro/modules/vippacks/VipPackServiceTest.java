package com.dro.modules.vippacks;
import com.dro.modules.loot.infra.ChestDefinitionRepository;
import com.dro.modules.loot.domain.ChestDefinitionEntity;
import com.dro.shared.audit.AdminAuditService;
import com.dro.shared.exception.*;
import org.springframework.dao.DuplicateKeyException;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static com.dro.modules.vippacks.VipPackDtos.*;
import java.util.*;
class VipPackServiceTest {
 final VipPackRepository repository=mock(VipPackRepository.class);
 final ChestDefinitionRepository chests=mock(ChestDefinitionRepository.class);
 final AdminAuditService audit=mock(AdminAuditService.class);
 final VipPackService service=new VipPackService(repository,chests,audit);
 Save request(boolean active,Integer version){return new Save("VIP_PACK_TEST","CHEST_TEST",100,null,null,active,10,version);}
 ChestDefinitionEntity chest(){var chest=mock(ChestDefinitionEntity.class,RETURNS_DEEP_STUBS);when(chest.isActive()).thenReturn(true);when(chest.getLootTable().isActive()).thenReturn(true);when(chests.findWithCatalogByCode("CHEST_TEST")).thenReturn(Optional.of(chest));return chest;}
 @Test void catalogSupportsManualOrdersButPacksAreOptIn(){when(repository.list(true)).thenReturn(List.of());var result=service.catalog();assertTrue(result.purchaseEnabled());verify(repository).list(true);verifyNoInteractions(audit,chests);}
 @Test void activeOfferRequiresUsableChest(){var chest=chest();when(chest.isActive()).thenReturn(false);assertThrows(BadRequestException.class,()->service.save("token",null,request(true,null)));verify(repository,never()).create(any());}
 @Test void inactiveLootTableCannotBePublished(){var chest=chest();when(chest.getLootTable().isActive()).thenReturn(false);assertThrows(BadRequestException.class,()->service.save("token",null,request(true,null)));verify(repository,never()).create(any());}
 @Test void missingChestIsRejected(){when(chests.findWithCatalogByCode("CHEST_TEST")).thenReturn(Optional.empty());assertThrows(BadRequestException.class,()->service.save("token",null,request(true,null)));verifyNoInteractions(repository,audit);}
 @Test void staleUpdateCannotOverwriteNewOffer(){chest();when(repository.update(any())).thenReturn(false);assertThrows(ConflictException.class,()->service.save("token","VIP_PACK_TEST",request(true,0)));verifyNoInteractions(audit);}
 @Test void duplicateCodeIsReportedAsConflict(){chest();doThrow(new DuplicateKeyException("duplicate")).when(repository).create(any());assertThrows(ConflictException.class,()->service.save("token",null,request(true,null)));verifyNoInteractions(audit);}
 @Test void immutableCodeAndVersionAreRequiredOnEdit(){assertThrows(BadRequestException.class,()->service.save("token","OTHER",request(true,0)));assertThrows(BadRequestException.class,()->service.save("token","VIP_PACK_TEST",request(true,null)));verifyNoInteractions(repository,audit,chests);}
 @Test void canHidePackEvenIfChestWasDisabled(){var chest=chest();when(chest.isActive()).thenReturn(false);var r=request(false,0);when(repository.update(r)).thenReturn(true);when(repository.list(false)).thenReturn(List.of(new Pack(r.code(),r.chestCode(),"Test","Description",100,null,null,false,10,1)));assertFalse(service.save("token",r.code(),r).active());verify(audit).success(eq("token"),eq("ADMIN_VIP_PACK_SAVED"),eq("VipPack"),eq(r.code()),eq("update"),anyString(),anyMap());}
 @Test void checkoutRequiresRealHttpsQrPriceAndVisibility(){for(var r:List.of(new Save("VIP_PACK_TEST","CHEST_TEST",100,990,null,true,0,0,true,null),new Save("VIP_PACK_TEST","CHEST_TEST",100,null,null,true,0,0,true,"https://game.test/qr.png"),new Save("VIP_PACK_TEST","CHEST_TEST",100,990,null,false,0,0,true,"https://game.test/qr.png"))){assertThrows(BadRequestException.class,()->service.save("token",r.code(),r));}verifyNoInteractions(repository,audit,chests);}
}
