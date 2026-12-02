package com.dro.modules.skills.domain;
import com.dro.modules.skills.domain.SkillCombat.*;
import org.junit.jupiter.api.Test;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
class SkillCombatTest {
 Technique move(String code,Kind kind,int power,int cooldown){return new Technique(code,code,kind,1,power,0,cooldown,2);}
 Fighter fighter(long hp,long attack,long defense,Technique... skills){return new Fighter("Digimon",hp,attack,defense,List.of(skills));}
 @Test void realDamageDeterminesWinnerAndStopsAfterKnockout(){var r=SkillCombat.fight(fighter(100,200,0),fighter(100,1,0),true);assertTrue(r.attackerWon());assertEquals(0,r.defenderHp());assertEquals(1,r.events().size());assertEquals(100,r.attackerHp());}
 @Test void cooldownSkipsExactlyNextOwnTurns(){var r=SkillCombat.fight(fighter(10000,10,0,move("fire",Kind.DAMAGE,110,2)),fighter(10000,1,0),true);var actions=r.events().stream().filter(e->e.actor().equals("ATTACKER")).toList();assertEquals("fire",actions.get(0).technique());assertEquals("Ataque básico",actions.get(1).technique());assertEquals("Ataque básico",actions.get(2).technique());assertEquals("fire",actions.get(3).technique());}
 @Test void healingIsSkippedAtFullHealthAndNeverExceedsMaximum(){var r=SkillCombat.fight(fighter(100,10,0,move("heal",Kind.HEAL,30,1)),fighter(10000,20,0),true);assertEquals("Ataque básico",r.events().get(0).technique());assertTrue(r.events().stream().anyMatch(e->e.effect().equals("Cura")));assertTrue(r.events().stream().allMatch(e->e.attackerHp()<=100));}
 @Test void guardReducesIncomingDamage(){var r=SkillCombat.fight(fighter(100,1,0,move("guard",Kind.GUARD,50,4)),fighter(100,20,0),true);assertEquals(90,r.events().get(1).attackerHp());}
 @Test void breakReducesDefenseForFollowingHits(){var r=SkillCombat.fight(fighter(10000,100,0,move("break",Kind.BREAK,100,10)),fighter(10000,1,100),true);var a=r.events().stream().filter(e->e.actor().equals("ATTACKER")).toList();assertEquals(50,a.get(0).amount());assertEquals(60,a.get(1).amount());}
 @Test void roundsAreBoundedAndPerfectTieFavorsDefender(){var r=SkillCombat.fight(fighter(10000,1,10000),fighter(10000,1,10000),true);assertEquals(40,r.rounds());assertEquals(80,r.events().size());assertFalse(r.attackerWon());assertEquals("TIE_DEFENDER",r.decision());}
 @Test void initialInitiativeIsKeptAcrossAllRounds(){
  for(boolean attackerFirst:List.of(true,false)){
   var r=SkillCombat.fight(fighter(10000,1,0),fighter(10000,1,0),attackerFirst);
   assertEquals(80,r.events().size());
   for(int i=0;i<r.events().size();i++){
    assertEquals((i%2==0)==attackerFirst?"ATTACKER":"DEFENDER",r.events().get(i).actor());
    assertEquals(i/2+1,r.events().get(i).round());
   }
  }
 }
 @Test void defenderCanKnockOutBeforeAttackerActs(){
  var r=SkillCombat.fight(fighter(100,1,0),fighter(100,200,0),false);
  assertFalse(r.attackerWon());assertEquals(1,r.events().size());
  assertEquals("DEFENDER",r.events().get(0).actor());assertEquals(0,r.attackerHp());
 }
 @Test void trainedPotencyChangesCombatDamage(){var low=move("fire",Kind.DAMAGE,100,0);var high=new Technique("fire","fire",Kind.DAMAGE,5,100,10,0,1);var a=SkillCombat.fight(fighter(1000,100,0,low),fighter(1000,1,0),true);var b=SkillCombat.fight(fighter(1000,100,0,high),fighter(1000,1,0),true);assertTrue(b.events().get(0).amount()>a.events().get(0).amount());}
 @Test void guardLogIdentifiesTargetConsumptionExpiryAndFreshReapplication(){
  var r=SkillCombat.fight(fighter(1000,1,0,move("guard",Kind.GUARD,20,4)),fighter(1000,100,0),true);
  var hits=r.events().stream().filter(e->e.actor().equals("DEFENDER")).toList();
  assertEquals(List.of("Proteção do atacante (20%): resta 1 ataque recebido"),hits.get(0).details());
  assertEquals(List.of("Proteção do atacante (20%): efeito encerrado"),hits.get(1).details());
  assertTrue(hits.get(2).details().isEmpty());assertEquals(100,hits.get(2).amount());
  assertEquals(80,hits.get(5).amount());assertEquals(hits.get(0).details(),hits.get(5).details());
 }
 @Test void breakLogEndsAfterTwoFollowingHitsAndDoesNotConsumeOnApplication(){
  var r=SkillCombat.fight(fighter(10000,100,0,move("break",Kind.BREAK,100,10)),fighter(10000,1,100),true);
  var hits=r.events().stream().filter(e->e.actor().equals("ATTACKER")).toList();
  assertTrue(hits.get(0).details().isEmpty());
  assertEquals(List.of("Redução de defesa do defensor (20%): resta 1 ataque recebido"),hits.get(1).details());
  assertEquals(List.of("Redução de defesa do defensor (20%): efeito encerrado"),hits.get(2).details());
  assertTrue(hits.get(3).details().isEmpty());assertEquals(50,hits.get(3).amount());
 }
 @Test void legacyCombatEventsDeserializeWithoutDetails() throws Exception {
  var mapper=new com.fasterxml.jackson.databind.ObjectMapper();
  var event=mapper.readValue("{\"round\":1,\"actor\":\"ATTACKER\",\"technique\":\"Ataque básico\",\"level\":0,\"effect\":\"Dano\",\"amount\":1,\"attackerHp\":10,\"defenderHp\":9}",Event.class);
  assertTrue(event.details().isEmpty());
 }
}
