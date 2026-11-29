package com.dro.modules.expedition.domain;

import com.dro.modules.expedition.domain.ExpeditionRules.*;
import org.junit.jupiter.api.Test;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;

class ExpeditionRulesTest {
    private Encounter enemy(long hp,long attack){return new Encounter("Teste",List.of(new Enemy("Inimigo",new Stats(hp,attack,0))));}
    @Test void catalogHasTwoDifficultiesAndThreeWavesEach(){
        var catalog=ExpeditionRules.catalog(2);assertEquals(2,catalog.size());
        for(var d:catalog){assertEquals(3,d.encounters().size());assertEquals(2,d.encounters().get(0).enemies().size());assertEquals(1,d.encounters().get(2).enemies().size());}
        assertEquals(150,ExpeditionRules.catalog(3).get(0).encounters().get(0).enemies().get(0).stats().hp());
    }
    @Test void rejectsSoloAndMoreThanThree(){
        assertThrows(IllegalArgumentException.class,()->ExpeditionRules.fight(List.of(new Stats(10,1,0)),List.of(enemy(1,1))));
        assertThrows(IllegalArgumentException.class,()->ExpeditionRules.catalog(4));
    }
    @Test void healthCarriesBetweenEncountersAndNoRevival(){
        var team=List.of(new Stats(12,10,0),new Stats(50,10,0));
        var battle=ExpeditionRules.fight(team,List.of(enemy(35,15),enemy(15,1)));
        assertTrue(battle.won());assertEquals(0L,battle.waves().get(0).remainingHp().get(0));assertEquals(0L,battle.remainingHp().get(0));
        assertTrue(battle.waves().get(1).rounds()>=2,"KO member cannot attack next wave");
    }
    @Test void battleIsBoundedAndStopsAfterDefeat(){
        var battle=ExpeditionRules.fight(List.of(new Stats(1000,1,0),new Stats(1000,1,0)),List.of(enemy(10000,1),enemy(1,1)));
        assertFalse(battle.won());assertEquals(1,battle.waves().size());assertEquals(60,battle.waves().get(0).rounds());
    }
    @Test void deterministicWinKeepsHealthWhenEnemiesDieBeforeAttacking(){
        var team=List.of(new Stats(100,10000,100),new Stats(100,10000,100));
        var d=ExpeditionRules.definition("NORMAL",2);var a=ExpeditionRules.fight(team,d.encounters());
        assertTrue(a.won());assertEquals(3,a.waves().size());assertEquals(List.of(100L,100L),a.remainingHp());assertEquals(a,ExpeditionRules.fight(team,d.encounters()));
    }
    @Test void ignoresNoEnemyAttacksAfterFullPartyDeath(){
        var encounter=new Encounter("Grupo",List.of(new Enemy("A",new Stats(100,100,0)),new Enemy("B",new Stats(100,100,0))));
        var battle=ExpeditionRules.fight(List.of(new Stats(1,1,0),new Stats(1,1,0)),List.of(encounter));
        assertFalse(battle.won());assertEquals(List.of(0L,0L),battle.remainingHp());
    }
}
