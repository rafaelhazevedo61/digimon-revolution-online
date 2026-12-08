package com.dro.modules.vippacks;
import com.dro.shared.util.TokenExtractor;
import org.springframework.web.bind.annotation.*;
import static com.dro.modules.vippacks.VipPackDtos.*;
@RestController
@RequestMapping("/players/me/vip/packs")
public class VipPackController {
 private final VipPackService service;
 public VipPackController(VipPackService service){this.service=service;}
 @GetMapping public Catalog catalog(@RequestHeader("Authorization") String token){TokenExtractor.extractPlayerId(token);return service.catalog();}
}
