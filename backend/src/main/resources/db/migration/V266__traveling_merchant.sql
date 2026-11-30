CREATE TABLE merchant_catalog (
    id SERIAL PRIMARY KEY,
    item_code VARCHAR(80) NOT NULL UNIQUE REFERENCES item_definitions(code),
    offer_group VARCHAR(20) NOT NULL CHECK(offer_group IN ('BASIC','PROGRESSION','SPECIAL')),
    price_bits INT NOT NULL CHECK(price_bits>0),
    purchase_limit INT NOT NULL CHECK(purchase_limit BETWEEN 1 AND 99),
    required_stage INT NOT NULL CHECK(required_stage BETWEEN 0 AND 5),
    active BOOLEAN NOT NULL DEFAULT TRUE
);
CREATE TABLE merchant_rotations (
    id VARCHAR(80) PRIMARY KEY,
    starts_at TIMESTAMPTZ NOT NULL,
    ends_at TIMESTAMPTZ NOT NULL CHECK(ends_at>starts_at)
);
CREATE TABLE merchant_offers (
    rotation_id VARCHAR(80) NOT NULL REFERENCES merchant_rotations(id),
    id INT NOT NULL,
    item_code VARCHAR(80) NOT NULL REFERENCES item_definitions(code),
    name VARCHAR(120) NOT NULL,
    description TEXT,
    rarity VARCHAR(20) NOT NULL,
    offer_group VARCHAR(20) NOT NULL,
    price_bits INT NOT NULL CHECK(price_bits>0),
    purchase_limit INT NOT NULL CHECK(purchase_limit BETWEEN 1 AND 99),
    required_stage INT NOT NULL CHECK(required_stage BETWEEN 0 AND 5),
    PRIMARY KEY(rotation_id,id),
    UNIQUE(rotation_id,item_code)
);
CREATE TABLE merchant_purchases (
    player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    request_id UUID NOT NULL,
    rotation_id VARCHAR(80) NOT NULL,
    offer_id INT NOT NULL,
    item_name VARCHAR(120) NOT NULL,
    quantity INT NOT NULL CHECK(quantity BETWEEN 1 AND 99),
    total_bits INT NOT NULL CHECK(total_bits>0),
    bits_after INT NOT NULL CHECK(bits_after>=0),
    purchased_at TIMESTAMPTZ NOT NULL,
    PRIMARY KEY(player_id,request_id),
    FOREIGN KEY(rotation_id,offer_id) REFERENCES merchant_offers(rotation_id,id)
);
CREATE INDEX merchant_player_stock ON merchant_purchases(player_id,rotation_id,offer_id);

-- Catálogo inicial: uma unidade por compra; quantidade e estoque são unidades do item.
INSERT INTO merchant_catalog(item_code,offer_group,price_bits,purchase_limit,required_stage) VALUES
('CHEST_FRAGMENT_BABY_II','BASIC',15000,2,0),
('CHEST_FRAGMENT_ROOKIE','BASIC',25000,2,1),
('CHEST_FRAGMENT_CHAMPION','BASIC',45000,2,2),
('XP_DISC_1','BASIC',12000,3,0),
('XP_DISC_3','BASIC',35000,2,0),
('INCUBATOR_COMMON','BASIC',20000,2,0),
('DIGITAMA_FIRE','BASIC',25000,1,0),
('DIGITAMA_WATER','BASIC',25000,1,0),
('CHEST_FRAGMENT_ULTIMATE','PROGRESSION',80000,2,3),
('CHEST_FRAGMENT_MEGA','PROGRESSION',140000,1,4),
('BASIC_ENHANCEMENT_CORE','PROGRESSION',60000,2,2),
('ADVANCED_ENHANCEMENT_CORE','PROGRESSION',180000,1,3),
('REFINEMENT_PROTECTION','PROGRESSION',90000,1,2),
('ASCENSION_CORE','SPECIAL',220000,1,3),
('RARITY_PRESERVATION','SPECIAL',300000,1,3),
('INCUBATOR_RARE','SPECIAL',120000,1,0),
('INCUBATOR_EPIC','SPECIAL',280000,1,2);

ALTER TABLE player_activity_history DROP CONSTRAINT player_activity_history_activity_type_check;
ALTER TABLE player_activity_history ADD CONSTRAINT player_activity_history_activity_type_check
    CHECK(activity_type IN ('MISSION','BOSS','CHEST','TOWER','EQUIPMENT','ACHIEVEMENT','EXPEDITION','CLAN',
                           'BIRTH','EVOLUTION','REBIRTH','FRAGMENT_EXCHANGE','MERCHANT'));
