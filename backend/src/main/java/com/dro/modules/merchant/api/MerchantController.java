package com.dro.modules.merchant.api;

import com.dro.modules.merchant.api.MerchantDtos.*;
import com.dro.modules.merchant.application.MerchantService;
import com.dro.shared.util.TokenExtractor;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/traveling-merchant")
public class MerchantController {
    private final MerchantService service;
    public MerchantController(MerchantService service){this.service=service;}
    @GetMapping public Overview overview(@RequestHeader("Authorization")String token){return service.overview(TokenExtractor.extractPlayerId(token));}
    @PostMapping("/buy") public Receipt buy(@RequestHeader("Authorization")String token,@Valid @RequestBody Buy request){return service.buy(TokenExtractor.extractPlayerId(token),request);}
}
