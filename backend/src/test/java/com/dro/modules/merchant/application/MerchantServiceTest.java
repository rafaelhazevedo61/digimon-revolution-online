package com.dro.modules.merchant.application;

import com.dro.modules.merchant.api.MerchantDtos.*;
import com.dro.modules.merchant.infra.MerchantRepository;
import com.dro.modules.merchant.infra.MerchantRepository.Stock;
import com.dro.modules.inventory.application.AddItemUseCase;
import com.dro.modules.inventory.domain.ItemDefinition;
import com.dro.modules.inventory.infra.ItemDefinitionRepository;
import com.dro.modules.player.domain.Player;
import com.dro.modules.player.infra.PlayerRepository;
import com.dro.shared.audit.TransactionAuditPublisher;
import com.dro.shared.exception.*;
import org.junit.jupiter.api.*;
import java.time.*;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class MerchantServiceTest {
    MerchantRepository repository=mock(MerchantRepository.class);
    PlayerRepository players=mock(PlayerRepository.class);
    ItemDefinitionRepository items=mock(ItemDefinitionRepository.class);
    AddItemUseCase grant=mock(AddItemUseCase.class);
    TransactionAuditPublisher audit=mock(TransactionAuditPublisher.class);
    UUID playerId=UUID.randomUUID(),requestId=UUID.randomUUID();
    Clock clock=Clock.fixed(Instant.parse("2026-11-30T12:00:00Z"),ZoneOffset.UTC);
    MerchantRotation rotation=MerchantRotation.at(clock.instant(),6);
    MerchantService service=new MerchantService(repository,players,items,grant,audit,6,clock);
    Player player=Player.builder().id(playerId).bits(100000).build();
    Stock offer=new Stock(1,"CHEST_FRAGMENT_ROOKIE","Baú Rookie","Fragmentos","RARE","BASIC",25000,2,1);
    ItemDefinition item=ItemDefinition.builder().id(1L).code(offer.code()).name(offer.name()).build();
    Buy request(int quantity){return new Buy(requestId,rotation.id(),1,quantity);}
    @BeforeEach void defaults(){
        lenient().when(players.findByIdForUpdate(playerId)).thenReturn(Optional.of(player));
        lenient().when(players.findById(playerId)).thenReturn(Optional.of(player));
        lenient().when(repository.stock(any())).thenReturn(List.of(offer));
        lenient().when(repository.stage(playerId)).thenReturn(2);
        lenient().when(items.findByCode(offer.code())).thenReturn(Optional.of(item));
    }
    @Test void purchasesSpendCorrectBitsAndGrantOnlyToAuthenticatedAccount(){
        Receipt receipt=service.buy(playerId,request(2));
        assertEquals(50000,receipt.totalBits());assertEquals(50000,player.getBits());
        verify(players).findByIdForUpdate(playerId);verify(grant).addMaterialToPlayer(playerId,item,2);
        verify(repository).save(playerId,receipt);verify(audit).success(eq("merchant:"+playerId+":"+requestId),eq("MERCHANT_PURCHASED"),eq("PLAYER"),eq(playerId.toString()),anyMap());
    }
    @Test void repeatedRequestReturnsOriginalReceiptWithoutChargingAgainEvenAfterRotation(){
        Receipt original=new Receipt(requestId,"old-rotation",1,"Baú",1,25000,75000,clock.instant());
        when(repository.receipt(playerId,requestId)).thenReturn(Optional.of(original));
        assertSame(original,service.buy(playerId,new Buy(requestId,"old-rotation",1,1)));
        assertEquals(100000,player.getBits());verifyNoInteractions(grant,audit);verify(repository,never()).stock(any());
    }
    @Test void requestIdentifierCannotBeReusedForDifferentQuantity(){
        when(repository.receipt(playerId,requestId)).thenReturn(Optional.of(new Receipt(requestId,rotation.id(),1,"Baú",1,25000,75000,clock.instant())));
        assertThrows(ConflictException.class,()->service.buy(playerId,request(2)));verifyNoInteractions(grant,audit);
    }
    @Test void oldStockCannotBePurchased(){
        assertThrows(ConflictException.class,()->service.buy(playerId,new Buy(requestId,"old",1,1)));
        verify(repository,never()).stock(any());verifyNoInteractions(grant);
    }
    @Test void exhaustedIndividualStockRejectsPurchase(){
        when(repository.used(playerId,rotation.id())).thenReturn(Map.of(1,2));
        assertThrows(ConflictException.class,()->service.buy(playerId,request(1)));assertEquals(100000,player.getBits());verifyNoInteractions(grant,audit);
    }
    @Test void insufficientProgressionCannotBeBypassed(){
        when(repository.stage(playerId)).thenReturn(0);
        assertThrows(BadRequestException.class,()->service.buy(playerId,request(1)));verifyNoInteractions(grant,audit);
    }
    @Test void insufficientBitsAndOverflowAreRejectedBeforeGrant(){
        player.setBits(100);assertThrows(UnprocessableException.class,()->service.buy(playerId,request(1)));verifyNoInteractions(grant,audit);
    }
    @Test void stackFailureCannotLeaveDebitOrReceipt(){
        doThrow(new UnprocessableException("Inventário cheio")).when(grant).addMaterialToPlayer(playerId,item,1);
        assertThrows(UnprocessableException.class,()->service.buy(playerId,request(1)));
        assertEquals(100000,player.getBits());verify(repository,never()).save(any(),any());verifyNoInteractions(audit);
    }
    @Test void unknownOfferAndInvalidQuantitiesAreRejected(){
        assertThrows(NotFoundException.class,()->service.buy(playerId,new Buy(requestId,rotation.id(),99,1)));
        assertThrows(BadRequestException.class,()->service.buy(playerId,request(0)));
        assertThrows(BadRequestException.class,()->service.buy(playerId,request(100)));verifyNoInteractions(grant);
    }
    @Test void overviewContainsPersonalStockAndLocksWithoutHidingGlobalOffers(){
        when(repository.used(playerId,rotation.id())).thenReturn(Map.of(1,1));when(repository.stage(playerId)).thenReturn(0);
        Overview view=service.overview(playerId);assertEquals(1,view.offers().get(0).remaining());assertFalse(view.offers().get(0).unlocked());assertEquals(rotation.endsAt(),view.endsAt());
    }
    @Test void missingItemDoesNotSpendOrGrant(){
        when(items.findByCode(offer.code())).thenReturn(Optional.empty());
        assertThrows(NotFoundException.class,()->service.buy(playerId,request(1)));assertEquals(100000,player.getBits());verifyNoInteractions(grant,audit);
    }
    @Test void expirationWhileWaitingForStockCannotCharge(){
        Clock advancing=mock(Clock.class);
        when(advancing.instant()).thenReturn(clock.instant(),clock.instant(),rotation.endsAt());
        MerchantService expiring=new MerchantService(repository,players,items,grant,audit,6,advancing);
        assertThrows(ConflictException.class,()->expiring.buy(playerId,request(1)));verifyNoInteractions(grant,audit);
    }
    @Test void largePriceMultiplicationCannotOverflow(){
        when(repository.stock(any())).thenReturn(List.of(new Stock(1,offer.code(),offer.name(),null,"RARE","BASIC",Integer.MAX_VALUE,2,1)));
        player.setBits(Integer.MAX_VALUE);
        assertThrows(UnprocessableException.class,()->service.buy(playerId,request(2)));verifyNoInteractions(grant,audit);
    }
    @Test void overviewIncludesCatalogSeparatelyFromPurchasableRotation(){
        var pool=List.of(new PoolItem("ADVANCED_ENHANCEMENT_CORE","Núcleo avançado","Descrição","EPIC","PROGRESSION","CHAMPION",false));
        when(repository.pool(2)).thenReturn(pool);
        var view=service.overview(playerId);assertEquals(pool,view.pool());assertEquals(1,view.offers().size());
        verify(repository).pool(2);
    }
}
