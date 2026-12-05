package com.dro.modules.skills.application;

import com.dro.modules.skills.application.SkillSimulationService.*;
import com.dro.modules.skills.domain.SkillCombat;
import com.dro.shared.exception.BadRequestException;
import jakarta.validation.Validation;
import org.junit.jupiter.api.*;
import org.springframework.jdbc.core.*;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class SkillSimulationServiceTest {
    final JdbcTemplate jdbc=mock(JdbcTemplate.class);
    final SkillSimulationService service=new SkillSimulationService(jdbc);
    @BeforeEach void setup(){when(jdbc.query(anyString(),org.mockito.ArgumentMatchers.<RowMapper<Definition>>any())).thenReturn(List.of(
        new Definition("FIRE","Fogo","Agumon","ROOKIE","DAMAGE",140,10,2,1),
        new Definition("HEAL","Cura","Koromon","BABY_II","HEAL",12,2,4,1)));}
    FighterInput input(long hp,long attack,int level,int rebirths,Slot... skills){return new FighterInput("Teste",hp,attack,0,level,rebirths,List.of(skills));}
    @Test void comparesBothInitiativesWithSameArenaEngineAndNoWrites(){
        var result=service.simulate(new Request(input(100,200,40,0),input(100,200,40,0)));
        assertTrue(result.scenarios().get(0).combat().attackerWon());assertFalse(result.scenarios().get(1).combat().attackerWon());
        for(var scenario:result.scenarios())assertEquals(SkillCombat.fight(result.attacker(),result.defender(),scenario.attackerFirst()),scenario.combat());
        verify(jdbc).query(anyString(),org.mockito.ArgumentMatchers.<RowMapper<Definition>>any());verifyNoMoreInteractions(jdbc);
    }
    @Test void effectiveLevelsUseDigimonAndRebirthCapAndPreservePriority(){
        var result=service.simulate(new Request(input(1000,10,1,1,new Slot("HEAL",10),new Slot("FIRE",5)),input(1000,1,40,0)));
        assertEquals(2,result.attackerCap());assertEquals(List.of("HEAL","FIRE"),result.attacker().skills().stream().map(SkillCombat.Technique::code).toList());
        assertTrue(result.attacker().skills().stream().allMatch(t->t.level()==2));
    }
    @Test void rejectsUnknownDuplicateAndMoreThanFourTechniques(){
        assertThrows(BadRequestException.class,()->service.simulate(new Request(input(100,10,40,0,new Slot("X",1)),input(100,10,40,0))));
        assertThrows(BadRequestException.class,()->service.simulate(new Request(input(100,10,40,0,new Slot("FIRE",1),new Slot("FIRE",2)),input(100,10,40,0))));
        assertThrows(BadRequestException.class,()->service.simulate(new Request(input(100,10,40,0,new Slot("FIRE",1),new Slot("FIRE",1),new Slot("FIRE",1),new Slot("FIRE",1),new Slot("FIRE",1)),input(100,10,40,0))));
    }
    @Test void summariesCountActualDamageHealingAndTechniqueUses(){
        var result=service.simulate(new Request(input(1000,10,40,0,new Slot("HEAL",5),new Slot("FIRE",3)),input(5000,100,40,0)));
        for(var scenario:result.scenarios()){
            var stats=scenario.attacker();var events=scenario.combat().events().stream().filter(e->e.actor().equals("ATTACKER")).toList();
            assertEquals(events.size(),stats.actions());assertEquals(stats.actions(),stats.techniques().stream().mapToInt(Usage::uses).sum());
            assertEquals(events.stream().filter(e->e.effect().equals("Cura")).mapToLong(SkillCombat.Event::amount).sum(),stats.healing());
            assertEquals(events.stream().filter(e->!e.effect().equals("Cura")).mapToLong(SkillCombat.Event::amount).sum(),stats.damage());
            assertTrue(stats.healing()>0);
        }
    }
    @Test void validationRejectsUnsafeStatsNullSidesAndInvalidNestedSlots(){
        try(var factory=Validation.buildDefaultValidatorFactory()){
            var v=factory.getValidator();
            assertFalse(v.validate(new Request(null,input(10,1,1,0))).isEmpty());
            assertFalse(v.validate(new Request(input(0,1000001,0,-1,new Slot("",11)),input(10,1,1,0))).isEmpty());
            assertTrue(v.validate(new Request(input(1000000,1000000,1000,10000,new Slot("FIRE",10)),input(10,1,1,0))).isEmpty());
        }
    }
}
