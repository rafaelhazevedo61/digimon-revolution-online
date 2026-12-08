package com.dro.modules.loot.application;

import com.dro.modules.inventory.infra.ItemDefinitionRepository;
import com.dro.modules.loot.infra.ChestDefinitionRepository;
import com.dro.modules.loot.domain.*;
import org.junit.jupiter.api.Test;
import java.util.*;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

class ChestBonusPreviewTest {
 @Test void previewSeparatesIndependentBonusFromNormalWeightsWithoutRolling(){
  var chests=mock(ChestDefinitionRepository.class);var items=mock(ItemDefinitionRepository.class);var bonus=mock(ChestBonusDropService.class);
  var table=LootTableEntity.builder().active(true).minItems(1).maxItems(1).build();var chest=ChestDefinitionEntity.builder().code("CHEST_DAILY").active(true).lootTable(table).build();when(chests.findWithCatalogByCode("CHEST_DAILY")).thenReturn(Optional.of(chest));
  var entries=List.of(new ChestBonusDropService.Bonus("SKILL_TRAINING_DISC","Disco de Técnica","SKILL_TRAINING_DISC","LEGENDARY",100,1));when(bonus.entries("CHEST_DAILY")).thenReturn(entries);
  var response=new GetChestLootPreviewUseCase(chests,items,bonus).execute("CHEST_DAILY");assertEquals(entries,response.bonusItems());assertTrue(response.items().isEmpty());assertEquals(1,response.maxItems());verify(bonus,never()).roll(any());
 }
 @Test void disabledLootTableDoesNotAdvertiseBonus(){
  var chests=mock(ChestDefinitionRepository.class);var items=mock(ItemDefinitionRepository.class);var bonus=mock(ChestBonusDropService.class);var chest=ChestDefinitionEntity.builder().code("CHEST_DAILY").active(true).lootTable(LootTableEntity.builder().active(false).build()).build();when(chests.findWithCatalogByCode("CHEST_DAILY")).thenReturn(Optional.of(chest));
  assertTrue(new GetChestLootPreviewUseCase(chests,items,bonus).execute("CHEST_DAILY").bonusItems().isEmpty());verifyNoInteractions(bonus);
 }
}
