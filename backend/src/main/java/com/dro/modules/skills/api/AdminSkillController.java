package com.dro.modules.skills.api;

import com.dro.modules.skills.api.AdminSkillDtos.*;
import com.dro.modules.skills.application.AdminSkillService;
import com.dro.shared.util.TokenExtractor;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/** Protegido pelo AdminAuthInterceptor registrado para /admin/**. */
@RestController
@RequestMapping("/admin/skills")
public class AdminSkillController {
    private final AdminSkillService service;
    public AdminSkillController(AdminSkillService service){this.service=service;}
    @GetMapping public List<Definition> list(@RequestParam(defaultValue="")String q,@RequestParam(defaultValue="")String kind){return service.list(q,kind);}
    @GetMapping("/{code}/history") public List<Change> history(@PathVariable String code){return service.history(code);}
    @PutMapping("/{code}") public Definition save(@RequestHeader("Authorization")String token,@PathVariable String code,@Valid @RequestBody Save request){return service.save(TokenExtractor.extractPlayerId(token),code,request);}
}
