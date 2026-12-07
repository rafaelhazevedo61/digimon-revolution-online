package com.dro.modules.activitycalendar.domain;
import java.time.LocalDate;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
class CalendarRewardRulesTest {
 @Test void offersExactlyThreeDistinctPositiveChoicesForEveryDayIncludingLeapYears() {
  for(int year:new int[]{2024,2025,2026})for(int month=1;month<=12;month++) {
   var start=LocalDate.of(year,month,1);
   for(int day=1;day<=start.lengthOfMonth();day++) {
    var choices=CalendarRewardRules.options(start.withDayOfMonth(day));assertEquals(3,choices.size());
    assertEquals(3,choices.stream().map(CalendarRewardRules.Choice::code).distinct().count());
    assertEquals(3,choices.stream().map(CalendarRewardRules.Choice::itemCode).distinct().count());
    assertTrue(choices.stream().allMatch(c->c.quantity()>0));
   }
  }
 }
 @Test void lastDayTakesPriorityOverWeeklyMilestone() {
  assertEquals("VIP_DAY_PASS",CalendarRewardRules.options(LocalDate.of(2026,2,28)).get(2).itemCode());
  assertEquals("VIP_ENERGY_CHARGE",CalendarRewardRules.options(LocalDate.of(2026,2,21)).get(0).itemCode());
  assertEquals("ENERGY_CELL",CalendarRewardRules.options(LocalDate.of(2026,2,1)).get(0).itemCode());
 }
}
