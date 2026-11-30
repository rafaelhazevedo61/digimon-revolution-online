package com.dro.modules.merchant.application;

import org.junit.jupiter.api.Test;
import java.time.*;
import static org.junit.jupiter.api.Assertions.*;

class MerchantRotationTest {
    @Test void sixHourWindowsUseSaoPauloMidnight(){
        var before=MerchantRotation.at(Instant.parse("2026-11-30T08:59:59.999Z"),6);
        var after=MerchantRotation.at(Instant.parse("2026-11-30T09:00:00Z"),6);
        assertEquals(Instant.parse("2026-11-30T03:00:00Z"),before.startsAt());
        assertEquals(before.endsAt(),after.startsAt());assertNotEquals(before.id(),after.id());
    }
    @Test void sameWindowIsStableAcrossRequestsAndRestarts(){
        assertEquals(MerchantRotation.at(Instant.parse("2026-11-30T09:00:00Z"),6),MerchantRotation.at(Instant.parse("2026-11-30T14:59:59Z"),6));
    }
    @Test void lastWindowEndsAtNextLocalMidnight(){
        var window=MerchantRotation.at(Instant.parse("2026-12-01T02:59:59Z"),6);
        assertEquals(Instant.parse("2026-12-01T03:00:00Z"),window.endsAt());
    }
    @Test void configurationMustDivideLocalDay(){
        assertThrows(IllegalArgumentException.class,()->MerchantRotation.at(Instant.now(),5));
        assertThrows(IllegalArgumentException.class,()->MerchantRotation.at(Instant.now(),0));
        assertEquals(Duration.ofHours(2),Duration.between(MerchantRotation.at(Instant.now(),2).startsAt(),MerchantRotation.at(Instant.now(),2).endsAt()));
    }
}
