package com.dro.modules.activityhistory.infra;

import com.dro.modules.activityhistory.api.ActivityHistoryDtos.*;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.*;

@Repository
public class ActivityHistoryRepository {
    private final JdbcTemplate jdbc;private final ObjectMapper mapper;
    public ActivityHistoryRepository(JdbcTemplate jdbc,ObjectMapper mapper){this.jdbc=jdbc;this.mapper=mapper;}
    public void record(UUID player,String event,View view){
        try{jdbc.update("""
            INSERT INTO player_activity_history(player_id,source_event_id,activity_type,title,summary,details)
            VALUES(?,?,?,?,?,CAST(? AS JSONB)) ON CONFLICT(player_id,source_event_id) DO NOTHING
            """,player,event,view.type().name(),view.title(),view.summary(),mapper.writeValueAsString(view.details()));}
        catch(com.fasterxml.jackson.core.JsonProcessingException e){throw new IllegalStateException(e);}
    }
    public List<Entry> list(UUID player,Type type,Instant from,Instant to,long before,int size){
        return list(player,type,from,to,before,size,"");
    }
    public List<Entry> list(UUID player,Type type,Instant from,Instant to,long before,int size,String search){
        String pattern="%"+search.toLowerCase(Locale.ROOT).replace("!","!!").replace("%","!%").replace("_","!_")+"%";
        return jdbc.query("""
            SELECT id,activity_type,title,summary,details,occurred_at FROM player_activity_history
            WHERE player_id=? AND occurred_at>=? AND occurred_at<? AND id<?
              AND (CAST(? AS VARCHAR) IS NULL OR activity_type=?)
              AND (? = '' OR lower(title || ' ' || summary || ' ' || details::text) LIKE ? ESCAPE '!')
            ORDER BY id DESC LIMIT ?
            """,(rs,row)->{
                List<String> details;
                try{details=mapper.readValue(rs.getString("details"),new TypeReference<List<String>>(){});}
                catch(Exception e){throw new IllegalStateException("Histórico inválido",e);}
                return new Entry(rs.getString("id"),Type.valueOf(rs.getString("activity_type")),rs.getString("title"),rs.getString("summary"),details,rs.getTimestamp("occurred_at").toInstant());
            },player,Timestamp.from(from),Timestamp.from(to),before,type==null?null:type.name(),type==null?null:type.name(),search,pattern,size);
    }
    public int purge(Instant cutoff){return jdbc.update("""
        DELETE FROM player_activity_history WHERE id IN (
            SELECT id FROM player_activity_history WHERE occurred_at<? ORDER BY occurred_at,id
            LIMIT 5000 FOR UPDATE SKIP LOCKED)
        """,Timestamp.from(cutoff));}
    public Map<String,String> itemNames(Collection<String> codes){
        if(codes.isEmpty())return Map.of();
        Map<String,String> names=new HashMap<>();
        String placeholders=String.join(",",Collections.nCopies(codes.size(),"?"));
        jdbc.query("SELECT code,name FROM item_definitions WHERE code IN ("+placeholders+")",rs->{names.put(rs.getString("code"),rs.getString("name"));},codes.toArray());
        return names;
    }
    public String achievementName(String code){return jdbc.query("SELECT name FROM achievement_definitions WHERE code=?",(rs,n)->rs.getString(1),code).stream().findFirst().orElse("Conquista");}
}
