CREATE TABLE cooperative_rooms (
 id UUID PRIMARY KEY,
 code VARCHAR(12) NOT NULL UNIQUE,
 leader_id UUID NOT NULL REFERENCES players(id),
 difficulty VARCHAR(20) NOT NULL CHECK(difficulty IN ('NORMAL','ADVANCED')),
 public_room BOOLEAN NOT NULL,
 status VARCHAR(12) NOT NULL DEFAULT 'OPEN' CHECK(status IN ('OPEN','FINISHED','CANCELLED')),
 version BIGINT NOT NULL DEFAULT 0,
 created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
 expires_at TIMESTAMPTZ NOT NULL,
 result JSONB
);
CREATE INDEX cooperative_public_open ON cooperative_rooms(created_at DESC) WHERE status='OPEN' AND public_room;
CREATE TABLE cooperative_members (
 room_id UUID NOT NULL REFERENCES cooperative_rooms(id) ON DELETE CASCADE,
 player_id UUID NOT NULL REFERENCES players(id),
 digimon_id UUID NOT NULL,
 ready BOOLEAN NOT NULL DEFAULT FALSE,
 active BOOLEAN NOT NULL DEFAULT TRUE,
 joined_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(room_id,player_id),
 UNIQUE(room_id,digimon_id)
);
CREATE UNIQUE INDEX cooperative_one_active_room ON cooperative_members(player_id) WHERE active;
CREATE INDEX cooperative_member_history ON cooperative_members(player_id,room_id);
CREATE TABLE cooperative_daily_attempts (
 player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
 run_day DATE NOT NULL,
 attempts INTEGER NOT NULL DEFAULT 0 CHECK(attempts BETWEEN 0 AND 3),
 PRIMARY KEY(player_id,run_day)
);

INSERT INTO loot_tables(code,name,description,active,min_items,max_items)
VALUES('LOOT_TABLE_COOPERATIVE_EXPEDITION','Expedição Cooperativa','Suprimentos das Ruínas da Savana.',TRUE,1,1);
INSERT INTO loot_table_rarity_weights(loot_table_id,rarity,weight)
SELECT t.id,v.rarity,v.weight FROM loot_tables t CROSS JOIN
(VALUES('COMMON',50),('RARE',35),('EPIC',14),('LEGENDARY',1))v(rarity,weight)
WHERE t.code='LOOT_TABLE_COOPERATIVE_EXPEDITION';
INSERT INTO loot_table_entries(loot_table_id,rarity,item_type,weight,min_quantity,max_quantity,active)
SELECT t.id,v.rarity,v.item,1,v.minimum,v.maximum,TRUE FROM loot_tables t CROSS JOIN
(VALUES('COMMON','ENERGY_CELL',2,4),('RARE','XP_DISC_3',1,2),('EPIC','RARITY_PRESERVATION',1,1),('LEGENDARY','ASCENSION_CORE',1,1))v(rarity,item,minimum,maximum)
WHERE t.code='LOOT_TABLE_COOPERATIVE_EXPEDITION';
INSERT INTO item_definitions(code,name,description,category,stackable,tradable,sellable,usable,max_stack,rarity,icon)
VALUES('CHEST_COOPERATIVE_EXPEDITION','Baú de Expedição Cooperativa','Contém um prêmio de energia, experiência ou materiais especiais.',
'CHEST',TRUE,FALSE,FALSE,TRUE,999,'RARE','chest');
INSERT INTO chest_definitions(code,name,description,icon,loot_table_id,item_definition_id,tradable,active)
SELECT i.code,i.name,i.description,i.icon,t.id,i.id,FALSE,TRUE FROM item_definitions i CROSS JOIN loot_tables t
WHERE i.code='CHEST_COOPERATIVE_EXPEDITION' AND t.code='LOOT_TABLE_COOPERATIVE_EXPEDITION';
