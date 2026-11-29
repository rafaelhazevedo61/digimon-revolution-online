package com.dro.modules.expedition.api;

import com.dro.modules.expedition.api.ExpeditionDtos.*;
import com.dro.modules.expedition.application.ExpeditionService;
import com.dro.shared.util.TokenExtractor;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/expeditions")
public class ExpeditionController {
    private final ExpeditionService service;
    public ExpeditionController(ExpeditionService service){this.service=service;}
    @GetMapping public Overview overview(@RequestHeader("Authorization")String t){return service.overview(TokenExtractor.extractPlayerId(t));}
    @PostMapping public Room create(@RequestHeader("Authorization")String t,@Valid @RequestBody Create r){return service.create(TokenExtractor.extractPlayerId(t),r);}
    @GetMapping("/{code}") public Room room(@RequestHeader("Authorization")String t,@PathVariable String code){return service.room(TokenExtractor.extractPlayerId(t),code);}
    @PostMapping("/{code}/join") public Room join(@RequestHeader("Authorization")String t,@PathVariable String code,@Valid @RequestBody Join r){return service.join(TokenExtractor.extractPlayerId(t),code,r);}
    @PostMapping("/{code}/ready") public Room ready(@RequestHeader("Authorization")String t,@PathVariable String code,@Valid @RequestBody Ready r){return service.ready(TokenExtractor.extractPlayerId(t),code,r);}
    @PostMapping("/{code}/leave") public void leave(@RequestHeader("Authorization")String t,@PathVariable String code){service.leave(TokenExtractor.extractPlayerId(t),code);}
    @PostMapping("/{code}/start") public Room start(@RequestHeader("Authorization")String t,@PathVariable String code,@Valid @RequestBody Start r){return service.start(TokenExtractor.extractPlayerId(t),code,r);}
}
