package com.dro.modules.equipmentcollection.api;

import com.dro.modules.equipmentcollection.application.EquipmentCollectionService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/equipment-collection")
public class EquipmentCollectionController {
    private final EquipmentCollectionService service;
    public EquipmentCollectionController(EquipmentCollectionService service) { this.service = service; }

    @GetMapping
    public EquipmentCollectionResponse summary(@RequestHeader("Authorization") String authorization) {
        return service.summary(authorization);
    }
}
