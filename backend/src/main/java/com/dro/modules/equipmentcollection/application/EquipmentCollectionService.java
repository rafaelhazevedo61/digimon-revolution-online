package com.dro.modules.equipmentcollection.application;

import com.dro.modules.equipmentcollection.api.EquipmentCollectionResponse;
import com.dro.modules.equipmentcollection.api.EquipmentCollectionResponse.Model;
import com.dro.modules.equipmentcollection.api.EquipmentCollectionResponse.SetProgress;
import com.dro.modules.equipmentcollection.infra.EquipmentCollectionRepository;
import com.dro.shared.util.TokenExtractor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class EquipmentCollectionService {
    private final EquipmentCollectionRepository repository;
    public EquipmentCollectionService(EquipmentCollectionRepository repository) { this.repository = repository; }

    @Transactional(readOnly = true)
    public EquipmentCollectionResponse summary(String token) {
        return summarize(repository.list(TokenExtractor.extractPlayerId(token)));
    }

    static EquipmentCollectionResponse summarize(List<Model> models) {
        Map<String,List<Model>> grouped = new LinkedHashMap<>();
        for (var model : models) grouped.computeIfAbsent(model.setCode(), key -> new ArrayList<>()).add(model);
        List<SetProgress> sets = grouped.entrySet().stream().map(entry -> {
            int total = entry.getValue().size();
            int discovered = (int)entry.getValue().stream().filter(Model::discovered).count();
            return new SetProgress(entry.getKey(),discovered,total,total == 3 && discovered == total);
        }).toList();
        return new EquipmentCollectionResponse((int)models.stream().filter(Model::discovered).count(),
                models.size(),models.stream().mapToInt(m -> m.rarities().size()).sum(),
                (int)sets.stream().filter(SetProgress::complete).count(),sets,List.copyOf(models));
    }
}
