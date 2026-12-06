package com.dro.modules.player.api;

import com.dro.modules.player.application.PlayerLanguageService;
import com.dro.modules.player.application.PlayerLanguageService.Preference;
import com.dro.shared.util.TokenExtractor;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/players/me/preferences/language")
public class PlayerLanguageController {
    public record Save(@NotBlank @Pattern(regexp="pt|en|es")String language,boolean initialize) {}
    private final PlayerLanguageService service;
    public PlayerLanguageController(PlayerLanguageService service){this.service=service;}
    @GetMapping public Preference get(@RequestHeader("Authorization")String token){return service.get(TokenExtractor.extractPlayerId(token));}
    @PutMapping public Preference save(@RequestHeader("Authorization")String token,@Valid @RequestBody Save input){return service.set(TokenExtractor.extractPlayerId(token),input.language(),input.initialize());}
}
