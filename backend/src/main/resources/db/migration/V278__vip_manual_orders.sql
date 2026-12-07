-- Manual checkout is opt-in per pack: demo QR codes never accept orders.
ALTER TABLE vip_chest_packs ADD COLUMN orders_enabled boolean NOT NULL DEFAULT false;
ALTER TABLE vip_chest_packs ADD COLUMN qr_image_url varchar(1000);
ALTER TABLE vip_chest_packs ADD CONSTRAINT vip_pack_checkout_configuration
 CHECK(NOT orders_enabled OR (active AND price_in_cents IS NOT NULL AND qr_image_url IS NOT NULL AND qr_image_url LIKE 'https://%'));
CREATE TABLE vip_pack_orders (
 id uuid PRIMARY KEY,
 player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,
 request_id uuid NOT NULL,
 pack_code varchar(60) NOT NULL,
 chest_code varchar(100) NOT NULL REFERENCES chest_definitions(code),
 item_code varchar(80) NOT NULL REFERENCES item_definitions(code),
 chest_name varchar(255) NOT NULL,
 quantity integer NOT NULL CHECK(quantity BETWEEN 1 AND 999),
 price_in_cents integer NOT NULL CHECK(price_in_cents BETWEEN 1 AND 100000000),
 qr_image_url varchar(1000) NOT NULL,
 status varchar(20) NOT NULL DEFAULT 'WAITING_PAYMENT'
   CHECK(status IN ('WAITING_PAYMENT','UNDER_REVIEW','DELIVERED','CANCELLED')),
 created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
 submitted_at timestamptz,
 delivered_at timestamptz,
 reviewed_by uuid,
 payment_reference varchar(120) UNIQUE,
 cancellation_reason varchar(500),
 UNIQUE(player_id,request_id),
 CHECK((status='DELIVERED') = (delivered_at IS NOT NULL)),
 CHECK(status<>'DELIVERED' OR (payment_reference IS NOT NULL AND length(trim(payment_reference))>0)),
 CHECK(status <> 'UNDER_REVIEW' OR submitted_at IS NOT NULL)
);
CREATE UNIQUE INDEX vip_order_one_open_pack ON vip_pack_orders(player_id,pack_code)
 WHERE status IN ('WAITING_PAYMENT','UNDER_REVIEW');
CREATE INDEX vip_order_player_page ON vip_pack_orders(player_id,created_at DESC,id DESC);
CREATE INDEX vip_order_admin_page ON vip_pack_orders(status,created_at DESC,id DESC);
ALTER TABLE player_activity_history DROP CONSTRAINT player_activity_history_activity_type_check;
ALTER TABLE player_activity_history ADD CONSTRAINT player_activity_history_activity_type_check
 CHECK(activity_type IN ('MISSION','BOSS','CHEST','TOWER','EQUIPMENT','ACHIEVEMENT','EXPEDITION','CLAN',
 'BIRTH','EVOLUTION','REBIRTH','FRAGMENT_EXCHANGE','MERCHANT','VIP_SHOP'));
