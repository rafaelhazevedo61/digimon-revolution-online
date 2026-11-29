-- Catálogo congelado: novos templates não mudam as metas de completar tudo.
CREATE TABLE achievement_equipment_models (
    set_code VARCHAR(30) NOT NULL,
    slot VARCHAR(20) NOT NULL CHECK(slot IN ('WEAPON','ARMOR','ACCESSORY')),
    PRIMARY KEY(set_code,slot)
);
INSERT INTO achievement_equipment_models(set_code,slot)
SELECT DISTINCT set_code,slot FROM equipment_templates
WHERE active=TRUE AND set_code IS NOT NULL AND btrim(set_code) <> ''
  AND slot IN ('WEAPON','ARMOR','ACCESSORY');

DO $$ BEGIN
    IF (SELECT count(*) FROM achievement_equipment_models) = 0
       OR EXISTS (SELECT set_code FROM achievement_equipment_models GROUP BY set_code HAVING count(*) <> 3) THEN
        RAISE EXCEPTION 'O catálogo de conquistas exige sets completos de três slots';
    END IF;
END $$;

ALTER TABLE achievement_definitions DROP CONSTRAINT achievement_definitions_metric_check;
ALTER TABLE achievement_definitions ADD CONSTRAINT achievement_definitions_metric_check
CHECK (metric IN ('AREA_FACTORIAL_TOWN','AREA_FREEZELAND','AREA_GEAR_SAVANNA','AREA_INFINITY_MOUNTAIN','AREA_NATIVE_FOREST','AREA_SERVER_DESERT','ARENA_WINS','ASCENSION','ASCENSIONS_DONE','BIRTH_ALL_PERFECT_IV','BIRTH_ELITE','BIRTH_EPIC','BIRTH_LEGENDARY','BIRTH_PERFECT_IV','BIRTH_RARE','BIRTH_TRAIT','BOSS_WINS','COMPLETE_LINES','DISTINCT_BOSSES','EQUIPPED','FULL_EQUIPPED','HATCHES','MASTERED_SPECIES','MISSIONS','RAID_ATTACKS','RAID_DEFEATS','REBIRTHS','REFINEMENT','REFINEMENT_SUCCESSES','SETS_ACTIVATED','SPECIES','SPECIES_BABY','SPECIES_CHAMPION','SPECIES_MEGA','SPECIES_ROOKIE','SPECIES_ULTIMATE','STAGE','TEAM_MISSIONS','WORLD_ATTACKS','WORLD_DEFEATS','GUIDE_READ_TOPICS','EQUIP_COL_ACCESSORIES','EQUIP_COL_ARMORS','EQUIP_COL_ASCENSION','EQUIP_COL_CATALOG','EQUIP_COL_LEGENDARY','EQUIP_COL_MASTERED','EQUIP_COL_MODELS','EQUIP_COL_REFINEMENT','EQUIP_COL_SETS','EQUIP_COL_TIER','EQUIP_COL_WEAPONS'));

-- Apenas enfileira; o processamento permanece no scheduler existente.
CREATE TRIGGER achievement_queue_equipment_album
AFTER INSERT OR UPDATE OF max_tier,max_refinement,max_ascension ON player_equipment_collection
FOR EACH ROW EXECUTE FUNCTION achievement_queue_owner();

INSERT INTO achievement_definitions
(code,category,name,description,metric,target,reward_bits,reward_item_code,reward_quantity,sort_order,trainer_points)
SELECT data.code,'COLECAO_EQUIPAMENTOS',data.name,data.description,data.metric,
       CASE data.target WHEN 'MODELS' THEN (SELECT count(*) FROM achievement_equipment_models)
            WHEN 'SETS' THEN (SELECT count(DISTINCT set_code) FROM achievement_equipment_models)
            WHEN 'WEAPONS' THEN (SELECT count(*) FROM achievement_equipment_models WHERE slot='WEAPON')
            WHEN 'ARMORS' THEN (SELECT count(*) FROM achievement_equipment_models WHERE slot='ARMOR')
            WHEN 'ACCESSORIES' THEN (SELECT count(*) FROM achievement_equipment_models WHERE slot='ACCESSORY')
            ELSE data.target::bigint END,
       data.bits,data.item,data.quantity,data.sort_order,data.points
FROM (VALUES
    ('EQ_ALBUM_MODELS_1','Arsenal descoberto — 1','Registre 1 modelos na coleção de equipamentos.','EQUIP_COL_MODELS','1',250,'ENERGY_CELL',2,1100,25),
    ('EQ_ALBUM_MODELS_5','Arsenal descoberto — 5','Registre 5 modelos na coleção de equipamentos.','EQUIP_COL_MODELS','5',750,'XP_DISC_3',2,1101,25),
    ('EQ_ALBUM_MODELS_10','Arsenal descoberto — 10','Registre 10 modelos na coleção de equipamentos.','EQUIP_COL_MODELS','10',1500,'VIP_ENERGY_CHARGE',1,1102,25),
    ('EQ_ALBUM_MODELS_20','Arsenal descoberto — 20','Registre 20 modelos na coleção de equipamentos.','EQUIP_COL_MODELS','20',3000,'RARITY_PRESERVATION',1,1103,50),
    ('EQ_ALBUM_ALL_MODELS','Arquivo completo','Descubra todos os modelos do catálogo congelado na V262.','EQUIP_COL_CATALOG','MODELS',5000,'VIP_DAY_PASS',1,1104,50),
    ('EQ_ALBUM_SETS_1','Conjuntos reunidos — 1','Descubra os três slots de 1 sets do catálogo da V262.','EQUIP_COL_SETS','1',750,'VIP_ENERGY_CHARGE',1,1105,25),
    ('EQ_ALBUM_SETS_3','Conjuntos reunidos — 3','Descubra os três slots de 3 sets do catálogo da V262.','EQUIP_COL_SETS','3',2000,'RARITY_PRESERVATION',1,1106,25),
    ('EQ_ALBUM_SETS_5','Conjuntos reunidos — 5','Descubra os três slots de 5 sets do catálogo da V262.','EQUIP_COL_SETS','5',3500,'ASCENSION_CORE',1,1107,50),
    ('EQ_ALBUM_ALL_SETS','Todos os conjuntos','Complete todos os sets do catálogo congelado na V262.','EQUIP_COL_SETS','SETS',6000,'VIP_DAY_PASS',1,1108,100),
    ('EQ_ALBUM_ALL_WEAPONS','Especialista em armas','Descubra todos os modelos de armas do catálogo da V262.','EQUIP_COL_WEAPONS','WEAPONS',2500,'RARITY_REROLL',1,1109,50),
    ('EQ_ALBUM_ALL_ARMORS','Especialista em armaduras','Descubra todos os modelos de armaduras do catálogo da V262.','EQUIP_COL_ARMORS','ARMORS',2500,'RARITY_REROLL',1,1110,50),
    ('EQ_ALBUM_ALL_ACCESSORIES','Especialista em acessórios','Descubra todos os modelos de acessórios do catálogo da V262.','EQUIP_COL_ACCESSORIES','ACCESSORIES',2500,'RARITY_REROLL',1,1111,50),
    ('EQ_ALBUM_MASTERED_1','Todas as cores — 1','Registre 1 modelos nas quatro raridades.','EQUIP_COL_MASTERED','1',1500,'RARITY_PRESERVATION',1,1112,25),
    ('EQ_ALBUM_MASTERED_3','Todas as cores — 3','Registre 3 modelos nas quatro raridades.','EQUIP_COL_MASTERED','3',3000,'RARITY_REROLL',1,1113,50),
    ('EQ_ALBUM_MASTERED_5','Todas as cores — 5','Registre 5 modelos nas quatro raridades.','EQUIP_COL_MASTERED','5',5000,'VIP_DAY_PASS',1,1114,50),
    ('EQ_ALBUM_LEGENDARY_1','Arsenal lendário — 1','Registre 1 modelos Lendários no álbum.','EQUIP_COL_LEGENDARY','1',1000,'VIP_ENERGY_CHARGE',1,1115,25),
    ('EQ_ALBUM_LEGENDARY_5','Arsenal lendário — 5','Registre 5 modelos Lendários no álbum.','EQUIP_COL_LEGENDARY','5',3000,'RARITY_PRESERVATION',1,1116,50),
    ('EQ_ALBUM_LEGENDARY_10','Arsenal lendário — 10','Registre 10 modelos Lendários no álbum.','EQUIP_COL_LEGENDARY','10',6000,'VIP_DAY_PASS',1,1117,100),
    ('EQ_ALBUM_TIER_3','Evolução do arsenal — T3','Registre no álbum uma peça T3 ou superior.','EQUIP_COL_TIER','3',750,'XP_DISC_3',1,1118,25),
    ('EQ_ALBUM_TIER_5','Evolução do arsenal — T5','Registre no álbum uma peça T5 ou superior.','EQUIP_COL_TIER','5',2000,'VIP_ENERGY_CHARGE',1,1119,25),
    ('EQ_ALBUM_TIER_7','Evolução do arsenal — T7','Registre no álbum uma peça T7 ou superior.','EQUIP_COL_TIER','7',3500,'ASCENSION_CORE',1,1120,50),
    ('EQ_ALBUM_TIER_10','Evolução do arsenal — T10','Registre no álbum uma peça T10 ou superior.','EQUIP_COL_TIER','10',7500,'VIP_DAY_PASS',1,1121,100),
    ('EQ_ALBUM_REFINE_10','Brilho máximo','Registre refinamento +10 em uma peça elegível do álbum.','EQUIP_COL_REFINEMENT','10',3000,'RARITY_PRESERVATION',1,1122,50),
    ('EQ_ALBUM_ASCEND_3','Obra-prima do arsenal','Registre ascensão 3 em uma peça elegível do álbum.','EQUIP_COL_ASCENSION','3',5000,'ASCENSION_CORE',2,1123,50)
) AS data(code,name,description,metric,target,bits,item,quantity,sort_order,points);
-- O trigger de alteração do catálogo já enfileira as contas, inclusive álbuns iniciados na V261.
