INSERT INTO item_definitions(code,name,description,category,stackable,buy_price,sell_price,tradable,sellable,usable,max_stack,rarity,icon)
VALUES('SKILL_TRAINING_DISC','Disco de Técnica','Aumenta em 1 o nível treinado de uma técnica aprendida, sem gastar Bits. Respeita o limite atual. Use na tela de Técnicas.','CONSUMABLE',true,NULL,NULL,false,false,true,999,'LEGENDARY','💿');
ALTER TABLE skill_training_receipts ADD COLUMN payment_method varchar(8) NOT NULL DEFAULT 'BITS'
 CHECK(payment_method IN ('BITS','DISC'));
ALTER TABLE skill_training_receipts DROP CONSTRAINT skill_training_receipts_cost_bits_check;
ALTER TABLE skill_training_receipts ADD CONSTRAINT skill_training_receipts_cost_bits_check
 CHECK((payment_method='BITS' AND cost_bits>0) OR (payment_method='DISC' AND cost_bits=0));
-- Independent additional drops; never compete with ordinary weighted loot entries.
CREATE TABLE chest_bonus_drops (
 chest_code varchar(100) NOT NULL REFERENCES chest_definitions(code) ON DELETE CASCADE,
 item_code varchar(80) NOT NULL REFERENCES item_definitions(code),
 item_type varchar(50) NOT NULL,
 rarity varchar(20) NOT NULL CHECK(rarity IN ('COMMON','RARE','EPIC','LEGENDARY')),
 chance_basis_points int NOT NULL CHECK(chance_basis_points BETWEEN 0 AND 10000),
 quantity int NOT NULL CHECK(quantity BETWEEN 1 AND 999),
 active boolean NOT NULL DEFAULT true,
 PRIMARY KEY(chest_code,item_code)
);
INSERT INTO chest_bonus_drops(chest_code,item_code,item_type,rarity,chance_basis_points,quantity)
SELECT c.code,'SKILL_TRAINING_DISC','SKILL_TRAINING_DISC','LEGENDARY',100,1
FROM boss_definitions b JOIN chest_definitions c ON c.code='CHEST_BOSS_DAILY_'||b.code
WHERE b.boss_type='DAILY';
