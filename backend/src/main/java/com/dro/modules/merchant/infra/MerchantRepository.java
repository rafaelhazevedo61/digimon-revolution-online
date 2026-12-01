package com.dro.modules.merchant.infra;

import com.dro.modules.merchant.api.MerchantDtos.*;
import com.dro.modules.merchant.application.MerchantRotation;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.sql.*;
import java.util.*;

@Repository
public class MerchantRepository {
    public record Stock(int id,String code,String name,String description,String rarity,String group,
                        int price,int limit,int stage) {}
    private final JdbcTemplate jdbc;
    public MerchantRepository(JdbcTemplate jdbc){this.jdbc=jdbc;}
    /** A linha da rotação serializa a primeira geração entre instâncias. */
    public List<Stock> stock(MerchantRotation rotation){
        List<Stock> ready=offers(rotation.id());
        if(!ready.isEmpty())return ready;
        jdbc.update("INSERT INTO merchant_rotations(id,starts_at,ends_at) VALUES(?,?,?) ON CONFLICT DO NOTHING",
                rotation.id(),Timestamp.from(rotation.startsAt()),Timestamp.from(rotation.endsAt()));
        jdbc.queryForObject("SELECT id FROM merchant_rotations WHERE id=? FOR UPDATE",String.class,rotation.id());
        List<Stock> existing=offers(rotation.id());
        if(!existing.isEmpty())return existing;
        List<Stock> catalog=jdbc.query("""
            SELECT c.id,c.item_code,i.name,i.description,i.rarity,c.offer_group,c.price_bits,c.purchase_limit,c.required_stage
            FROM merchant_catalog c JOIN item_definitions i ON i.code=c.item_code WHERE c.active ORDER BY c.id
            """,(rs,n)->stock(rs));
        List<Stock> selected=com.dro.modules.merchant.application.MerchantSelection.select(catalog,rotation.id());
        for(Stock s:selected)jdbc.update("""
            INSERT INTO merchant_offers(rotation_id,id,item_code,name,description,rarity,offer_group,price_bits,purchase_limit,required_stage)
            VALUES(?,?,?,?,?,?,?,?,?,?)
            """,rotation.id(),s.id(),s.code(),s.name(),s.description(),s.rarity(),s.group(),s.price(),s.limit(),s.stage());
        return selected.stream().sorted(Comparator.comparingInt(Stock::id)).toList();
    }
    private List<Stock> offers(String rotation){return jdbc.query("SELECT id,item_code,name,description,rarity,offer_group,price_bits,purchase_limit,required_stage FROM merchant_offers WHERE rotation_id=? ORDER BY id",(rs,n)->stock(rs),rotation);}
    private Stock stock(ResultSet r)throws SQLException{return new Stock(r.getInt("id"),r.getString("item_code"),r.getString("name"),r.getString("description"),r.getString("rarity"),r.getString("offer_group"),r.getInt("price_bits"),r.getInt("purchase_limit"),r.getInt("required_stage"));}
    public int stage(UUID player){Integer stage=jdbc.queryForObject("""
        SELECT coalesce(max(CASE stage WHEN 'BABY' THEN 0 WHEN 'BABY_II' THEN 1 WHEN 'ROOKIE' THEN 2
            WHEN 'CHAMPION' THEN 3 WHEN 'ULTIMATE' THEN 4 WHEN 'MEGA' THEN 5 END),-1)
        FROM digimons WHERE player_id=? AND status IN ('ACTIVE','STORED','HATCHED')
        """,Integer.class,player);return stage==null?-1:stage;}
    public Map<Integer,Integer> used(UUID player,String rotation){
        Map<Integer,Integer> result=new HashMap<>();jdbc.query("SELECT offer_id,sum(quantity) AS used FROM merchant_purchases WHERE player_id=? AND rotation_id=? GROUP BY offer_id",rs->{result.put(rs.getInt("offer_id"),rs.getInt("used"));},player,rotation);return result;
    }
    public Optional<Receipt> receipt(UUID player,UUID request){return jdbc.query("SELECT * FROM merchant_purchases WHERE player_id=? AND request_id=?",(rs,n)->new Receipt(request,rs.getString("rotation_id"),rs.getInt("offer_id"),rs.getString("item_name"),rs.getInt("quantity"),rs.getInt("total_bits"),rs.getInt("bits_after"),rs.getTimestamp("purchased_at").toInstant()),player,request).stream().findFirst();}
    public void save(UUID player,Receipt r){jdbc.update("""
        INSERT INTO merchant_purchases(player_id,request_id,rotation_id,offer_id,item_name,quantity,total_bits,bits_after,purchased_at)
        VALUES(?,?,?,?,?,?,?,?,?)
        """,player,r.requestId(),r.rotationId(),r.offerId(),r.itemName(),r.quantity(),r.totalBits(),r.bitsAfter(),Timestamp.from(r.purchasedAt()));}
    /** Catálogo ativo para próximos sorteios, separado do snapshot comprável da janela. */
    public List<PoolItem> pool(int stage){return jdbc.query("""
        SELECT c.item_code,i.name,i.description,i.rarity,c.offer_group,c.required_stage
        FROM merchant_catalog c JOIN item_definitions i ON i.code=c.item_code
        WHERE c.active ORDER BY c.offer_group,i.name,c.item_code
        """,(rs,n)->new PoolItem(rs.getString("item_code"),rs.getString("name"),rs.getString("description"),
                rs.getString("rarity"),rs.getString("offer_group"),
                com.dro.modules.digimon.domain.enums.Stage.values()[rs.getInt("required_stage")].name(),
                stage>=rs.getInt("required_stage")));}
}
