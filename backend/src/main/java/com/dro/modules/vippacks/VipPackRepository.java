package com.dro.modules.vippacks;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.util.*;
import static com.dro.modules.vippacks.VipPackDtos.*;

@Repository
public class VipPackRepository {
 private final JdbcTemplate db;
 public VipPackRepository(JdbcTemplate db) {this.db=db;}
 public List<Pack> list(boolean publicOnly) {
  return db.query("""
   SELECT p.*,c.name AS chest_name,c.description AS chest_description FROM vip_chest_packs p
   JOIN chest_definitions c ON c.code=p.chest_code
   LEFT JOIN loot_tables l ON l.id=c.loot_table_id
   WHERE (?=false OR (p.active AND c.active AND l.active))
   ORDER BY p.sort_order,p.code
   """,(rs,n)->new Pack(rs.getString("code"),rs.getString("chest_code"),rs.getString("chest_name"),rs.getString("chest_description"),rs.getInt("quantity"),(Integer)rs.getObject("price_in_cents"),(Integer)rs.getObject("purchase_limit"),rs.getBoolean("active"),rs.getInt("sort_order"),rs.getInt("version"),rs.getBoolean("orders_enabled"),rs.getString("qr_image_url")),publicOnly);
 }
 public List<Chest> chests() {
  return db.query("SELECT c.code,c.name FROM chest_definitions c JOIN loot_tables l ON l.id=c.loot_table_id WHERE c.active AND l.active ORDER BY c.name,c.code",(rs,n)->new Chest(rs.getString("code"),rs.getString("name")));
 }
 public void create(Save r) {
  db.update("INSERT INTO vip_chest_packs(code,chest_code,quantity,price_in_cents,purchase_limit,active,sort_order,orders_enabled,qr_image_url) VALUES(?,?,?,?,?,?,?,?,?)",r.code(),r.chestCode(),r.quantity(),r.priceInCents(),r.purchaseLimit(),r.active(),r.sortOrder(),Boolean.TRUE.equals(r.ordersEnabled()),r.qrImageUrl());
 }
 public boolean update(Save r) {
  return db.update("UPDATE vip_chest_packs SET chest_code=?,quantity=?,price_in_cents=?,purchase_limit=?,active=?,sort_order=?,orders_enabled=?,qr_image_url=?,version=version+1,updated_at=CURRENT_TIMESTAMP WHERE code=? AND version=?",r.chestCode(),r.quantity(),r.priceInCents(),r.purchaseLimit(),r.active(),r.sortOrder(),Boolean.TRUE.equals(r.ordersEnabled()),r.qrImageUrl(),r.code(),r.version())==1;
 }
}
