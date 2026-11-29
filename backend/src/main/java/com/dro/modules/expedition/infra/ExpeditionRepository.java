package com.dro.modules.expedition.infra;

import com.dro.modules.expedition.api.ExpeditionDtos.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.sql.*;
import java.time.*;
import java.util.*;

@Repository
public class ExpeditionRepository {
    private final JdbcTemplate jdbc; private final ObjectMapper mapper;
    public ExpeditionRepository(JdbcTemplate jdbc,ObjectMapper mapper){this.jdbc=jdbc;this.mapper=mapper;}
    public record State(UUID id,String code,UUID leaderId,String difficulty,boolean publicRoom,String status,long version,Instant expiresAt,Result result) {}
    private State state(ResultSet rs,int row)throws SQLException {
        Result result=null;String json=rs.getString("result");
        if(json!=null)try{result=mapper.readValue(json,Result.class);}catch(Exception e){throw new IllegalStateException("Resultado inválido",e);}
        return new State(rs.getObject("id",UUID.class),rs.getString("code"),rs.getObject("leader_id",UUID.class),rs.getString("difficulty"),rs.getBoolean("public_room"),rs.getString("status"),rs.getLong("version"),rs.getTimestamp("expires_at").toInstant(),result);
    }
    public Optional<State> room(String code,boolean lock){return jdbc.query("SELECT * FROM cooperative_rooms WHERE code=?"+(lock?" FOR UPDATE":""),this::state,code).stream().findFirst();}
    public List<Member> members(UUID room){return jdbc.query("""
        SELECT m.*,p.username,d.name,d.stage,d.level,d.hp AS base_hp,d.attack AS base_attack,d.defense AS base_defense FROM cooperative_members m JOIN players p ON p.id=m.player_id
        LEFT JOIN digimons d ON d.id=m.digimon_id WHERE m.room_id=? ORDER BY m.joined_at,m.player_id
        """,(rs,n)->new Member(rs.getObject("player_id",UUID.class),rs.getString("username"),rs.getObject("digimon_id",UUID.class),rs.getString("name"),rs.getBoolean("ready"),rs.getString("stage"),rs.getInt("level"),rs.getLong("base_hp"),rs.getLong("base_attack"),rs.getLong("base_defense")),room);}
    public Optional<String> current(UUID player){return jdbc.query("""
        SELECT r.code FROM cooperative_members m JOIN cooperative_rooms r ON r.id=m.room_id
        WHERE m.player_id=? AND m.active AND r.status='OPEN' AND r.expires_at>CURRENT_TIMESTAMP
        """,(rs,n)->rs.getString(1),player).stream().findFirst();}
    public void releaseExpired(UUID player){jdbc.update("""
        UPDATE cooperative_members SET active=FALSE WHERE player_id=? AND active AND room_id IN
        (SELECT id FROM cooperative_rooms WHERE status<>'OPEN' OR expires_at<=CURRENT_TIMESTAMP)
        """,player);}
    public void create(UUID id,String code,UUID leader,String difficulty,boolean publicRoom,Instant expiry){jdbc.update("INSERT INTO cooperative_rooms(id,code,leader_id,difficulty,public_room,expires_at) VALUES(?,?,?,?,?,?)",id,code,leader,difficulty,publicRoom,Timestamp.from(expiry));}
    public void join(UUID room,UUID player,UUID digimon){jdbc.update("INSERT INTO cooperative_members(room_id,player_id,digimon_id) VALUES(?,?,?)",room,player,digimon);reset(room);}
    public void reset(UUID room){jdbc.update("UPDATE cooperative_members SET ready=FALSE WHERE room_id=?",room);bump(room);}
    public void bump(UUID room){jdbc.update("UPDATE cooperative_rooms SET version=version+1 WHERE id=?",room);}
    public void ready(UUID room,UUID player,UUID digimon,boolean ready){jdbc.update("UPDATE cooperative_members SET digimon_id=?,ready=? WHERE room_id=? AND player_id=?",digimon,ready,room,player);bump(room);}
    public void leave(UUID room,UUID player){jdbc.update("DELETE FROM cooperative_members WHERE room_id=? AND player_id=?",room,player);reset(room);}
    public void cancel(UUID room){jdbc.update("UPDATE cooperative_rooms SET status='CANCELLED',version=version+1 WHERE id=?",room);jdbc.update("UPDATE cooperative_members SET active=FALSE WHERE room_id=?",room);}
    public void finish(UUID room,Result result){
        try{jdbc.update("UPDATE cooperative_rooms SET status='FINISHED',version=version+1,result=CAST(? AS JSONB) WHERE id=?",mapper.writeValueAsString(result),room);}
        catch(com.fasterxml.jackson.core.JsonProcessingException e){throw new IllegalStateException(e);}
        jdbc.update("UPDATE cooperative_members SET active=FALSE WHERE room_id=?",room);
    }
    public boolean allActive(UUID room,int count){Integer n=jdbc.queryForObject("SELECT count(*) FROM cooperative_members WHERE room_id=? AND active",Integer.class,room);return n!=null&&n==count;}
    public int attempts(UUID player,LocalDate day){Integer n=jdbc.queryForObject("SELECT coalesce(sum(attempts),0) FROM cooperative_daily_attempts WHERE player_id=? AND run_day=?",Integer.class,player,day);return n==null?0:n;}
    public void countAttempt(UUID player,LocalDate day){jdbc.update("""
        INSERT INTO cooperative_daily_attempts(player_id,run_day,attempts) VALUES(?,?,1)
        ON CONFLICT(player_id,run_day) DO UPDATE SET attempts=cooperative_daily_attempts.attempts+1
        """,player,day);}
    public Set<UUID> busy(UUID player){return new HashSet<>(jdbc.query("""
        SELECT digimon_id AS id FROM mission_instances WHERE player_id=? AND status IN ('RUNNING','COMPLETED')
        UNION SELECT digimon_2_id FROM mission_instances WHERE player_id=? AND status IN ('RUNNING','COMPLETED') AND digimon_2_id IS NOT NULL
        UNION SELECT digimon_3_id FROM mission_instances WHERE player_id=? AND status IN ('RUNNING','COMPLETED') AND digimon_3_id IS NOT NULL
        """,(rs,n)->rs.getObject("id",UUID.class),player,player,player));}
    public List<Brief> publicRooms(){return jdbc.query("""
        SELECT r.code,r.difficulty,p.username,r.expires_at,count(m.player_id) AS members
        FROM cooperative_rooms r JOIN players p ON p.id=r.leader_id JOIN cooperative_members m ON m.room_id=r.id
        WHERE r.public_room AND r.status='OPEN' AND r.expires_at>CURRENT_TIMESTAMP
        GROUP BY r.id,p.username HAVING count(m.player_id)<3 ORDER BY r.created_at DESC LIMIT 20
        """,(rs,n)->brief(rs));}
    public List<Brief> recent(UUID player){return jdbc.query("""
        SELECT r.code,r.difficulty,p.username,r.expires_at,
          (SELECT count(*) FROM cooperative_members all_m WHERE all_m.room_id=r.id) AS members
        FROM cooperative_rooms r JOIN players p ON p.id=r.leader_id JOIN cooperative_members m ON m.room_id=r.id
        WHERE m.player_id=? AND r.status='FINISHED' ORDER BY r.created_at DESC LIMIT 10
        """,(rs,n)->brief(rs),player);}
    private Brief brief(ResultSet rs)throws SQLException{return new Brief(rs.getString("code"),rs.getString("difficulty"),rs.getString("username"),rs.getInt("members"),rs.getTimestamp("expires_at").toInstant());}
}
