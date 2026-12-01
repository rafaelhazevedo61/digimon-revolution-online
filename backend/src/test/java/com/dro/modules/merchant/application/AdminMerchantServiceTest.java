package com.dro.modules.merchant.application;

import com.dro.modules.merchant.api.AdminMerchantDtos.*;
import com.dro.modules.merchant.infra.AdminMerchantRepository;
import com.dro.modules.merchant.infra.MerchantRepository;
import com.dro.modules.inventory.domain.ItemDefinition;
import com.dro.modules.inventory.infra.ItemDefinitionRepository;
import com.dro.modules.digimon.domain.enums.Stage;
import com.dro.shared.audit.TransactionAuditPublisher;
import com.dro.shared.exception.*;
import org.junit.jupiter.api.*;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class AdminMerchantServiceTest {
    final AdminMerchantRepository repository=mock(AdminMerchantRepository.class);
    final ItemDefinitionRepository items=mock(ItemDefinitionRepository.class);
    final TransactionAuditPublisher audit=mock(TransactionAuditPublisher.class);
    final MerchantRepository stock=mock(MerchantRepository.class);
    final AdminMerchantService service=new AdminMerchantService(repository,items,audit,stock,6);
    final UUID actor=UUID.randomUUID();
    List<Entry> rows;
    Entry entry(int id,Group group,boolean active){return new Entry(id,"ITEM_"+id,"Item "+id,"COMMON",group,100,2,Stage.BABY,active);}
    Save save(String code,Group group,boolean active){return new Save(code,group,200,3,Stage.ROOKIE,active);}
    @BeforeEach void defaults(){
        rows=new ArrayList<>(List.of(entry(1,Group.BASIC,true),entry(2,Group.BASIC,true),entry(3,Group.BASIC,true),
                entry(4,Group.PROGRESSION,true),entry(5,Group.PROGRESSION,true),entry(6,Group.SPECIAL,true)));
        when(repository.list()).thenAnswer(i->List.copyOf(rows));
        lenient().when(items.findByCode(anyString())).thenAnswer(i->Optional.of(ItemDefinition.builder().code(i.getArgument(0)).name("Item").rarity("COMMON").build()));
    }
    @Test void addingExistingItemDefinitionLocksBeforeReadingAndCreatesNewCatalogEntry(){
        Save request=save("ITEM_7",Group.BASIC,true);when(repository.create(request)).thenReturn(7);
        var result=service.save(actor,null,request);assertEquals(7,result.id());assertEquals(200,result.priceBits());
        var order=inOrder(repository,stock);order.verify(repository).lockCatalog();order.verify(repository).list();order.verify(stock).stock(any());order.verify(repository).create(request);
        verify(audit).success(startsWith("merchant-admin:"),eq("ADMIN_MERCHANT_CATALOG_CREATED"),eq("MERCHANT_CATALOG"),eq("7"),anyMap());
    }
    @Test void duplicateItemIsRejectedEvenWhenExistingEntryIsInactive(){
        rows.add(entry(7,Group.BASIC,false));
        assertThrows(ConflictException.class,()->service.save(actor,null,save("ITEM_7",Group.BASIC,true)));
        verify(repository,never()).create(any());verifyNoInteractions(audit);
    }
    @Test void deactivatingLastRequiredEntryInEachGroupIsRejected(){
        for(int id:List.of(1,4,6))assertThrows(ConflictException.class,()->service.active(actor,id,false));
        verify(repository,never()).update(anyInt(),any());verifyNoInteractions(audit);
    }
    @Test void movingEntryToAnotherGroupCannotBreakMinimum(){
        assertThrows(ConflictException.class,()->service.save(actor,1,save("ITEM_1",Group.SPECIAL,true)));
        verify(repository,never()).update(anyInt(),any());
    }
    @Test void deactivationSucceedsAfterReplacementIsAdded(){
        rows.add(entry(7,Group.BASIC,true));var result=service.active(actor,1,false);
        verify(stock).stock(any());assertFalse(result.active());verify(repository).update(1,new Save("ITEM_1",Group.BASIC,100,2,Stage.BABY,false));
        verify(audit).success(anyString(),eq("ADMIN_MERCHANT_CATALOG_ACTIVE_CHANGED"),anyString(),eq("1"),anyMap());
    }
    @Test void repeatedDesiredStatusDoesNotToggleBackOrCreateNewAudit(){
        assertTrue(service.active(actor,1,true).active());verify(repository,never()).update(anyInt(),any());verifyNoInteractions(audit,stock);
    }
    @Test void editingPriceAndLimitRetainsItemIdentityAndWritesOnlyCatalog(){
        Save request=save("ITEM_1",Group.BASIC,true);var result=service.save(actor,1,request);
        assertEquals(1,result.id());verify(repository).update(1,request);verify(repository,never()).create(any());
    }
    @Test void unknownItemAndEntryCannotBeSaved(){
        when(items.findByCode("MISSING")).thenReturn(Optional.empty());
        assertThrows(NotFoundException.class,()->service.save(actor,null,save("MISSING",Group.BASIC,true)));
        assertThrows(NotFoundException.class,()->service.save(actor,999,save("ITEM_1",Group.BASIC,true)));
        verify(repository,never()).create(any());verify(repository,never()).update(anyInt(),any());
    }
    @Test void invalidPriceLimitOrStatusAreRejectedBeforeMutation(){
        assertThrows(BadRequestException.class,()->service.save(actor,null,new Save("X",Group.BASIC,0,1,Stage.BABY,true)));
        assertThrows(BadRequestException.class,()->service.save(actor,null,new Save("X",Group.BASIC,1,100,Stage.BABY,true)));
        assertThrows(BadRequestException.class,()->service.save(actor,null,new Save("X",null,1,1,Stage.BABY,true)));
        assertThrows(BadRequestException.class,()->service.active(actor,1,null));
        verify(repository,never()).lockCatalog();verifyNoInteractions(audit);
    }
    @Test void searchTrimsInputAndRejectsUnboundedRequests(){
        service.search("  cristal  ");verify(repository).items("cristal");
        assertThrows(BadRequestException.class,()->service.search("x".repeat(101)));
    }
}
