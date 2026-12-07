package com.dro.modules.vippacks;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;
import java.sql.*;
import java.time.Instant;
import java.util.*;
import static com.dro.modules.vippacks.VipOrderDtos.*;

@Repository
public class VipOrderRepository {
 private final JdbcTemplate db;
 public VipOrderRepository(JdbcTemplate db){this.db=db;}
 private static Instant instant(ResultSet rs,String field)throws SQLException{var timestamp=rs.getTimestamp(field);return timestamp==null?null:timestamp.toInstant();}
 private static Order order(ResultSet rs)throws SQLException{return new Order(rs.getObject("id",UUID.class),rs.getString("pack_code"),rs.getString("chest_code"),rs.getString("chest_name"),rs.getInt("quantity"),rs.getInt("price_in_cents"),rs.getString("qr_image_url"),Status.valueOf(rs.getString("status")),instant(rs,"created_at"),instant(rs,"submitted_at"),instant(rs,"delivered_at"),rs.getString("cancellation_reason"));}
 private static final RowMapper<Stored> MAPPER=(rs,n)->new Stored(rs.getObject("player_id",UUID.class),rs.getObject("request_id",UUID.class),rs.getString("item_code"),order(rs));
 public Optional<Stored> previous(UUID player,UUID request){return db.query("SELECT * FROM vip_pack_orders WHERE player_id=? AND request_id=?",MAPPER,player,request).stream().findFirst();}
 public Optional<Stored> lock(UUID id,UUID owner){return db.query("SELECT * FROM vip_pack_orders WHERE id=? AND player_id=? FOR UPDATE",MAPPER,id,owner).stream().findFirst();}
 public Optional<Stored> lockAdmin(UUID id){return db.query("SELECT * FROM vip_pack_orders WHERE id=? FOR UPDATE",MAPPER,id).stream().findFirst();}
 public Optional<Offer> offer(String code){return db.query("""
   SELECT p.*,c.name AS chest_name,i.code AS item_code FROM vip_chest_packs p
   JOIN chest_definitions c ON c.code=p.chest_code JOIN loot_tables l ON l.id=c.loot_table_id
   JOIN item_definitions i ON i.id=c.item_definition_id
   WHERE p.code=? AND p.active AND c.active AND l.active AND i.category='CHEST'
   FOR UPDATE OF p
   """,(rs,n)->new Offer(rs.getString("code"),rs.getString("chest_code"),rs.getString("chest_name"),rs.getString("item_code"),rs.getInt("quantity"),(Integer)rs.getObject("price_in_cents"),(Integer)rs.getObject("purchase_limit"),rs.getBoolean("orders_enabled"),rs.getString("qr_image_url"),rs.getInt("version")),code).stream().findFirst();}
 public int reserved(UUID player,String code){return db.queryForObject("SELECT COUNT(*) FROM vip_pack_orders WHERE player_id=? AND pack_code=? AND status<>'CANCELLED'",Integer.class,player,code);}
 public int open(UUID player){return db.queryForObject("SELECT COUNT(*) FROM vip_pack_orders WHERE player_id=? AND status IN ('WAITING_PAYMENT','UNDER_REVIEW')",Integer.class,player);}
 public boolean openPack(UUID player,String code){return db.queryForObject("SELECT COUNT(*) FROM vip_pack_orders WHERE player_id=? AND pack_code=? AND status IN ('WAITING_PAYMENT','UNDER_REVIEW')",Integer.class,player,code)>0;}
 public Stored insert(UUID player,UUID request,Offer offer){
  UUID id=UUID.randomUUID();
  db.update("""
   INSERT INTO vip_pack_orders(id,player_id,request_id,pack_code,chest_code,item_code,chest_name,quantity,price_in_cents,qr_image_url)
   VALUES(?,?,?,?,?,?,?,?,?,?)
   """,id,player,request,offer.code(),offer.chestCode(),offer.itemCode(),offer.chestName(),offer.quantity(),offer.priceInCents(),offer.qrImageUrl());
  return lock(id,player).orElseThrow();
 }
 public void submit(UUID id){db.update("UPDATE vip_pack_orders SET status='UNDER_REVIEW',submitted_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=? AND status='WAITING_PAYMENT'",id);}
 public void delivered(UUID id,UUID admin,String paymentReference){db.update("UPDATE vip_pack_orders SET status='DELIVERED',delivered_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP,reviewed_by=?,payment_reference=? WHERE id=? AND status='UNDER_REVIEW'",admin,paymentReference,id);}
 public void cancel(UUID id,String reason,UUID admin){db.update("UPDATE vip_pack_orders SET status='CANCELLED',cancellation_reason=?,updated_at=CURRENT_TIMESTAMP,reviewed_by=? WHERE id=? AND status IN ('WAITING_PAYMENT','UNDER_REVIEW')",reason,admin,id);}
 public List<Order> list(UUID player,int offset){return db.query("SELECT * FROM vip_pack_orders WHERE player_id=? ORDER BY created_at DESC,id DESC LIMIT 21 OFFSET ?",(rs,n)->order(rs),player,offset);}
 public List<AdminOrder> adminList(Status status,int offset){return db.query("SELECT o.*,p.username FROM vip_pack_orders o JOIN players p ON p.id=o.player_id WHERE (CAST(? AS VARCHAR) IS NULL OR o.status=?) ORDER BY o.created_at DESC,o.id DESC LIMIT 21 OFFSET ?",(rs,n)->new AdminOrder(rs.getObject("player_id",UUID.class),rs.getString("username"),order(rs),rs.getString("payment_reference"),rs.getObject("reviewed_by",UUID.class),instant(rs,"updated_at")),status==null?null:status.name(),status==null?null:status.name(),offset);}
}
