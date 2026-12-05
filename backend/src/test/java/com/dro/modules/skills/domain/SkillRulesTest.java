package com.dro.modules.skills.domain;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
class SkillRulesTest {
 @Test void capsFollowLevelAndFirstFiveRebirths(){assertEquals(1,SkillRules.cap(9,0));assertEquals(2,SkillRules.cap(10,0));assertEquals(5,SkillRules.cap(100,0));assertEquals(6,SkillRules.cap(1,5));assertEquals(10,SkillRules.cap(100,500));}
 @Test void trainingCostsGrowAndCannotExceedTen(){assertEquals(1000,SkillRules.cost(1));assertEquals(81000,SkillRules.cost(9));assertThrows(IllegalArgumentException.class,()->SkillRules.cost(10));}
}
