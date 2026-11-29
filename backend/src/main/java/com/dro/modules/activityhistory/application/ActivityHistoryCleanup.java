package com.dro.modules.activityhistory.application;

import com.dro.modules.activityhistory.infra.ActivityHistoryRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import java.time.*;

@Component
public class ActivityHistoryCleanup {
    private final ActivityHistoryRepository repository;private final ActivityHistoryService service;
    public ActivityHistoryCleanup(ActivityHistoryRepository repository,ActivityHistoryService service){this.repository=repository;this.service=service;}
    @Scheduled(fixedDelayString="${dro.activity-history.cleanup-delay-ms:3600000}")
    public void purge(){Instant cutoff=Instant.now().minus(Duration.ofDays(service.retentionDays()));for(int i=0;i<4;i++)if(repository.purge(cutoff)<5000)break;}
}
