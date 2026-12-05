package com.dro.modules.tower.application;

import com.dro.modules.skills.application.SkillSimulationService;
import com.dro.modules.skills.application.SkillSimulationService.*;
import com.dro.modules.tower.domain.*;
import com.dro.modules.tower.application.TowerSimulationService.Request;
import com.dro.shared.exception.BadRequestException;
import jakarta.validation.Validation;
import org.junit.jupiter.api.*;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class TowerSimulationServiceTest {
    final SkillSimulationService catalog=mock(SkillSimulationService.class);final TowerBattleService battle=mock(TowerBattleService.class);
    final TowerSimulationService service=new TowerSimulationService(catalog,battle);
    @BeforeEach void setup(){lenient().when(catalog.catalog()).thenReturn(List.of(new Definition("FIRE","Chama","Agumon","ROOKIE","DAMAGE",140,10,2,1)));lenient().when(battle.enemySkills(any())).thenReturn(List.of());}
    FighterInput ally(long hp,Slot... skills){return new FighterInput("Aliado",hp,100,0,1,0,List.of(skills));}
    Request request(int count,boolean all,String seed){return new Request("1",seed,all,Collections.nCopies(count,ally(5)));}
    @Test void exhaustivelyComparesAllUniqueOrdersAndCalculatesRealSummary(){
        var r=service.simulate(request(1,true,"42"));assertEquals(2,r.outcomes().size());assertEquals(1,r.summary().wins());assertEquals(1,r.summary().losses());assertEquals("2.50",r.summary().meanAllyHp());assertEquals("20.00",r.summary().meanEnemyHp());
        assertEquals(24,service.simulate(request(3,true,"0")).outcomes().stream().map(o->o.order()).distinct().count());assertEquals(6,service.simulate(request(2,true,"0")).summary().orders());
    }
    @Test void sameSeedReplaysExactTraceAndUsesRealTowerEngine(){
        var r=service.simulate(request(2,false,"-9223372036854775808"));assertEquals(r,service.simulate(request(2,false,"-9223372036854775808")));assertEquals(1,r.outcomes().size());assertFalse(r.exhaustive());
        assertEquals(r.seededCombat(),TowerCombat.fight(r.seededCombat().fighters(),new Random(Long.MIN_VALUE)));
        verify(battle,times(2)).enemySkills(TowerRules.floor(1));verify(catalog,times(2)).catalog();verifyNoMoreInteractions(battle,catalog);
    }
    @Test void alliedTechniquesUseEffectiveCapAndCurrentDefinitions(){
        var r=service.simulate(new Request("21","7",false,List.of(ally(1000,new Slot("FIRE",10)))));
        assertEquals(1,r.caps().get(0).cap());assertEquals(1,r.seededCombat().fighters().get(0).skills().get(0).level());assertEquals("Chama",r.seededCombat().fighters().get(0).skills().get(0).name());assertEquals("21",r.floor().number());
        verify(battle).enemySkills(TowerRules.floor(21));
    }
    @Test void rejectsInvalidFloorsSeedsAndRepertoiresWithoutAnyWrites(){
        assertThrows(BadRequestException.class,()->service.preview("0"));assertThrows(BadRequestException.class,()->service.preview("9223372036854775807"));
        assertThrows(BadRequestException.class,()->service.simulate(request(1,false,"9223372036854775808")));
        assertThrows(BadRequestException.class,()->service.simulate(request(4,true,"1")));
        assertThrows(BadRequestException.class,()->service.simulate(new Request("1","1",false,List.of(ally(100,new Slot("X",1))))));
        assertThrows(BadRequestException.class,()->service.simulate(new Request("1","1",false,List.of(ally(100,new Slot("FIRE",1),new Slot("FIRE",2))))));
    }
    @Test void floorPreviewPreservesLargeNumbersAndDoesNotLoadAlliedCatalog(){var r=service.preview("9223372036854775806");assertEquals("9223372036854775806",r.number());assertTrue(new java.math.BigDecimal(r.hp()).compareTo(java.math.BigDecimal.valueOf(Long.MAX_VALUE))>0);verifyNoInteractions(catalog);}
    @Test void requestValidationCoversNullsArrayBoundsAndNestedStats(){
        try(var factory=Validation.buildDefaultValidatorFactory()){
            var validator=factory.getValidator();
            assertFalse(validator.validate(new Request("x","z",null,List.of())).isEmpty());
            var badAlly=new FighterInput("",0,0,-1,0,-1,List.of(new Slot("",11)));
            assertFalse(validator.validate(new Request("1","1",false,List.of(badAlly))).isEmpty());
            assertTrue(validator.validate(request(3,true,"-1")).isEmpty());
        }
    }
}
