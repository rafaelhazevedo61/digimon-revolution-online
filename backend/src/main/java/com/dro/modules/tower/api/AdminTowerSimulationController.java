package com.dro.modules.tower.api;

import com.dro.modules.tower.application.TowerSimulationService;
import com.dro.modules.tower.application.TowerSimulationService.*;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

/** Protegido pelo AdminAuthInterceptor de /admin/**; nenhum progresso é alterado. */
@RestController
@RequestMapping("/admin/tower-simulator")
public class AdminTowerSimulationController {
    private final TowerSimulationService service;
    public AdminTowerSimulationController(TowerSimulationService service){this.service=service;}
    @GetMapping("/floor") public FloorView floor(@RequestParam(defaultValue="1")String floor){return service.preview(floor);}
    @PostMapping public Report simulate(@Valid @RequestBody Request request){return service.simulate(request);}
}
