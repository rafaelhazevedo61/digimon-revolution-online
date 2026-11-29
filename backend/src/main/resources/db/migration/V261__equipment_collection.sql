-- Sem backfill: o estoque existente permanece inelegível até nova aquisição ou forja de tier.
ALTER TABLE inventory_equipments ADD COLUMN collection_tracked BOOLEAN NOT NULL DEFAULT FALSE;

CREATE TABLE player_equipment_collection (
    player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    set_code VARCHAR(30) NOT NULL,
    slot VARCHAR(20) NOT NULL CHECK (slot IN ('WEAPON','ARMOR','ACCESSORY')),
    rarity VARCHAR(20) NOT NULL CHECK (rarity IN ('COMMON','RARE','EPIC','LEGENDARY')),
    max_tier INT NOT NULL CHECK (max_tier >= 0),
    max_refinement INT NOT NULL CHECK (max_refinement >= 0),
    max_ascension INT NOT NULL CHECK (max_ascension >= 0),
    first_seen_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_seen_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (player_id, set_code, slot, rarity)
);

CREATE FUNCTION dro_record_equipment_collection() RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE
    acquisition BOOLEAN;
BEGIN
    IF TG_OP = 'INSERT' THEN
        acquisition := TRUE;
        NEW.collection_tracked := TRUE;
    ELSE
        acquisition := NEW.player_id IS DISTINCT FROM OLD.player_id
                    OR COALESCE(NEW.tier,0) > COALESCE(OLD.tier,0);
        NEW.collection_tracked := OLD.collection_tracked OR acquisition;
        IF NOT NEW.collection_tracked THEN RETURN NEW; END IF;
        IF NOT acquisition
           AND NEW.set_code IS NOT DISTINCT FROM OLD.set_code
           AND NEW.slot IS NOT DISTINCT FROM OLD.slot
           AND NEW.rarity IS NOT DISTINCT FROM OLD.rarity
           AND NEW.refinement_level IS NOT DISTINCT FROM OLD.refinement_level
           AND NEW.ascension_level IS NOT DISTINCT FROM OLD.ascension_level THEN
            RETURN NEW;
        END IF;
    END IF;

    IF NEW.player_id IS NULL OR NEW.set_code IS NULL OR btrim(NEW.set_code) = ''
       OR NEW.slot NOT IN ('WEAPON','ARMOR','ACCESSORY')
       OR NEW.rarity NOT IN ('COMMON','RARE','EPIC','LEGENDARY') THEN RETURN NEW; END IF;

    INSERT INTO player_equipment_collection
        (player_id,set_code,slot,rarity,max_tier,max_refinement,max_ascension)
    VALUES (NEW.player_id,NEW.set_code,NEW.slot,NEW.rarity,
            GREATEST(0,COALESCE(NEW.tier,0)),
            GREATEST(0,COALESCE(NEW.refinement_level,0)),
            GREATEST(0,COALESCE(NEW.ascension_level,0)))
    ON CONFLICT (player_id,set_code,slot,rarity) DO UPDATE SET
        max_tier = GREATEST(player_equipment_collection.max_tier,EXCLUDED.max_tier),
        max_refinement = GREATEST(player_equipment_collection.max_refinement,EXCLUDED.max_refinement),
        max_ascension = GREATEST(player_equipment_collection.max_ascension,EXCLUDED.max_ascension),
        last_seen_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_equipment_collection
BEFORE INSERT OR UPDATE OF player_id,set_code,slot,tier,rarity,refinement_level,ascension_level
ON inventory_equipments FOR EACH ROW EXECUTE FUNCTION dro_record_equipment_collection();
