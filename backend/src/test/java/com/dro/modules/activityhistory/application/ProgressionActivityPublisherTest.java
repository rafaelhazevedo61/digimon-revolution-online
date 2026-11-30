package com.dro.modules.activityhistory.application;

import com.dro.modules.digimon.domain.Digimon;
import com.dro.modules.digimon.domain.enums.*;
import com.dro.shared.audit.TransactionAuditPublisher;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ProgressionActivityPublisherTest {
    final TransactionAuditPublisher audit=mock(TransactionAuditPublisher.class);
    final ProgressionActivityPublisher publisher=new ProgressionActivityPublisher(audit);
    final UUID owner=UUID.randomUUID(),id=UUID.randomUUID();
    Digimon digimon(){return Digimon.builder().id(id).playerId(owner).name("Botamon")
            .rarity(Rarity.RARE).grade(DigimonGrade.S).level(1).rebirthCount(2).build();}
    @SuppressWarnings("unchecked")
    Map<String,Object> payload(String key,String type){
        ArgumentCaptor<Map<String,Object>> cap=ArgumentCaptor.forClass(Map.class);
        verify(audit).success(eq(key),eq(type),eq("DIGIMON"),eq(id.toString()),cap.capture());
        return cap.getValue();
    }
    @Test void birthUsesStableIdentityAndCapturesActualResult(){
        publisher.birth(digimon(),"STARTER");var p=payload("birth:"+id,"DIGIMON_BORN");
        assertEquals(owner.toString(),p.get("playerId"));assertEquals("Botamon",p.get("digimonName"));
        assertEquals("RARE",p.get("rarity"));assertEquals("S",p.get("grade"));assertEquals("Inicial",p.get("digitamaName"));
    }
    @Test void rebirthCapturesAllCostsAndStableNewDigimonIdentity(){
        var old=digimon();old.setName("Greymon");publisher.rebirth(old,digimon(),1000,20,2,3,true);
        var p=payload("rebirth:"+id,"DIGIMON_REBORN");
        assertEquals("Greymon",p.get("previousName"));assertEquals(2,p.get("rebirthCount"));
        assertEquals(List.of(Map.of("itemCode","DATA_CORE","quantity",2),Map.of("itemCode","CODE_INFINITE","quantity",3),
                Map.of("itemCode","RARITY_PRESERVATION","quantity",1)),p.get("items"));
    }
    @Test void rebirthWithoutOptionalConsumablesDoesNotInventCosts(){
        publisher.rebirth(digimon(),digimon(),1000,20,2,0,false);
        var p=payload("rebirth:"+id,"DIGIMON_REBORN");assertEquals(1,((List<?>)p.get("items")).size());
        assertEquals(false,p.get("preserveRarity"));
    }
    @Test void exchangeSnapshotIsCopiedBeforeInputCanChange(){
        Map<String,Integer> input=new HashMap<>(Map.of("FRAGMENT_A",6));
        publisher.fragments(owner,id,"Fragmento B",2,input);input.put("FRAGMENT_A",99);
        ArgumentCaptor<Map> cap=ArgumentCaptor.forClass(Map.class);
        verify(audit).success(startsWith("fragments:"),eq("EVOLUTION_FRAGMENTS_EXCHANGED"),eq("DIGIMON"),eq(id.toString()),cap.capture());
        assertEquals(List.of(Map.of("itemCode","FRAGMENT_A","quantity",6)),cap.getValue().get("items"));
    }

    @Test void evolutionPreservesSpeciesAndCopiesMaterialList(){
        List<Map<String,Object>> items=new ArrayList<>(List.of(Map.of("itemCode","FRAGMENT_AGUMON","quantity",10)));
        var d=digimon();d.setName("Parceiro");
        publisher.evolution(d,"Koromon","Agumon",items);items.clear();
        ArgumentCaptor<Map> cap=ArgumentCaptor.forClass(Map.class);
        verify(audit).success(startsWith("evolution:"),eq("DIGIMON_EVOLVED"),eq("DIGIMON"),eq(id.toString()),cap.capture());
        assertEquals("Agumon",cap.getValue().get("targetName"));assertEquals("Parceiro",cap.getValue().get("digimonName"));
        assertEquals(1,((List<?>)cap.getValue().get("items")).size());
    }

}
