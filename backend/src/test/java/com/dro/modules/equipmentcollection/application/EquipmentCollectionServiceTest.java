package com.dro.modules.equipmentcollection.application;

import com.dro.modules.equipmentcollection.api.EquipmentCollectionResponse.Model;
import com.dro.modules.equipmentcollection.infra.EquipmentCollectionRepository;
import com.dro.shared.security.JwtSettings;
import com.dro.shared.security.JwtTokenCodec;
import org.junit.jupiter.api.Test;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class EquipmentCollectionServiceTest {
    private Model model(String set, String slot, boolean discovered, String... rarities) {
        return new Model(set,slot,slot,discovered,List.of(rarities),discovered ? 2 : 0,0,0,
                discovered ? Instant.parse("2026-11-29T12:00:00Z") : null);
    }

    @Test void countsModelsAndRaritiesSeparatelyWithoutGivingIncompleteSetCompletion() {
        var result=EquipmentCollectionService.summarize(List.of(
                model("BERSERKER","WEAPON",true,"COMMON","EPIC"),
                model("BERSERKER","ARMOR",false),
                model("BERSERKER","ACCESSORY",true,"RARE")));
        assertEquals(2,result.discoveredModels());
        assertEquals(3,result.totalModels());
        assertEquals(3,result.rarityRecords());
        assertEquals(0,result.completedSets());
    }

    @Test void requiresAllThreeSlotsForSetCompletion() {
        var result=EquipmentCollectionService.summarize(List.of(
                model("A","WEAPON",true,"COMMON"),model("A","ARMOR",true,"COMMON"),
                model("A","ACCESSORY",true,"COMMON"),model("B","WEAPON",true,"LEGENDARY")));
        assertEquals(1,result.completedSets());
        assertTrue(result.sets().get(0).complete());
        assertFalse(result.sets().get(1).complete());
    }

    @Test void emptyAlbumHasZeroProgress() {
        var result=EquipmentCollectionService.summarize(List.of());
        assertEquals(0,result.totalModels());
        assertEquals(0,result.completedSets());
        assertTrue(result.sets().isEmpty());
    }

    @Test void identityComesFromValidatedToken() {
        var repository=mock(EquipmentCollectionRepository.class);
        var id=UUID.randomUUID();
        when(repository.list(id)).thenReturn(List.of());
        String token=JwtTokenCodec.create(Map.of("sub",id.toString(),"iss",JwtSettings.getIssuer(),
                "exp",Instant.now().plusSeconds(300).getEpochSecond()),JwtSettings.getSecret());
        new EquipmentCollectionService(repository).summary(token);
        verify(repository).list(id);
    }

    @Test void invalidTokenCannotQueryCollection() {
        var repository=mock(EquipmentCollectionRepository.class);
        assertThrows(RuntimeException.class,()->new EquipmentCollectionService(repository).summary("invalid"));
        verifyNoInteractions(repository);
    }
}
