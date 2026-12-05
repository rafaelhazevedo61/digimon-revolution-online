package com.dro.modules.skills.infra;

import com.dro.modules.skills.api.AdminSkillDtos.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.sql.*;
import java.util.*;

@Repository
public class AdminSkillRepository {
    private final JdbcTemplate jdbc;private final ObjectMapper mapper;
    public AdminSkillRepository(JdbcTemplate jdbc,ObjectMapper mapper){this.jdbc=jdbc;this.mapper=mapper;}
    private Definition row(ResultSet r,int n)throws SQLException{return new Definition(r.getString("code"),r.getString("species"),r.getString("stage"),r.getString("kind"),r.getString("name"),r.getInt("power"),r.getInt("growth"),r.getInt("cooldown"),r.getInt("duration"),r.getLong("version"));}
    public List<Definition> list(String q,String kind){return jdbc.query("""
        SELECT s.*,i.name species,i.stage FROM skill_definitions s JOIN digimon_infos i ON i.id=s.species_id
        WHERE (strpos(lower(i.name),lower(?))>0 OR strpos(lower(s.name),lower(?))>0)
          AND (?='' OR s.kind=?) ORDER BY lower(i.name),s.code
        """,this::row,q,q,kind,kind);}
    public Optional<Definition> lock(String code){return jdbc.query("""
        SELECT s.*,i.name species,i.stage FROM skill_definitions s JOIN digimon_infos i ON i.id=s.species_id
        WHERE s.code=? FOR UPDATE OF s
        """,this::row,code).stream().findFirst();}
    public void update(Definition d){jdbc.update("UPDATE skill_definitions SET name=?,power=?,growth=?,cooldown=?,duration=?,version=? WHERE code=?",d.name(),d.power(),d.growth(),d.cooldown(),d.duration(),d.version(),d.code());}
    public void history(UUID actor,Definition before,Definition after){try{
        jdbc.update("INSERT INTO skill_definition_changes(skill_code,actor_id,version,before_values,after_values) VALUES(?,?,?,CAST(? AS JSONB),CAST(? AS JSONB))",after.code(),actor,after.version(),mapper.writeValueAsString(before),mapper.writeValueAsString(after));
    }catch(com.fasterxml.jackson.core.JsonProcessingException e){throw new IllegalStateException("Falha ao registrar alteração de técnica",e);}}
    public List<Change> history(String code){return jdbc.query("""
        SELECT c.*,p.username actor_name FROM skill_definition_changes c LEFT JOIN players p ON p.id=c.actor_id
        WHERE c.skill_code=? ORDER BY c.id DESC LIMIT 50
        """,(r,n)->{try{return new Change(r.getLong("id"),r.getObject("actor_id",UUID.class),r.getString("actor_name"),r.getTimestamp("created_at").toInstant(),mapper.readValue(r.getString("before_values"),Definition.class),mapper.readValue(r.getString("after_values"),Definition.class));}catch(com.fasterxml.jackson.core.JsonProcessingException e){throw new IllegalStateException("Falha ao ler histórico de técnica",e);}},code);}
}
