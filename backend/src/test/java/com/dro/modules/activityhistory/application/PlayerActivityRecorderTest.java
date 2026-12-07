package com.dro.modules.activityhistory.application;

import com.dro.modules.activityhistory.api.ActivityHistoryDtos.*;
import com.dro.modules.activityhistory.infra.ActivityHistoryRepository;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class PlayerActivityRecorderTest {
    final ActivityHistoryRepository repository=mock(ActivityHistoryRepository.class);
    final PlayerActivityRecorder recorder=new PlayerActivityRecorder(repository);
    final UUID player=UUID.randomUUID();
    View captured(){var cap=ArgumentCaptor.forClass(View.class);verify(repository).record(eq(player),anyString(),cap.capture());return cap.getValue();}
    @Test void ignoresAdminAndUnknownEventsEvenWithPlayerId(){recorder.record("x","ADMIN_CHEST_UPDATED",Map.of("playerId",player.toString()));recorder.record("y","UNSUPPORTED",Map.of("playerId",player.toString()));verifyNoInteractions(repository);}
    @Test void missionUsesActualRewardLinesWithoutTechnicalFields(){
        when(repository.itemNames(any())).thenReturn(Map.of("ENERGY_CELL","Célula de Energia"));
        recorder.record("m","MISSION_CLAIMED",Map.of("playerId",player.toString(),"missionName","Savana","bitsGained",500,"xpGained",50,"items",List.of(Map.of("itemCode","ENERGY_CELL","quantity",2)),"correlationId","SECRET","password","SECRET"));
        var view=captured();assertEquals(Type.MISSION,view.type());assertEquals("Savana",view.summary());assertEquals(List.of("+500 Bits","+50 XP","2 × Célula de Energia"),view.details());assertFalse(view.toString().contains("SECRET"));
    }
    @Test void chestShowsOnlyCreditedItemsAndExplainsDiscardedExcess(){
        when(repository.itemNames(any())).thenReturn(Map.of("CHEST_X","Baú X","ENERGY_CELL","Célula"));
        recorder.record("c","CHEST_OPENED",Map.of("playerId",player.toString(),"chestCode","CHEST_X","chestQuantity",2,"items",List.of(Map.of("itemType","ENERGY_CELL","quantity",3,"rarity","COMMON")),"itemsAtStackLimit",List.of("Célula")));
        var view=captured();assertEquals("2 × Baú X",view.summary());assertEquals(2,view.details().size());assertTrue(view.details().get(0).contains("3 × Célula"));assertTrue(view.details().get(1).contains("descartados"));
    }
    @Test void equipmentAcceptsActorOnlyForAllowlistedEquipmentEvents(){
        recorder.record("r","EQUIPMENT_REFINED",Map.of("actorId",player.toString(),"equipmentName","Garra","success",false,"destroyed",true,"newLevel",8,"costBits",200));
        var view=captured();assertTrue(view.summary().contains("destruída"));assertEquals(List.of("Custo: 200 Bits"),view.details());
    }
    @Test void invalidOwnerNeverCreatesHistory(){recorder.record("r","CHEST_OPENED",Map.of("playerId","invalid","actorId",player.toString()));verifyNoInteractions(repository);}
    @Test void cooperativeEventFansOutOnlyToParticipantsAndDoesNotExposeTheirIds(){
        UUID other=UUID.randomUUID();when(repository.itemNames(any())).thenReturn(Map.of("CHEST_COOPERATIVE_EXPEDITION","Baú de Expedição"));
        recorder.record("coop","COOPERATIVE_EXPEDITION_FINISHED",Map.of("participantIds",List.of(player.toString(),other.toString()),"leaderId",player.toString(),"won",true,"difficulty","NORMAL","bits",800,"itemCode","CHEST_COOPERATIVE_EXPEDITION","quantity",1));
        var cap=ArgumentCaptor.forClass(View.class);verify(repository).record(eq(player),eq("coop"),cap.capture());verify(repository).record(eq(other),eq("coop"),any());assertFalse(cap.getValue().toString().contains(other.toString()));assertTrue(cap.getValue().details().contains("+800 Bits"));
    }
    @Test void bossChestDropIsNotDuplicatedByMetadata(){
        when(repository.itemNames(any())).thenReturn(Map.of("CHEST_X","Baú"));
        recorder.record("boss","BOSS_CHALLENGED",Map.of("playerId",player.toString(),"status","VICTORY","chestCode","CHEST_X","drops",List.of(Map.of("code","CHEST_X","quantity",1,"type","CHEST"))));
        assertEquals(1,captured().details().stream().filter(x->x.contains("× Baú")).count());
    }
    @Test void achievementUsesHumanNameAndOnlyPersonalReward(){
        when(repository.achievementName("A")).thenReturn("Primeiro parceiro");when(repository.itemNames(any())).thenReturn(Map.of("ENERGY_CELL","Célula"));
        recorder.record("a","ACHIEVEMENT_CLAIMED",Map.of("playerId",player.toString(),"achievementCode","A","bits",100,"itemCode","ENERGY_CELL","quantity",1));assertEquals("Primeiro parceiro",captured().summary());
    }

    @Test void birthShowsSafeSnapshot(){
        recorder.record("birth","DIGIMON_BORN",Map.of("playerId",player.toString(),"digimonName","Botamon",
                "rarity","RARE","grade","S","digitamaName","Inicial","token","SECRET"));
        var v=captured();assertEquals(Type.BIRTH,v.type());assertEquals("Botamon",v.summary());
        assertEquals(List.of("Raridade: Raro","Grade: S","Digitama: Inicial"),v.details());
        assertFalse(v.toString().contains("SECRET"));
    }
    @Test void evolutionShowsSpeciesAndConsumedMaterials(){
        when(repository.itemNames(any())).thenReturn(Map.of("FRAGMENT_AGUMON","Fragmento de Agumon"));
        recorder.record("evolve","DIGIMON_EVOLVED",Map.of("playerId",player.toString(),"previousName","Koromon",
                "digimonName","Meu parceiro","targetName","Agumon","level",8,
                "items",List.of(Map.of("itemCode","FRAGMENT_AGUMON","quantity",10))));
        var v=captured();assertEquals(Type.EVOLUTION,v.type());assertEquals("Koromon → Agumon",v.summary());
        assertTrue(v.details().contains("Parceiro: Meu parceiro"));
        assertTrue(v.details().contains("Consumido: 10 × Fragmento de Agumon"));
    }
    @Test void rebirthShowsResultCostsAndPreservation(){
        recorder.record("rebirth","DIGIMON_REBORN",Map.of("playerId",player.toString(),"previousName","Greymon",
                "digimonName","Botamon","rebirthCount",3,"rarity","EPIC","grade","SS",
                "costBits",1000,"digitalDataCost",20,"preserveRarity",true));
        var v=captured();assertEquals(Type.REBIRTH,v.type());assertTrue(v.details().contains("Renascimentos: 3"));
        assertTrue(v.details().contains("Custo: 1000 Bits e 20 Dados Digitais"));
        assertTrue(v.details().contains("Raridade preservada com cristal"));
    }
    @Test void fragmentExchangeSeparatesReceivedFromConsumed(){
        when(repository.itemNames(any())).thenReturn(Map.of("FRAGMENT_A","Fragmento A"));
        recorder.record("exchange","EVOLUTION_FRAGMENTS_EXCHANGED",Map.of("playerId",player.toString(),
                "targetName","Fragmento B","receivedQuantity",2,"items",List.of(Map.of("itemCode","FRAGMENT_A","quantity",6))));
        var v=captured();assertEquals(Type.FRAGMENT_EXCHANGE,v.type());assertEquals("2 × Fragmento B",v.summary());
        assertEquals(List.of("Consumido: 6 × Fragmento A"),v.details());assertFalse(v.toString().contains(player.toString()));
    }

    @Test void merchantPurchaseShowsPersonalItemAndCost(){
        recorder.record("merchant","MERCHANT_PURCHASED",Map.of("playerId",player.toString(),"itemName","Baú de Fragmentos","quantity",2,"costBits",50000,"requestId","SECRET"));
        var view=captured();assertEquals(Type.MERCHANT,view.type());assertEquals("2 × Baú de Fragmentos",view.summary());
        assertEquals(List.of("Custo: 50000 Bits"),view.details());assertFalse(view.toString().contains("SECRET"));
    }
    @Test void vipPackDeliveryCreatesPlayerVisibleReceiptWithoutPaymentSecrets(){
        when(repository.itemNames(any())).thenReturn(Map.of("CHEST_X","Baú X"));
        recorder.record("vip-order-delivered:1","VIP_ORDER_DELIVERED",Map.of("playerId",player.toString(),"orderId","ORDER-1","quantity",100,"itemCode","CHEST_X","itemName","Baú X","qrImageUrl","SECRET"));
        var view=captured();assertEquals(Type.VIP_SHOP,view.type());assertEquals("100 × Baú X",view.summary());assertTrue(view.details().contains("Pedido: ORDER-1"));assertFalse(view.toString().contains("SECRET"));
    }
}
