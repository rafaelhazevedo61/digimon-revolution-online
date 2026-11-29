package com.dro.modules.activityhistory.api;

import com.dro.modules.activityhistory.api.ActivityHistoryDtos.Page;
import com.dro.modules.activityhistory.application.ActivityHistoryService;
import com.dro.shared.util.TokenExtractor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/players/me/activities")
public class ActivityHistoryController {
    private final ActivityHistoryService service;
    public ActivityHistoryController(ActivityHistoryService service){this.service=service;}
    @GetMapping public Page page(@RequestHeader("Authorization")String token,
            @RequestParam(defaultValue="ALL")String type,@RequestParam(required=false)String from,
            @RequestParam(required=false)String to,@RequestParam(required=false)String cursor,
            @RequestParam(defaultValue="20")int size,@RequestParam(defaultValue="")String q){return service.page(TokenExtractor.extractPlayerId(token),type,from,to,cursor,size,q);}
}
