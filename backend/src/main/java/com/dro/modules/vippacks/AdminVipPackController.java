package com.dro.modules.vippacks;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import java.util.List;
import static com.dro.modules.vippacks.VipPackDtos.*;
/** Protected by the existing /admin/** interceptor. */
@RestController
@RequestMapping("/admin/vip-packs")
public class AdminVipPackController {
 private final VipPackService service;
 public AdminVipPackController(VipPackService service){this.service=service;}
 @GetMapping public List<Pack> list(){return service.list();}
 @GetMapping("/chests") public List<Chest> chests(){return service.chests();}
 @PostMapping @ResponseStatus(HttpStatus.CREATED) public Pack create(@RequestHeader("Authorization")String token,@Valid @RequestBody Save request){return service.save(token,null,request);}
 @PutMapping("/{code}") public Pack update(@RequestHeader("Authorization")String token,@PathVariable String code,@Valid @RequestBody Save request){return service.save(token,code,request);}
}
