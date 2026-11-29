package com.dro.modules.achievement.infra;

import org.springframework.jdbc.core.JdbcTemplate;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

/** Métricas exclusivamente do álbum permanente; nunca consulta o estoque de equipamentos. */
public final class EquipmentCollectionAchievementMetrics {
    private EquipmentCollectionAchievementMetrics() {}

    public static Map<String,Long> read(JdbcTemplate jdbc, UUID playerId) {
        Map<String,Long> result = new HashMap<>();
        jdbc.query("""
            WITH records AS (
                SELECT * FROM player_equipment_collection WHERE player_id = ?
            ), models AS (
                SELECT set_code,slot,count(*) AS rarities FROM records GROUP BY set_code,slot
            ), frozen AS (
                SELECT s.set_code,s.slot,m.rarities FROM achievement_equipment_models s
                LEFT JOIN models m USING(set_code,slot)
            ), completed AS (
                SELECT set_code FROM frozen GROUP BY set_code
                HAVING count(*) = 3 AND count(rarities) = 3
            )
            SELECT
                (SELECT count(*) FROM models) AS EQUIP_COL_MODELS,
                (SELECT count(*) FROM frozen WHERE rarities IS NOT NULL) AS EQUIP_COL_CATALOG,
                (SELECT count(*) FROM completed) AS EQUIP_COL_SETS,
                (SELECT count(*) FROM frozen WHERE slot='WEAPON' AND rarities IS NOT NULL) AS EQUIP_COL_WEAPONS,
                (SELECT count(*) FROM frozen WHERE slot='ARMOR' AND rarities IS NOT NULL) AS EQUIP_COL_ARMORS,
                (SELECT count(*) FROM frozen WHERE slot='ACCESSORY' AND rarities IS NOT NULL) AS EQUIP_COL_ACCESSORIES,
                (SELECT count(*) FROM models WHERE rarities=4) AS EQUIP_COL_MASTERED,
                (SELECT count(*) FROM records WHERE rarity='LEGENDARY') AS EQUIP_COL_LEGENDARY,
                (SELECT coalesce(max(max_tier),0) FROM records) AS EQUIP_COL_TIER,
                (SELECT coalesce(max(max_refinement),0) FROM records) AS EQUIP_COL_REFINEMENT,
                (SELECT coalesce(max(max_ascension),0) FROM records) AS EQUIP_COL_ASCENSION
            """, rs -> {
                for (String metric : new String[]{"MODELS","CATALOG","SETS","WEAPONS","ARMORS","ACCESSORIES",
                        "MASTERED","LEGENDARY","TIER","REFINEMENT","ASCENSION"}) {
                    String key = "EQUIP_COL_" + metric;
                    result.put(key, rs.getLong(key));
                }
            }, playerId);
        return result;
    }
}
