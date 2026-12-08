package com.dro.modules.skills.infra;

import com.dro.modules.digimon.domain.Digimon;
import com.dro.modules.skills.api.SkillDtos.*;
import com.dro.modules.skills.domain.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.util.*;

@Repository
public class SkillRepository {
    private final JdbcTemplate jdbc;private final ObjectMapper mapper;
    public SkillRepository(JdbcTemplate jdbc,ObjectMapper mapper){this.jdbc=jdbc;this.mapper=mapper;}
    public void learn(Digimon d){
        List<String> added=jdbc.query("""
            INSERT INTO digimon_learned_skills(digimon_id,skill_code,trained_level)
            SELECT ?,code,1 FROM skill_definitions WHERE species_id=? ON CONFLICT DO NOTHING RETURNING skill_code
            """,(rs,n)->rs.getString(1),d.getId(),d.getDigimonInfoId());
        for(String code:added){Integer count=jdbc.queryForObject("SELECT count(*) FROM digimon_skill_slots WHERE digimon_id=?",Integer.class,d.getId());
            if(count!=null&&count<4)jdbc.update("INSERT INTO digimon_skill_slots(digimon_id,priority,skill_code) SELECT ?,coalesce(max(priority),0)+1,? FROM digimon_skill_slots WHERE digimon_id=?",d.getId(),code,d.getId());}
    }
    public void inherit(UUID oldId,UUID newId){
        jdbc.update("INSERT INTO digimon_learned_skills(digimon_id,skill_code,trained_level) SELECT ?,skill_code,trained_level FROM digimon_learned_skills WHERE digimon_id=? ON CONFLICT DO NOTHING",newId,oldId);
        jdbc.update("INSERT INTO digimon_skill_slots(digimon_id,priority,skill_code) SELECT ?,priority,skill_code FROM digimon_skill_slots WHERE digimon_id=? ON CONFLICT DO NOTHING",newId,oldId);
    }
    public List<Entry> list(Digimon d){int cap=SkillRules.cap(d.getLevel(),d.getRebirthCount());return jdbc.query("""
        SELECT s.*,i.name AS species,l.trained_level,e.priority FROM digimon_learned_skills l
        JOIN skill_definitions s ON s.code=l.skill_code JOIN digimon_infos i ON i.id=s.species_id
        LEFT JOIN digimon_skill_slots e ON e.digimon_id=l.digimon_id AND e.skill_code=l.skill_code
        WHERE l.digimon_id=? ORDER BY e.priority NULLS LAST,s.code
        """,(rs,n)->new Entry(rs.getString("code"),rs.getString("name"),rs.getString("species"),rs.getString("kind"),rs.getInt("trained_level"),Math.min(cap,rs.getInt("trained_level")),cap,rs.getInt("trained_level")<cap?SkillRules.cost(rs.getInt("trained_level")):0,rs.getInt("cooldown"),rs.getInt("power"),rs.getInt("growth"),rs.getInt("duration"),(Integer)rs.getObject("priority")),d.getId());}
    public List<SkillCombat.Technique> loadout(Digimon d){return list(d).stream().filter(s->s.priority()!=null).map(s->new SkillCombat.Technique(s.code(),s.name(),SkillCombat.Kind.valueOf(s.kind()),s.effectiveLevel(),s.power(),s.growth(),s.cooldown(),s.duration())).toList();}
    public void equip(UUID id,List<String> codes){jdbc.update("DELETE FROM digimon_skill_slots WHERE digimon_id=?",id);for(int i=0;i<codes.size();i++)jdbc.update("INSERT INTO digimon_skill_slots VALUES(?,?,?)",id,i+1,codes.get(i));}
    public void train(UUID id,String code){jdbc.update("UPDATE digimon_learned_skills SET trained_level=trained_level+1 WHERE digimon_id=? AND skill_code=?",id,code);}
    public Optional<String> receipt(UUID player,UUID request){return jdbc.query("SELECT digimon_id::text||':'||skill_code||':'||previous_level||':'||payment_method FROM skill_training_receipts WHERE player_id=? AND request_id=?",(rs,n)->rs.getString(1),player,request).stream().findFirst();}
    public void receipt(UUID player,UUID request,UUID digimon,String code,int previous,int cost){receipt(player,request,digimon,code,previous,cost,"BITS");}
    public void receipt(UUID player,UUID request,UUID digimon,String code,int previous,int cost,String method){jdbc.update("INSERT INTO skill_training_receipts(player_id,request_id,digimon_id,skill_code,previous_level,cost_bits,created_at,payment_method) VALUES(?,?,?,?,?,?,CURRENT_TIMESTAMP,?)",player,request,digimon,code,previous,cost,method);}
    public int discCount(UUID player){return jdbc.queryForObject("SELECT COALESCE(SUM(i.quantity),0)::int FROM inventory_items i JOIN item_definitions d ON d.id=i.item_definition_id WHERE i.player_id=? AND d.code='SKILL_TRAINING_DISC' AND i.item_type='SKILL_TRAINING_DISC'",Integer.class,player);}
    public boolean consumeDisc(UUID player){return jdbc.update("UPDATE inventory_items SET quantity=quantity-1 WHERE id=(SELECT i.id FROM inventory_items i JOIN item_definitions d ON d.id=i.item_definition_id WHERE i.player_id=? AND d.code='SKILL_TRAINING_DISC' AND i.item_type='SKILL_TRAINING_DISC' AND i.quantity>0 ORDER BY i.id LIMIT 1) AND quantity>0",player)==1;}
    public void saveBattle(UUID match,SkillCombat.Result result){try{jdbc.update("INSERT INTO arena_skill_results(match_id,result) VALUES(?,CAST(? AS JSONB))",match,mapper.writeValueAsString(result));}catch(Exception e){throw new IllegalStateException("Falha ao registrar combate",e);}}
    public SkillCombat.Result battle(UUID player,UUID match){return jdbc.query("SELECT r.result FROM arena_skill_results r JOIN arena_matches m ON m.id=r.match_id WHERE r.match_id=? AND (m.attacker_player_id=? OR m.defender_player_id=?)",(rs,n)->{try{return mapper.readValue(rs.getString(1),SkillCombat.Result.class);}catch(Exception e){throw new IllegalStateException(e);}},match,player,player).stream().findFirst().orElseThrow(()->new com.dro.shared.exception.NotFoundException("Detalhes indisponíveis para esta partida"));}
}
