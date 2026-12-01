package com.dro.modules.merchant.infra;

import com.dro.modules.merchant.api.AdminMerchantDtos.*;
import com.dro.modules.digimon.domain.enums.Stage;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.util.*;

@Repository
public class AdminMerchantRepository {
    private final JdbcTemplate jdbc;
    public AdminMerchantRepository(JdbcTemplate jdbc){this.jdbc=jdbc;}
    /** Deve ser chamado dentro da transação de escrita; serializa todos os editores do catálogo. */
    public void lockCatalog(){jdbc.execute("SELECT pg_advisory_xact_lock(741860266)");}
    public List<Entry> list(){return jdbc.query("""
        SELECT c.id,c.item_code,i.name,i.rarity,c.offer_group,c.price_bits,c.purchase_limit,c.required_stage,c.active
        FROM merchant_catalog c JOIN item_definitions i ON i.code=c.item_code ORDER BY c.id
        """,(rs,n)->new Entry(rs.getInt("id"),rs.getString("item_code"),rs.getString("name"),rs.getString("rarity"),
                Group.valueOf(rs.getString("offer_group")),rs.getInt("price_bits"),rs.getInt("purchase_limit"),
                Stage.values()[rs.getInt("required_stage")],rs.getBoolean("active")));}
    public List<Item> items(String query){
        String pattern="%"+query.toLowerCase(Locale.ROOT).replace("!","!!").replace("%","!%").replace("_","!_")+"%";
        return jdbc.query("""
            SELECT code,name,category,rarity FROM item_definitions
            WHERE lower(code) LIKE ? ESCAPE '!' OR lower(name) LIKE ? ESCAPE '!'
            ORDER BY name,code LIMIT 40
            """,(rs,n)->new Item(rs.getString("code"),rs.getString("name"),rs.getString("category"),rs.getString("rarity")),pattern,pattern);
    }
    public int create(Save r){
        Integer id=jdbc.queryForObject("""
            INSERT INTO merchant_catalog(item_code,offer_group,price_bits,purchase_limit,required_stage,active)
            VALUES(?,?,?,?,?,?) RETURNING id
            """,Integer.class,r.itemCode(),r.group().name(),r.priceBits(),r.purchaseLimit(),r.requiredStage().ordinal(),r.active());
        return Objects.requireNonNull(id);
    }
    public void update(int id,Save r){jdbc.update("""
        UPDATE merchant_catalog SET item_code=?,offer_group=?,price_bits=?,purchase_limit=?,required_stage=?,active=? WHERE id=?
        """,r.itemCode(),r.group().name(),r.priceBits(),r.purchaseLimit(),r.requiredStage().ordinal(),r.active(),id);}
}
