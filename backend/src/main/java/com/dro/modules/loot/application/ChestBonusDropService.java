package com.dro.modules.loot.application;

import com.dro.modules.inventory.domain.ItemType;
import com.dro.modules.loot.domain.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.function.IntUnaryOperator;


/** Independent additional drops, once per opened chest. 100 basis points = exactly 1%. */
@Service
public class ChestBonusDropService {
    public record Bonus(String itemCode,String itemName,String itemType,String rarity,int chanceBasisPoints,int quantity) {}
    private final JdbcTemplate db;
    private final IntUnaryOperator random;
    @Autowired public ChestBonusDropService(JdbcTemplate db){this(db,new java.security.SecureRandom()::nextInt);}
    ChestBonusDropService(JdbcTemplate db,IntUnaryOperator random){this.db=db;this.random=random;}
    public List<Bonus> entries(String chest){return db.query("SELECT b.*,i.name FROM chest_bonus_drops b JOIN item_definitions i ON i.code=b.item_code WHERE b.chest_code=? AND b.active AND b.chance_basis_points>0 ORDER BY b.item_code",(rs,n)->new Bonus(rs.getString("item_code"),rs.getString("name"),rs.getString("item_type"),rs.getString("rarity"),rs.getInt("chance_basis_points"),rs.getInt("quantity")),chest);}
    public List<ChestLootRoller.ChestLootItem> roll(List<Bonus> entries){
        List<ChestLootRoller.ChestLootItem> items=new ArrayList<>();
        for(Bonus entry:entries)if(random.applyAsInt(10000)<entry.chanceBasisPoints()){
            ItemType type=ItemType.valueOf(entry.itemType());
            items.add(new ChestLootRoller.ChestLootItem(LootRarity.valueOf(entry.rarity()),type,entry.itemCode().equals(type.name())?null:entry.itemCode(),null,null,entry.quantity()));
        }
        return items;
    }
}
