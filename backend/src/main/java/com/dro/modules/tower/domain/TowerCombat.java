package com.dro.modules.tower.domain;

import com.dro.modules.skills.domain.SkillCombat.*;
import com.dro.modules.tower.domain.TowerRules.Stats;
import java.math.*;
import java.util.*;

/** Combate PvE em equipe com precisão arbitrária e iniciativa única para toda a batalha. */
public final class TowerCombat {
    private TowerCombat() {}
    public static final int MAX_ROUNDS=60;
    public record Fighter(String id,String name,boolean ally,Stats stats,List<Technique> skills){public Fighter{skills=List.copyOf(skills);}}
    public record Health(String id,@com.fasterxml.jackson.annotation.JsonFormat(shape=com.fasterxml.jackson.annotation.JsonFormat.Shape.STRING) BigDecimal remainingHp,@com.fasterxml.jackson.annotation.JsonFormat(shape=com.fasterxml.jackson.annotation.JsonFormat.Shape.STRING) BigDecimal maxHp) {}
    public record Event(int round,String actorId,String targetId,String technique,int level,String effect,@com.fasterxml.jackson.annotation.JsonFormat(shape=com.fasterxml.jackson.annotation.JsonFormat.Shape.STRING) BigDecimal amount,@com.fasterxml.jackson.annotation.JsonFormat(shape=com.fasterxml.jackson.annotation.JsonFormat.Shape.STRING) BigDecimal actorHp,@com.fasterxml.jackson.annotation.JsonFormat(shape=com.fasterxml.jackson.annotation.JsonFormat.Shape.STRING) BigDecimal targetHp,List<String> details){public Event{details=List.copyOf(details);}}
    public record Result(boolean won,int rounds,String decision,List<Fighter> fighters,List<String> order,List<Event> events,List<Health> health){public Result{fighters=List.copyOf(fighters);order=List.copyOf(order);events=List.copyOf(events);health=List.copyOf(health);}}
    private static final class State {
        final Fighter f;BigDecimal hp;int turn,guard,guardHits,broken,breakHits;final Map<String,Integer> ready=new HashMap<>();
        State(Fighter f){this.f=f;hp=f.stats().hp();}
    }
    public static Result fight(List<Fighter> fighters,Random random){
        var order=new ArrayList<>(fighters.stream().map(Fighter::id).toList());Collections.shuffle(order,random);return fight(fighters,order);
    }
    public static Result fight(List<Fighter> fighters,List<String> order){
        if(fighters.size()<2||fighters.size()>6||fighters.stream().noneMatch(Fighter::ally)||fighters.stream().allMatch(Fighter::ally)
            ||fighters.stream().map(Fighter::id).distinct().count()!=fighters.size()||order.size()!=fighters.size()||new HashSet<>(order).size()!=order.size()
            ||!new HashSet<>(order).equals(new HashSet<>(fighters.stream().map(Fighter::id).toList())))throw new IllegalArgumentException("Formação/iniciativa inválida");
        List<State> formation=fighters.stream().map(State::new).toList();Map<String,State> byId=new HashMap<>();formation.forEach(s->byId.put(s.f.id(),s));
        List<Event> events=new ArrayList<>();
        for(int round=1;round<=MAX_ROUNDS;round++){
            for(String id:order){
                State actor=byId.get(id);if(actor.hp.signum()<=0)continue;
                State target=formation.stream().filter(s->s.f.ally()!=actor.f.ally()&&s.hp.signum()>0).findFirst().orElse(null);
                if(target==null)return result(formation,order,events,round,"KO");
                events.add(act(actor,target,round));
                if(formation.stream().noneMatch(s->s.f.ally()!=actor.f.ally()&&s.hp.signum()>0))return result(formation,order,events,round,"KO");
            }
        }
        return result(formation,order,events,MAX_ROUNDS,"ROUND_LIMIT");
    }
    private static Result result(List<State> states,List<String> order,List<Event> events,int rounds,String decision){
        boolean won=states.stream().noneMatch(s->!s.f.ally()&&s.hp.signum()>0);
        return new Result(won,rounds,decision,states.stream().map(s->s.f).toList(),order,events,states.stream().map(s->new Health(s.f.id(),s.hp,s.f.stats().hp())).toList());
    }
    private static BigDecimal floor(BigDecimal value){return value.setScale(0,RoundingMode.FLOOR);}
    private static BigDecimal percentage(BigDecimal value,int percent){return floor(value.multiply(BigDecimal.valueOf(percent)).divide(BigDecimal.valueOf(100)));}
    private static String consumed(String label,int value,int hits){return label+" ("+value+"%): "+(hits==0?"efeito encerrado":hits==1?"resta 1 ataque recebido":"restam "+hits+" ataques recebidos");}
    private static Event act(State actor,State enemy,int round){
        actor.turn++;Technique used=null;
        for(var skill:actor.f.skills().stream().limit(4).toList()){
            if(actor.ready.getOrDefault(skill.code(),0)>actor.turn)continue;
            if(skill.kind()==Kind.HEAL&&actor.hp.multiply(BigDecimal.valueOf(100)).compareTo(actor.f.stats().hp().multiply(BigDecimal.valueOf(70)))>=0)continue;
            if(skill.kind()==Kind.GUARD&&actor.guardHits>0)continue;
            if(skill.kind()==Kind.BREAK&&enemy.breakHits>0)continue;
            used=skill;break;
        }
        List<String> details=new ArrayList<>();BigDecimal amount=BigDecimal.ZERO;String effect="Dano";State target=enemy;
        if(used!=null&&used.kind()==Kind.HEAL){
            target=actor;amount=percentage(actor.f.stats().hp(),Math.min(60,used.potency())).max(BigDecimal.ONE).min(actor.f.stats().hp().subtract(actor.hp));actor.hp=actor.hp.add(amount);effect="Cura";
        }else if(used!=null&&used.kind()==Kind.GUARD){
            target=actor;actor.guard=Math.min(60,used.potency());actor.guardHits=used.duration();effect="Proteção de "+actor.guard+"% por "+actor.guardHits+" ataques recebidos";
        }else{
            BigDecimal defense=enemy.f.stats().defense();if(enemy.breakHits>0)defense=percentage(defense,100-enemy.broken);
            amount=percentage(actor.f.stats().attack(),used==null?100:used.potency()).subtract(floor(defense.divide(BigDecimal.valueOf(2)))).max(BigDecimal.ONE);
            if(enemy.guardHits>0)amount=percentage(amount,100-enemy.guard).max(BigDecimal.ONE);
            amount=amount.min(enemy.hp);enemy.hp=enemy.hp.subtract(amount);
            if(enemy.guardHits>0){enemy.guardHits--;details.add(consumed("Proteção de "+enemy.f.name(),enemy.guard,enemy.guardHits));}
            if(enemy.breakHits>0){enemy.breakHits--;details.add(consumed("Redução de defesa de "+enemy.f.name(),enemy.broken,enemy.breakHits));}
            if(used!=null&&used.kind()==Kind.BREAK){enemy.broken=Math.min(60,20+2*(used.level()-1));enemy.breakHits=used.duration();effect="Dano e defesa reduzida em "+enemy.broken+"% por "+enemy.breakHits+" ataques recebidos";}
        }
        if(used!=null)actor.ready.put(used.code(),actor.turn+used.cooldown()+1);
        return new Event(round,actor.f.id(),target.f.id(),used==null?"Ataque básico":used.name(),used==null?0:used.level(),effect,amount,actor.hp,target.hp,details);
    }
}
