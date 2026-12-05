package com.dro.modules.tower.application;

import com.dro.modules.digimon.domain.Digimon;
import com.dro.modules.skills.application.SkillService;
import com.dro.modules.skills.domain.SkillCombat.*;
import com.dro.modules.tower.domain.*;
import com.dro.modules.tower.domain.TowerRules.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class TowerBattleService {
    private final SkillService skills;private final JdbcTemplate jdbc;
    public TowerBattleService(SkillService skills,JdbcTemplate jdbc){this.skills=skills;this.jdbc=jdbc;}
    public List<Technique> enemySkills(Floor floor){
        int level=(int)Math.min(10,1+(floor.number()-1)/20);
        return jdbc.query("""
            WITH chosen AS (
                SELECT current.evolution_line_id,current.step_order FROM evolution_line_steps current
                JOIN evolution_lines line ON line.id=current.evolution_line_id
                JOIN digimon_infos i ON i.id=current.digimon_info_id WHERE lower(i.name)=lower(?)
                ORDER BY line.active DESC,line.code COLLATE "C",line.id LIMIT 1
            ), repertoire AS (
                SELECT s.*,step.step_order FROM chosen c
                JOIN evolution_line_steps step ON step.evolution_line_id=c.evolution_line_id AND step.step_order<=c.step_order
                JOIN skill_definitions s ON s.species_id=step.digimon_info_id
                UNION ALL
                SELECT s.*,0 AS step_order FROM skill_definitions s JOIN digimon_infos i ON i.id=s.species_id
                WHERE lower(i.name)=lower(?) AND NOT EXISTS(SELECT 1 FROM chosen)
            ) SELECT * FROM repertoire ORDER BY step_order DESC,code LIMIT 4
            """,(r,n)->new Technique(r.getString("code"),r.getString("name"),Kind.valueOf(r.getString("kind")),level,r.getInt("power"),r.getInt("growth"),r.getInt("cooldown"),r.getInt("duration")),floor.enemyName(),floor.enemyName());
    }
    public TowerCombat.Result fight(List<Digimon> members,List<Stats> stats,Floor floor){
        List<TowerCombat.Fighter> fighters=new ArrayList<>();
        for(int i=0;i<members.size();i++){
            var d=members.get(i);skills.learnCurrent(d);
            fighters.add(new TowerCombat.Fighter(d.getId().toString(),d.getName(),true,stats.get(i),skills.loadout(d)));
        }
        fighters.add(new TowerCombat.Fighter("enemy-1",floor.enemyName(),false,floor.stats(),enemySkills(floor)));
        return TowerCombat.fight(fighters,ThreadLocalRandom.current());
    }
}
