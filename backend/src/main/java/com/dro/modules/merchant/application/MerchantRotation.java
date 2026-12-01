package com.dro.modules.merchant.application;

import java.time.*;
import java.util.*;

/** Horários fixos de São Paulo; identidade independente de reinícios ou usuários. */
public record MerchantRotation(String id,Instant startsAt,Instant endsAt) {
    public static final ZoneId ZONE=ZoneId.of("America/Sao_Paulo");
    public static MerchantRotation at(Instant now,int hours){
        if(!Set.of(1,2,3,4,6,8,12,24).contains(hours))throw new IllegalArgumentException("Intervalo deve dividir 24 horas");
        ZonedDateTime local=now.atZone(ZONE);
        ZonedDateTime start=local.toLocalDate().atTime((local.getHour()/hours)*hours,0).atZone(ZONE);
        Instant end=start.toLocalDateTime().plusHours(hours).atZone(ZONE).toInstant();
        return new MerchantRotation(start.toEpochSecond()+":"+hours,start.toInstant(),end);
    }
}
