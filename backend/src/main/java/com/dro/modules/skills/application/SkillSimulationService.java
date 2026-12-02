package com.dro.modules.skills.application;

import com.dro.modules.skills.domain.*;
import com.dro.shared.exception.BadRequestException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

/** Simulação isolada: lê o catálogo e usa o mesmo motor da Arena, sem gravar partidas. */
@Service
public class SkillSimulationService {
    public record Definition(String code,String name,String species,String stage,String kind,int power,int growth,int cooldown,int duration) {}
    public record Slot(@NotBlank String code,@Min(1) @Max(10) int trainedLevel) {}
    public record FighterInput(@NotBlank @Size(max=60) String name,@Min(1) @Max(1000000) long hp,
        @Min(1) @Max(1000000) long attack,@Min(0) @Max(1000000) long defense,
        @Min(1) @Max(1000) int level,@Min(0) @Max(10000) int rebirths,
        @NotNull @Size(max=4) List<@NotNull @Valid Slot> skills) {}
    public record Request(@NotNull @Valid FighterInput attacker,@NotNull @Valid FighterInput defender) {}
    public record Usage(String technique,int level,int uses,long damage,long healing) {}
    public record Stats(long damage,long healing,int actions,List<Usage> techniques) {}
    public record Scenario(boolean attackerFirst,SkillCombat.Result combat,Stats attacker,Stats defender) {}
    public record Comparison(int attackerCap,int defenderCap,SkillCombat.Fighter attacker,SkillCombat.Fighter defender,List<Scenario> scenarios) {}
    private final JdbcTemplate jdbc;
    public SkillSimulationService(JdbcTemplate jdbc){this.jdbc=jdbc;}
    @Transactional(readOnly=true)
    public List<Definition> catalog(){return jdbc.query("""
        SELECT s.*,i.name species,i.stage FROM skill_definitions s
        JOIN digimon_infos i ON i.id=s.species_id ORDER BY i.name,s.code
        """,(rs,n)->new Definition(rs.getString("code"),rs.getString("name"),rs.getString("species"),rs.getString("stage"),rs.getString("kind"),rs.getInt("power"),rs.getInt("growth"),rs.getInt("cooldown"),rs.getInt("duration")));}
    @Transactional(readOnly=true)
    public Comparison simulate(Request request){
        Map<String,Definition> definitions=new HashMap<>();catalog().forEach(d->definitions.put(d.code(),d));
        var a=fighter(request.attacker(),definitions);var b=fighter(request.defender(),definitions);
        return new Comparison(SkillRules.cap(request.attacker().level(),request.attacker().rebirths()),SkillRules.cap(request.defender().level(),request.defender().rebirths()),a,b,
            List.of(scenario(a,b,true),scenario(a,b,false)));
    }
    private SkillCombat.Fighter fighter(FighterInput input,Map<String,Definition> definitions){
        if(input.skills().size()>4||input.skills().stream().map(Slot::code).distinct().count()!=input.skills().size())throw new BadRequestException("Selecione até quatro técnicas distintas por lado");
        int cap=SkillRules.cap(input.level(),input.rebirths());
        var techniques=input.skills().stream().map(slot->{
            var d=definitions.get(slot.code());if(d==null)throw new BadRequestException("Técnica não encontrada: "+slot.code());
            return new SkillCombat.Technique(d.code(),d.name(),SkillCombat.Kind.valueOf(d.kind()),Math.min(slot.trainedLevel(),cap),d.power(),d.growth(),d.cooldown(),d.duration());
        }).toList();
        return new SkillCombat.Fighter(input.name(),input.hp(),input.attack(),input.defense(),techniques);
    }
    private Scenario scenario(SkillCombat.Fighter a,SkillCombat.Fighter b,boolean first){
        var result=SkillCombat.fight(a,b,first);
        return new Scenario(first,result,stats(result,"ATTACKER"),stats(result,"DEFENDER"));
    }
    private Stats stats(SkillCombat.Result result,String actor){
        var events=result.events().stream().filter(e->e.actor().equals(actor)).toList();
        Map<String,List<SkillCombat.Event>> groups=new LinkedHashMap<>();
        for(var e:events)groups.computeIfAbsent(e.technique()+":"+e.level(),k->new ArrayList<>()).add(e);
        List<Usage> usages=groups.values().stream().map(g->new Usage(g.get(0).technique(),g.get(0).level(),g.size(),damage(g),healing(g))).toList();
        return new Stats(damage(events),healing(events),events.size(),usages);
    }
    private long damage(List<SkillCombat.Event> events){return events.stream().filter(e->!e.effect().equals("Cura")).mapToLong(SkillCombat.Event::amount).sum();}
    private long healing(List<SkillCombat.Event> events){return events.stream().filter(e->e.effect().equals("Cura")).mapToLong(SkillCombat.Event::amount).sum();}
}
