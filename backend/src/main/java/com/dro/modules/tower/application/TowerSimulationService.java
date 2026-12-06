package com.dro.modules.tower.application;

import com.dro.modules.skills.application.SkillSimulationService;
import com.dro.modules.skills.application.SkillSimulationService.FighterInput;
import com.dro.modules.skills.domain.*;
import com.dro.modules.tower.domain.*;
import com.dro.modules.tower.domain.TowerRules.*;
import com.dro.shared.exception.BadRequestException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.*;
import java.math.*;
import java.util.*;

/** Laboratório read-only: mesmo andar, repertório inimigo e motor da torre real. */
@Service
public class TowerSimulationService {
    public record Request(@NotBlank @Pattern(regexp="[0-9]{1,19}") String floor,
        @NotBlank @Pattern(regexp="-?[0-9]{1,19}") String seed,@NotNull Boolean compareAllOrders,
        @NotNull @Size(min=1,max=3) List<@NotNull @Valid FighterInput> allies) {}
    public record FloorView(String number,String kind,String enemyName,String profile,String hp,String attack,String defense,List<SkillCombat.Technique> skills) {}
    public record AllyCap(String id,int cap) {}
    public record Outcome(List<String> order,boolean won,int rounds,String decision,List<TowerCombat.Health> health) {}
    public record Summary(int orders,int wins,int losses,int minRounds,int maxRounds,String meanRounds,String meanAllyHp,String meanEnemyHp) {}
    public record Report(String seed,FloorView floor,List<AllyCap> caps,TowerCombat.Result seededCombat,List<Outcome> outcomes,Summary summary,boolean exhaustive) {}
    private final SkillSimulationService catalog;private final TowerBattleService battle;
    public TowerSimulationService(SkillSimulationService catalog,TowerBattleService battle){this.catalog=catalog;this.battle=battle;}
    private long floorNumber(String value){try{long n=Long.parseLong(value);if(n<1||n>=Long.MAX_VALUE)throw new NumberFormatException();return n;}catch(RuntimeException e){throw new BadRequestException("Andar deve ser um inteiro de 1 a 9223372036854775806");}}
    private long seedNumber(String value){try{return Long.parseLong(value);}catch(RuntimeException e){throw new BadRequestException("Semente deve ser um inteiro de 64 bits");}}
    private FloorView view(Floor f,List<SkillCombat.Technique> skills){return new FloorView(Long.toString(f.number()),f.kind(),f.enemyName(),f.profile(),f.stats().hp().toPlainString(),f.stats().attack().toPlainString(),f.stats().defense().toPlainString(),skills);}
    @Transactional(readOnly=true,isolation=Isolation.REPEATABLE_READ)
    public FloorView preview(String number){var f=TowerRules.floor(floorNumber(number));return view(f,battle.enemySkills(f));}
    @Transactional(readOnly=true,isolation=Isolation.REPEATABLE_READ)
    public Report simulate(Request request){
        var floor=TowerRules.floor(floorNumber(request.floor()));long seed=seedNumber(request.seed());
        if(request.allies()==null||request.allies().isEmpty()||request.allies().size()>3)throw new BadRequestException("Configure de um a três aliados");
        Map<String,SkillSimulationService.Definition> definitions=new HashMap<>();catalog.catalog().forEach(d->definitions.put(d.code(),d));
        List<TowerCombat.Fighter> fighters=new ArrayList<>();List<AllyCap> caps=new ArrayList<>();
        for(int index=0;index<request.allies().size();index++){
            var input=request.allies().get(index);int cap=SkillRules.cap(input.level(),input.rebirths());String id="ally-"+(index+1);caps.add(new AllyCap(id,cap));
            if(input.skills().size()>4||input.skills().stream().map(s->s.code()).distinct().count()!=input.skills().size())throw new BadRequestException("Escolha até quatro técnicas distintas por aliado");
            var skills=input.skills().stream().map(slot->{var d=definitions.get(slot.code());if(d==null)throw new BadRequestException("Técnica não encontrada: "+slot.code());return new SkillCombat.Technique(d.code(),d.name(),SkillCombat.Kind.valueOf(d.kind()),Math.min(cap,slot.trainedLevel()),d.power(),d.growth(),d.cooldown(),d.duration());}).toList();
            fighters.add(new TowerCombat.Fighter(id,input.name(),true,new Stats(BigDecimal.valueOf(input.hp()),BigDecimal.valueOf(input.attack()),BigDecimal.valueOf(input.defense())),skills));
        }
        var enemySkills=battle.enemySkills(floor);fighters.add(new TowerCombat.Fighter("enemy-1",floor.enemyName(),false,floor.stats(),enemySkills));
        var seeded=TowerCombat.fight(fighters,new Random(seed));List<List<String>> orders=new ArrayList<>();
        if(Boolean.TRUE.equals(request.compareAllOrders()))permutations(new ArrayList<>(fighters.stream().map(TowerCombat.Fighter::id).toList()),0,orders);else orders.add(seeded.order());
        List<Outcome> outcomes=new ArrayList<>();BigDecimal allyHp=BigDecimal.ZERO,enemyHp=BigDecimal.ZERO;int totalRounds=0,wins=0,min=60,max=0;
        Set<String> allyIds=new HashSet<>(caps.stream().map(AllyCap::id).toList());
        for(var order:orders){
            var r=order.equals(seeded.order())?seeded:TowerCombat.fight(fighters,order);outcomes.add(new Outcome(r.order(),r.won(),r.rounds(),r.decision(),r.health()));
            if(r.won())wins++;totalRounds+=r.rounds();min=Math.min(min,r.rounds());max=Math.max(max,r.rounds());
            for(var health:r.health())if(allyIds.contains(health.id()))allyHp=allyHp.add(health.remainingHp());else enemyHp=enemyHp.add(health.remainingHp());
        }
        BigDecimal count=BigDecimal.valueOf(outcomes.size());var summary=new Summary(outcomes.size(),wins,outcomes.size()-wins,min,max,BigDecimal.valueOf(totalRounds).divide(count,2,RoundingMode.HALF_UP).toPlainString(),allyHp.divide(count,2,RoundingMode.HALF_UP).toPlainString(),enemyHp.divide(count,2,RoundingMode.HALF_UP).toPlainString());
        return new Report(Long.toString(seed),view(floor,enemySkills),List.copyOf(caps),seeded,List.copyOf(outcomes),summary,Boolean.TRUE.equals(request.compareAllOrders()));
    }
    private void permutations(List<String> ids,int index,List<List<String>> output){
        if(index==ids.size()){output.add(List.copyOf(ids));return;}
        for(int i=index;i<ids.size();i++){Collections.swap(ids,index,i);permutations(ids,index+1,output);Collections.swap(ids,index,i);}
    }
}
