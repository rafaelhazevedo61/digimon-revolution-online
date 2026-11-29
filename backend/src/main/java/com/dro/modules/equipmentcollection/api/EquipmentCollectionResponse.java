package com.dro.modules.equipmentcollection.api;

import java.time.Instant;
import java.util.List;

public record EquipmentCollectionResponse(int discoveredModels, int totalModels, int rarityRecords,
        int completedSets, List<SetProgress> sets, List<Model> models) {
    public record SetProgress(String setCode, int discovered, int total, boolean complete) {}
    public record Model(String setCode, String slot, String name, boolean discovered,
            List<String> rarities, int maxTier, int maxRefinement, int maxAscension, Instant firstSeenAt) {}
}
