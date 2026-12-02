package com.dro.modules.skills.domain;

import java.util.*;

/** Motor puro: HP transitório, uma ação por parceiro/rodada, máximo de 40 rodadas. */
public final class SkillCombat {
    private SkillCombat() {}
    public enum Kind { DAMAGE, HEAL, GUARD, BREAK }
    public record Technique(String code,String name,Kind kind,int level,int power,int growth,int cooldown,int duration) {
        public int potency(){return Math.max(1,power+growth*(level-1));}
    }
    public record Fighter(String name,long hp,long attack,long defense,List<Technique> skills) {}
    public record Event(int round,String actor,String technique,int level,String effect,long amount,long attackerHp,long defenderHp,List<String> details) {
        public Event {details=details==null?List.of():List.copyOf(details);}
        public Event(int round,String actor,String technique,int level,String effect,long amount,long attackerHp,long defenderHp){this(round,actor,technique,level,effect,amount,attackerHp,defenderHp,List.of());}
    }
    public record Result(boolean attackerWon,int rounds,long attackerMaxHp,long defenderMaxHp,long attackerHp,long defenderHp,String decision,List<Event> events) {}
    private static final class State {
        Fighter f;long hp;int guard,guardHits,broken,breakHits,turn;Map<String,Integer> ready=new HashMap<>();
        State(Fighter f){this.f=f;hp=Math.max(1,f.hp());}
    }
    public static Result fight(Fighter a,Fighter b,boolean attackerFirst){
        State left=new State(a),right=new State(b);List<Event> log=new ArrayList<>();int round=0;
        for(round=1;round<=40;round++){
            boolean first=attackerFirst;
            act(first?left:right,first?right:left,round,left,right,log);
            if(left.hp<=0||right.hp<=0)break;
            act(first?right:left,first?left:right,round,left,right,log);
            if(left.hp<=0||right.hp<=0)break;
        }
        boolean won=right.hp<=0||(left.hp>0&&((double)left.hp/Math.max(1,a.hp())>(double)right.hp/Math.max(1,b.hp())));
        String decision=left.hp<=0||right.hp<=0?"KO":"HP_RATIO";
        if(decision.equals("HP_RATIO")&&(double)left.hp/Math.max(1,a.hp())==(double)right.hp/Math.max(1,b.hp()))decision="TIE_DEFENDER";
        return new Result(won,Math.min(round,40),Math.max(1,a.hp()),Math.max(1,b.hp()),left.hp,right.hp,decision,List.copyOf(log));
    }
    private static String effectConsumption(String label,int percentage,int remaining){
        return label+" ("+percentage+"%): "+(remaining==0?"efeito encerrado":remaining==1?"resta 1 ataque recebido":"restam "+remaining+" ataques recebidos");
    }
    private static void act(State actor,State target,int round,State left,State right,List<Event> log){
        actor.turn++;
        Technique used=null;
        for(Technique t:actor.f.skills().stream().limit(4).toList()){
            if(actor.ready.getOrDefault(t.code(),0)>actor.turn)continue;
            if(t.kind()==Kind.HEAL&&actor.hp*100>=Math.max(1,actor.f.hp())*70)continue;
            if(t.kind()==Kind.GUARD&&actor.guardHits>0)continue;
            if(t.kind()==Kind.BREAK&&target.breakHits>0)continue;
            used=t;break;
        }
        long amount=0;String effect="Dano";List<String> details=new ArrayList<>();
        if(used!=null&&used.kind()==Kind.HEAL){amount=Math.min(Math.max(1,actor.f.hp())-actor.hp,Math.max(1,actor.f.hp()*Math.min(60,used.potency())/100));actor.hp+=amount;effect="Cura";}
        else if(used!=null&&used.kind()==Kind.GUARD){actor.guard=Math.min(60,used.potency());actor.guardHits=used.duration();effect="Proteção de "+actor.guard+"% por "+actor.guardHits+" ataques recebidos";}
        else{
            long defense=Math.max(0,target.f.defense());
            if(target.breakHits>0)defense=defense*(100-target.broken)/100;
            long attack=Math.max(1,actor.f.attack());long potency=used==null?100:used.potency();
            amount=Math.max(1,attack*potency/100-defense/2);
            if(target.guardHits>0)amount=Math.max(1,amount*(100-target.guard)/100);
            amount=Math.min(target.hp,amount);target.hp-=amount;
            String targetLabel=target==left?"atacante":"defensor";
            if(target.guardHits>0){
                target.guardHits--;
                details.add(effectConsumption("Proteção do "+targetLabel,target.guard,target.guardHits));
            }
            if(target.breakHits>0){
                target.breakHits--;
                details.add(effectConsumption("Redução de defesa do "+targetLabel,target.broken,target.breakHits));
            }
            if(used!=null&&used.kind()==Kind.BREAK){target.broken=Math.min(60,20+2*(used.level()-1));target.breakHits=used.duration();effect="Dano e defesa reduzida em "+target.broken+"% por "+target.breakHits+" ataques";}
        }
        if(used!=null)actor.ready.put(used.code(),actor.turn+used.cooldown()+1);
        log.add(new Event(round,actor==left?"ATTACKER":"DEFENDER",used==null?"Ataque básico":used.name(),used==null?0:used.level(),effect,amount,left.hp,right.hp,details));
    }
}
