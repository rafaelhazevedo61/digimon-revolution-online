package com.dro.modules.tower.application;

import com.dro.modules.skills.application.SkillService;
import com.dro.modules.skills.domain.SkillCombat.*;
import com.dro.modules.digimon.domain.Digimon;
import com.dro.modules.tower.domain.TowerRules;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.*;
import java.sql.ResultSet;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class TowerBattleServiceTest {
    @Test void alliesUseCappedEquippedSkillsWithoutMutatingPartnerAttributes(){
        var skills=mock(SkillService.class);var jdbc=mock(JdbcTemplate.class);var d=Digimon.builder().id(UUID.randomUUID()).name("Agumon").hp(1000).attack(1000).defense(100).build();
        var fire=new Technique("FIRE","Chama",Kind.DAMAGE,2,140,10,2,1);when(skills.loadout(d)).thenReturn(List.of(fire));
        when(jdbc.query(anyString(),org.mockito.ArgumentMatchers.<RowMapper<Technique>>any(),any(),any())).thenReturn(List.of());
        var result=new TowerBattleService(skills,jdbc).fight(List.of(d),List.of(TowerRules.Stats.of(1000,1000,100)),TowerRules.floor(1));
        assertEquals(List.of(fire),result.fighters().get(0).skills());assertTrue(result.won());assertEquals(1000,d.getHp());assertEquals(1000,d.getAttack());
        var order=inOrder(skills);order.verify(skills).learnCurrent(d);order.verify(skills).loadout(d);
    }
    @Test void enemyTrainingLevelScalesPerTwentyFloorsAndCapsAtTen() throws Exception {
        var skills=mock(SkillService.class);var jdbc=mock(JdbcTemplate.class);var rs=mock(ResultSet.class);
        when(rs.getString("code")).thenReturn("FIRE");when(rs.getString("name")).thenReturn("Nome atual do admin");when(rs.getString("kind")).thenReturn("DAMAGE");when(rs.getInt("power")).thenReturn(150);
        when(jdbc.query(anyString(),org.mockito.ArgumentMatchers.<RowMapper<Technique>>any(),any(),any())).thenAnswer(c->{RowMapper<Technique> mapper=c.getArgument(1);return List.of(mapper.mapRow(rs,0));});
        var service=new TowerBattleService(skills,jdbc);
        assertEquals(1,service.enemySkills(TowerRules.floor(1)).get(0).level());assertEquals(2,service.enemySkills(TowerRules.floor(21)).get(0).level());assertEquals(10,service.enemySkills(TowerRules.floor(Long.MAX_VALUE-1)).get(0).level());
        assertEquals("Nome atual do admin",service.enemySkills(TowerRules.floor(81)).get(0).name());
    }
}
