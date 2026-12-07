package com.dro.modules.activitycalendar.domain;

import java.time.LocalDate;
import java.util.List;

/** Fixed public choices by date. Codes and quantities are selected only by the server. */
public final class CalendarRewardRules {
    private CalendarRewardRules() {}
    public record Choice(String code, String itemCode, int quantity) {}
    public static List<Choice> options(LocalDate date) {
        if (date.getDayOfMonth() == date.lengthOfMonth()) return List.of(
                new Choice("PRESERVATION", "RARITY_PRESERVATION", 1),
                new Choice("INCUBATION", "INCUBATOR_COMMON", 2),
                new Choice("VIP", "VIP_DAY_PASS", 1));
        if (date.getDayOfMonth() % 7 == 0) return List.of(
                new Choice("ENERGY", "VIP_ENERGY_CHARGE", 2),
                new Choice("EXPERIENCE", "XP_DISC_5", 2),
                new Choice("UPGRADE", "ADVANCED_ENHANCEMENT_CORE", 1));
        return List.of(new Choice("ENERGY", "ENERGY_CELL", 3),
                new Choice("EXPERIENCE", "XP_DISC_1", 2),
                new Choice("UPGRADE", "BASIC_ENHANCEMENT_CORE", 1));
    }
}
