package com.dro.modules.activityhistory.api;

import java.time.*;
import java.util.List;

public final class ActivityHistoryDtos {
    private ActivityHistoryDtos() {}
    public enum Type { MISSION,BOSS,CHEST,TOWER,EQUIPMENT,ACHIEVEMENT,EXPEDITION,CLAN,BIRTH,EVOLUTION,REBIRTH,FRAGMENT_EXCHANGE,MERCHANT,VIP_SHOP }
    public record Entry(String id,Type type,String title,String summary,List<String> details,Instant occurredAt) {}
    public record Page(List<Entry> entries,String nextCursor,int retentionDays,LocalDate from,LocalDate to) {}
    public record View(Type type,String title,String summary,List<String> details) {}
}
