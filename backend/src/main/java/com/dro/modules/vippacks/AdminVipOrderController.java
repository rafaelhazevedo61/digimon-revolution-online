package com.dro.modules.vippacks;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;
import static com.dro.modules.vippacks.VipOrderDtos.*;

/** Existing /admin/** authorization interceptor requires the ADMIN role. */
@RestController
@RequestMapping("/admin/vip-orders")
public class AdminVipOrderController {
 private final VipOrderService service;
 public AdminVipOrderController(VipOrderService service){this.service=service;}
 @GetMapping public AdminPage list(@RequestParam(required=false)Status status,@RequestParam(defaultValue="0")int page){return service.adminList(status,page);}
 @PostMapping("/{id}/approve") public Order approve(@RequestHeader("Authorization")String token,@PathVariable UUID id,@Valid @RequestBody Approve request){return service.approve(token,id,request);}
 @PostMapping("/{id}/cancel") public Order cancel(@RequestHeader("Authorization")String token,@PathVariable UUID id,@Valid @RequestBody Cancel request){return service.adminCancel(token,id,request);}
}
