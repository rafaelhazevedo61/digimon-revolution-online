package com.dro.modules.skills.api;

import com.dro.modules.skills.application.SkillService;
import com.dro.modules.skills.api.SkillDtos.*;
import com.dro.modules.skills.domain.SkillCombat;
import com.dro.shared.util.TokenExtractor;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/digimon-skills")
public class SkillController {
    private final SkillService service;
    public SkillController(SkillService service){this.service=service;}
    @GetMapping public List<Partner> partners(@RequestHeader("Authorization")String t){return service.partners(TokenExtractor.extractPlayerId(t));}
    @GetMapping("/{id}") public Overview overview(@RequestHeader("Authorization")String t,@PathVariable UUID id){return service.overview(TokenExtractor.extractPlayerId(t),id);}
    @PutMapping("/{id}/loadout") public Overview equip(@RequestHeader("Authorization")String t,@PathVariable UUID id,@Valid @RequestBody Loadout r){return service.equip(TokenExtractor.extractPlayerId(t),id,r.skills());}
    @PostMapping("/{id}/train") public Overview train(@RequestHeader("Authorization")String t,@PathVariable UUID id,@Valid @RequestBody Train r){return service.train(TokenExtractor.extractPlayerId(t),id,r);}
    @PostMapping("/{id}/train/disc") public Overview trainDisc(@RequestHeader("Authorization")String t,@PathVariable UUID id,@Valid @RequestBody Train r){return service.trainWithDisc(TokenExtractor.extractPlayerId(t),id,r);}
    @GetMapping("/arena-matches/{id}") public SkillCombat.Result battle(@RequestHeader("Authorization")String t,@PathVariable UUID id){return service.battle(TokenExtractor.extractPlayerId(t),id);}
}
