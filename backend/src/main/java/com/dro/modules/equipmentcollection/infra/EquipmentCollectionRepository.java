package com.dro.modules.equipmentcollection.infra;

import com.dro.modules.equipmentcollection.api.EquipmentCollectionResponse.Model;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;

@Repository
public class EquipmentCollectionRepository {
    private final JdbcTemplate jdbc;
    public EquipmentCollectionRepository(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    public List<Model> list(UUID playerId) {
        return jdbc.query("""
            WITH catalog AS (
                SELECT set_code, slot,
                       regexp_replace((array_agg(name ORDER BY tier,id))[1], ' T[0-9]+$', '') AS name
                FROM equipment_templates
                WHERE active = TRUE AND set_code IS NOT NULL AND btrim(set_code) <> ''
                  AND slot IN ('WEAPON','ARMOR','ACCESSORY')
                GROUP BY set_code,slot
            ), owned AS (
                SELECT set_code,slot,string_agg(rarity,',' ORDER BY rarity) AS rarities,
                       max(max_tier) AS max_tier,max(max_refinement) AS max_refinement,
                       max(max_ascension) AS max_ascension,min(first_seen_at) AS first_seen_at
                FROM player_equipment_collection WHERE player_id = ?
                GROUP BY set_code,slot
            ), models AS (
                SELECT set_code,slot FROM catalog UNION SELECT set_code,slot FROM owned
            )
            SELECT m.set_code,m.slot,COALESCE(c.name,m.set_code || ' · ' || m.slot) AS name,
                   o.rarities,o.max_tier,o.max_refinement,o.max_ascension,o.first_seen_at
            FROM models m LEFT JOIN catalog c USING(set_code,slot) LEFT JOIN owned o USING(set_code,slot)
            ORDER BY m.set_code,CASE m.slot WHEN 'WEAPON' THEN 1 WHEN 'ARMOR' THEN 2 ELSE 3 END
            """, (rs, row) -> {
                String rarities = rs.getString("rarities");
                var first = rs.getTimestamp("first_seen_at");
                return new Model(rs.getString("set_code"),rs.getString("slot"),rs.getString("name"),
                        first != null,rarities == null ? List.of() : Arrays.asList(rarities.split(",")),
                        rs.getInt("max_tier"),rs.getInt("max_refinement"),rs.getInt("max_ascension"),
                        first == null ? null : first.toInstant());
            }, playerId);
    }
}
