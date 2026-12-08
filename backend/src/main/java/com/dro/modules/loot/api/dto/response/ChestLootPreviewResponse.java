package com.dro.modules.loot.api.dto.response;

import java.util.List;

public record ChestLootPreviewResponse(
        String code,
        String name,
        String description,
        String icon,
        int minItems,
        int maxItems,
        List<RarityWeight> rarityWeights,
        List<LootItem> items,
        List<com.dro.modules.loot.application.ChestBonusDropService.Bonus> bonusItems
) {
    public ChestLootPreviewResponse(String code,String name,String description,String icon,int minItems,int maxItems,List<RarityWeight> rarityWeights,List<LootItem> items){this(code,name,description,icon,minItems,maxItems,rarityWeights,items,List.of());}
    public record RarityWeight(String rarity, int weight) {}

    public record LootItem(
            String rarity,
            String itemType,
            String itemCode,
            String itemName,
            int weight,
            int minQuantity,
            int maxQuantity,
            String equipmentTemplateName,
            String equipmentRarity
    ) {}
}
