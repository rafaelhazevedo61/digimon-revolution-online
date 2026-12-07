-- Catalog prototype only: no checkout, charge, inventory grant or purchase counters.
CREATE TABLE vip_chest_packs (
 code varchar(60) PRIMARY KEY CHECK(code ~ '^[A-Z][A-Z0-9_]{2,59}$'),
 chest_code varchar(100) NOT NULL REFERENCES chest_definitions(code),
 quantity integer NOT NULL CHECK(quantity BETWEEN 1 AND 999),
 price_in_cents integer CHECK(price_in_cents BETWEEN 1 AND 100000000),
 purchase_limit integer CHECK(purchase_limit BETWEEN 1 AND 1000000),
 active boolean NOT NULL DEFAULT true,
 sort_order integer NOT NULL DEFAULT 0 CHECK(sort_order BETWEEN 0 AND 10000),
 version integer NOT NULL DEFAULT 0,
 updated_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO vip_chest_packs(code,chest_code,quantity,sort_order) VALUES
 ('VIP_PACK_DIGITAMA','CHEST_DIGITAMA_RANDOM',100,10),
 ('VIP_PACK_INCUBATOR','CHEST_INCUBATOR',100,20),
 ('VIP_PACK_ROOKIE','CHEST_FRAGMENT_ROOKIE',100,30),
 ('VIP_PACK_CHAMPION','CHEST_FRAGMENT_CHAMPION',100,40),
 ('VIP_PACK_ULTIMATE','CHEST_FRAGMENT_ULTIMATE',100,50),
 ('VIP_PACK_MEGA','CHEST_FRAGMENT_MEGA',100,60);
