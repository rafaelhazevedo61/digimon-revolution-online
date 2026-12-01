package com.dro.modules.merchant.api;

import com.dro.modules.merchant.api.AdminMerchantDtos.*;
import com.dro.modules.merchant.application.AdminMerchantService;
import com.dro.shared.util.TokenExtractor;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/** Protegido pelo AdminAuthInterceptor registrado para /admin/** no CorsConfig. */
@RestController
@RequestMapping("/admin/traveling-merchant")
public class AdminMerchantController {
    private final AdminMerchantService service;
    public AdminMerchantController(AdminMerchantService service){this.service=service;}
    @GetMapping public List<Entry> list(){return service.list();}
    @GetMapping("/items") public List<Item> items(@RequestParam(defaultValue="")String q){return service.search(q);}
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Entry create(@RequestHeader("Authorization")String token,@Valid @RequestBody Save r){
        return service.save(TokenExtractor.extractPlayerId(token),null,r);
    }
    @PutMapping("/{id}") public Entry update(@RequestHeader("Authorization")String token,@PathVariable int id,@Valid @RequestBody Save r){
        return service.save(TokenExtractor.extractPlayerId(token),id,r);
    }
    @PutMapping("/{id}/active") public Entry active(@RequestHeader("Authorization")String token,@PathVariable int id,@Valid @RequestBody Active r){
        return service.active(TokenExtractor.extractPlayerId(token),id,r.active());
    }
}
