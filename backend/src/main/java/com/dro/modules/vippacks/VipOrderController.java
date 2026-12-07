package com.dro.modules.vippacks;

import com.dro.shared.util.TokenExtractor;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import java.util.UUID;
import static com.dro.modules.vippacks.VipOrderDtos.*;

@RestController
@RequestMapping("/players/me/vip/orders")
public class VipOrderController {
 private final VipOrderService service;
 public VipOrderController(VipOrderService service){this.service=service;}
 @GetMapping public Page list(@RequestHeader("Authorization")String token,@RequestParam(defaultValue="0")int page){return service.list(TokenExtractor.extractPlayerId(token),page);}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Order create(@RequestHeader("Authorization")String token,@Valid @RequestBody Create request){return service.create(TokenExtractor.extractPlayerId(token),request);}
 @PostMapping("/{id}/payment-submitted") public Order submit(@RequestHeader("Authorization")String token,@PathVariable UUID id){return service.submit(TokenExtractor.extractPlayerId(token),id);}
 @PostMapping("/{id}/cancel") public Order cancel(@RequestHeader("Authorization")String token,@PathVariable UUID id){return service.cancel(TokenExtractor.extractPlayerId(token),id);}
}
