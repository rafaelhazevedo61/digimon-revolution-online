package com.dro.modules.tower.domain;

import com.dro.modules.skills.domain.SkillCombat.*;
import org.junit.jupiter.api.Test;
import java.math.BigDecimal;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;

class TowerCombatTest {
    TowerCombat.Fighter f(String id,boolean ally,int hp,int atk,int def,Technique... skills){return new TowerCombat.Fighter(id,id,ally,TowerRules.Stats.of(hp,atk,def),List.of(skills));}
    Technique t(String id,Kind kind,int power,int cooldown){return new Technique(id,id,kind,1,power,0,cooldown,2);}
    @Test void fixedMixedInitiativeRepeatsAndEachLivingDigimonActsOncePerRound(){
        var fs=List.of(f("a",true,10000,1,0),f("b",true,10000,1,0),f("e",false,10000,1,0));var order=List.of("b","e","a");
        var r=TowerCombat.fight(fs,order);assertEquals(order,r.order());assertEquals(60,r.rounds());assertEquals(180,r.events().size());
        for(int round=1;round<=60;round++){final int n=round;assertEquals(order,r.events().stream().filter(e->e.round()==n).map(TowerCombat.Event::actorId).toList());}
    }
    @Test void knockoutSkipsScheduledActionAndEnemyTargetsNextInFormation(){
        var r=TowerCombat.fight(List.of(f("a",true,1,1,0),f("b",true,100,1,0),f("e",false,100,10,0)),List.of("e","a","b"));
        assertTrue(r.events().stream().noneMatch(e->e.actorId().equals("a")));assertEquals("a",r.events().get(0).targetId());assertEquals("b",r.events().get(2).targetId());
    }
    @Test void targetsFormationInsteadOfInitiativeAndStopsImmediatelyAfterLastKnockout(){
        var r=TowerCombat.fight(List.of(f("a",true,100,1000,0),f("e1",false,10,1,0),f("e2",false,10,1,0)),List.of("a","e2","e1"));
        assertEquals("e1",r.events().get(0).targetId());assertEquals("e2",r.events().get(2).targetId());assertEquals(3,r.events().size());assertTrue(r.won());assertEquals(2,r.rounds());
    }
    @Test void cooldownAdvancesInOwnActionsRegardlessOfOtherParticipants(){
        var r=TowerCombat.fight(List.of(f("a",true,10000,1,0,t("fire",Kind.DAMAGE,110,2)),f("b",true,10000,1,0),f("e",false,10000,1,0)),List.of("b","e","a"));
        var acts=r.events().stream().filter(e->e.actorId().equals("a")).toList();assertEquals(List.of("fire","Ataque básico","Ataque básico","fire"),acts.subList(0,4).stream().map(TowerCombat.Event::technique).toList());
    }
    @Test void healingTargetsSelfAndUsesActualRecoveryClampedToMaximum(){
        var r=TowerCombat.fight(List.of(f("a",true,100,1,0,t("heal",Kind.HEAL,50,0)),f("b",true,1000,1,0),f("e",false,10000,40,0)),List.of("e","a","b"));
        var heal=r.events().get(1);assertEquals("Cura",heal.effect());assertEquals("a",heal.targetId());assertEquals(new BigDecimal("40"),heal.amount());assertEquals(new BigDecimal("100"),heal.actorHp());assertTrue(heal.details().isEmpty());
    }
    @Test void guardIsConsumedByEachIncomingAttackEvenInsideSameRound(){
        var r=TowerCombat.fight(List.of(f("a",true,10000,1,0,t("guard",Kind.GUARD,20,4)),f("e1",false,10000,100,0),f("e2",false,10000,100,0)),List.of("a","e1","e2"));
        assertEquals(new BigDecimal("80"),r.events().get(1).amount());assertTrue(r.events().get(1).details().get(0).contains("resta 1"));assertTrue(r.events().get(2).details().get(0).contains("encerrado"));assertEquals(new BigDecimal("100"),r.events().get(4).amount());
    }
    @Test void ruptureAffectsTwoSubsequentTeamHitsAndDoesNotAccumulate(){
        var r=TowerCombat.fight(List.of(f("a",true,10000,100,0,t("break",Kind.BREAK,100,10)),f("b",true,10000,100,0),f("e",false,10000,1,100)),List.of("a","b","e"));
        assertEquals(new BigDecimal("50"),r.events().get(0).amount());assertEquals(new BigDecimal("60"),r.events().get(1).amount());assertEquals(new BigDecimal("60"),r.events().get(3).amount());assertTrue(r.events().get(3).details().get(0).contains("encerrado"));assertEquals(new BigDecimal("50"),r.events().get(4).amount());
    }
    @Test void survivingEnemyAtRoundLimitMeansDefeat(){var r=TowerCombat.fight(List.of(f("a",true,10000,1,0),f("e",false,10000,1,0)),List.of("a","e"));assertFalse(r.won());assertEquals("ROUND_LIMIT",r.decision());assertEquals(60,r.rounds());}
    @Test void arbitraryFloorStatsDoNotOverflowAndCombatSnapshotsRoundTrip() throws Exception {
        var enemy=new TowerCombat.Fighter("e","Guardião",false,TowerRules.floor(Long.MAX_VALUE-1).stats(),List.of());
        var r=TowerCombat.fight(List.of(f("a",true,100,100,100),enemy),List.of("a","e"));assertFalse(r.won());assertEquals(BigDecimal.ONE,r.events().get(0).amount());
        var mapper=new com.fasterxml.jackson.databind.ObjectMapper();String json=mapper.writeValueAsString(r);assertEquals(r,mapper.readValue(json,TowerCombat.Result.class));assertTrue(json.contains("\"amount\":\"1\""));
    }
    @Test void seededShuffleIsOnePermutationAndDoesNotChangeFormation(){
        var fs=List.of(f("a",true,1000,1,0),f("b",true,1000,1,0),f("e",false,1000,1,0));var r=TowerCombat.fight(fs,new Random(42));assertEquals(fs,r.fighters());assertEquals(Set.of("a","b","e"),new HashSet<>(r.order()));assertEquals(3,r.order().size());
        assertThrows(IllegalArgumentException.class,()->TowerCombat.fight(fs,List.of("a","a","e")));
    }
    @Test void singleOpponentEffectsAndCooldownsMatchArenaForBothInitiatives(){
        var techniques=List.of(t("heal",Kind.HEAL,20,4),t("guard",Kind.GUARD,20,4),t("break",Kind.BREAK,110,3),t("fire",Kind.DAMAGE,140,2));
        for(boolean first:List.of(true,false)){
            var arena=com.dro.modules.skills.domain.SkillCombat.fight(new com.dro.modules.skills.domain.SkillCombat.Fighter("a",200,70,10,techniques),new com.dro.modules.skills.domain.SkillCombat.Fighter("e",200,70,10,techniques),first);
            var tower=TowerCombat.fight(List.of(new TowerCombat.Fighter("a","a",true,TowerRules.Stats.of(200,70,10),techniques),new TowerCombat.Fighter("e","e",false,TowerRules.Stats.of(200,70,10),techniques)),first?List.of("a","e"):List.of("e","a"));
            assertEquals("KO",arena.decision());assertEquals(arena.rounds(),tower.rounds());assertEquals(arena.attackerWon(),tower.won());assertEquals(arena.events().size(),tower.events().size());
            for(int n=0;n<arena.events().size();n++){assertEquals(arena.events().get(n).technique(),tower.events().get(n).technique());assertEquals(BigDecimal.valueOf(arena.events().get(n).amount()),tower.events().get(n).amount());}
        }
    }
}
