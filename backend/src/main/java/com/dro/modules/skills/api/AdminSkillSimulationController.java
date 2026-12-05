package com.dro.modules.skills.api;

import com.dro.modules.skills.application.SkillSimulationService;
import com.dro.modules.skills.application.SkillSimulationService.*;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/** AdminAuthInterceptor protege /admin/**; nenhuma rota pública de simulação. */
@RestController
@RequestMapping("/admin/skill-simulator")
public class AdminSkillSimulationController {
    private final SkillSimulationService service;
    public AdminSkillSimulationController(SkillSimulationService service){this.service=service;}
    @GetMapping("/catalog") public List<Definition> catalog(){return service.catalog();}
    @PostMapping public Comparison simulate(@Valid @RequestBody Request request){return service.simulate(request);}
}
