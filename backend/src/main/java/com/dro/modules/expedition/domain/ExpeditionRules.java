package com.dro.modules.expedition.domain;

import java.util.*;

/** Combate determinístico e limitado: HP só existe nesta tentativa, nunca altera HP fora dela. */
public final class ExpeditionRules {
    private ExpeditionRules() {}
    public static final int DAILY_ATTEMPTS = 3;
    public record Stats(long hp, long attack, long defense) {
        public Stats { if (hp < 1 || attack < 1 || defense < 0) throw new IllegalArgumentException("Atributos inválidos"); }
    }
    public record Enemy(String name, Stats stats) {}
    public record Encounter(String name, List<Enemy> enemies) {}
    public record Definition(String code,String name,String stage,int level,int bits,int chests,List<Encounter> encounters) {}
    public record Wave(String name,boolean won,int rounds,List<Long> remainingHp,List<Long> enemyRemainingHp,List<Enemy> enemies) {}
    public record Battle(boolean won,List<Wave> waves,List<Long> remainingHp) {}

    public static List<Definition> catalog(int participants) {
        if (participants < 2 || participants > 3) throw new IllegalArgumentException("Participantes inválidos");
        return List.of(new Definition("NORMAL","Ruínas da Savana — Normal","ROOKIE",10,800,1,List.of(
                wave("Patrulha da entrada","Goblimon",100,18,8,2,participants),
                wave("Máquinas nas ruínas","Hagurumon",140,22,12,2,participants),
                wave("Guardião da expedição","Ogremon",450,45,18,1,participants))),
            new Definition("ADVANCED","Ruínas da Savana — Avançada","CHAMPION",20,1600,2,List.of(
                wave("Patrulha blindada","Tankmon",600,70,40,2,participants),
                wave("Defensores das ruínas","Guardromon",800,90,60,2,participants),
                wave("Guardião da expedição","Andromon",2200,140,85,1,participants))));
    }
    public static Definition definition(String code,int participants) {
        return catalog(participants).stream().filter(d->d.code().equals(code)).findFirst()
                .orElseThrow(()->new IllegalArgumentException("Dificuldade inválida"));
    }
    private static Encounter wave(String name,String enemy,long hp,long atk,long def,int count,int participants) {
        List<Enemy> enemies=new ArrayList<>();
        for(int i=0;i<count;i++)enemies.add(new Enemy(enemy+(count>1?" "+(i+1):""),new Stats(hp*participants/2,atk,def)));
        return new Encounter(name,List.copyOf(enemies));
    }
    private static long damage(Stats a,Stats b) { return Math.max(1,Math.max(a.attack()-(b.defense()/2), (a.attack()+9)/10)); }

    public static Battle fight(List<Stats> team,List<Encounter> encounters) {
        if(team.size()<2||team.size()>3)throw new IllegalArgumentException("São necessários 2 ou 3 jogadores");
        List<Long> health=new ArrayList<>(team.stream().map(Stats::hp).toList());
        List<Wave> waves=new ArrayList<>();
        for(var encounter:encounters) {
            if(encounter.enemies().isEmpty())throw new IllegalArgumentException("Encontro sem inimigos");
            List<Long> enemyHp=new ArrayList<>(encounter.enemies().stream().map(e->e.stats().hp()).toList());
            boolean won=false;int rounds=0,target=0;
            for(int round=1;round<=60;round++) {
                rounds=round;
                for(int i=0;i<team.size();i++) {
                    if(health.get(i)<=0)continue;
                    int e=0;while(e<enemyHp.size()&&enemyHp.get(e)<=0)e++;
                    if(e==enemyHp.size())break;
                    enemyHp.set(e,Math.max(0,enemyHp.get(e)-damage(team.get(i),encounter.enemies().get(e).stats())));
                }
                if(enemyHp.stream().allMatch(h->h==0)){won=true;break;}
                for(int e=0;e<enemyHp.size();e++) {
                    if(enemyHp.get(e)<=0)continue;
                    while(health.get(target)<=0)target=(target+1)%team.size();
                    health.set(target,Math.max(0,health.get(target)-damage(encounter.enemies().get(e).stats(),team.get(target))));
                    target=(target+1)%team.size();
                    if(health.stream().allMatch(h->h==0))break;
                }
                if(health.stream().allMatch(h->h==0))break;
            }
            waves.add(new Wave(encounter.name(),won,rounds,List.copyOf(health),List.copyOf(enemyHp),List.copyOf(encounter.enemies())));
            if(!won)return new Battle(false,List.copyOf(waves),List.copyOf(health));
        }
        return new Battle(true,List.copyOf(waves),List.copyOf(health));
    }
}
