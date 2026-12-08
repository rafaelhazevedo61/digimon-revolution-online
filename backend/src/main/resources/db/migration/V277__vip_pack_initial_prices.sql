-- Initial price for the six prototype packs; no checkout or payment processing.
UPDATE vip_chest_packs SET price_in_cents=990, version=version+1, updated_at=CURRENT_TIMESTAMP
WHERE code IN ('VIP_PACK_DIGITAMA','VIP_PACK_INCUBATOR','VIP_PACK_ROOKIE','VIP_PACK_CHAMPION','VIP_PACK_ULTIMATE','VIP_PACK_MEGA');
