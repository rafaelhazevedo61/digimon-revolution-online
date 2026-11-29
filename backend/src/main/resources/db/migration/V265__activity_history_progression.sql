-- Mantém V264 imutável para instalações onde o protótipo já foi aplicado.
ALTER TABLE player_activity_history DROP CONSTRAINT player_activity_history_activity_type_check;
ALTER TABLE player_activity_history ADD CONSTRAINT player_activity_history_activity_type_check
    CHECK (activity_type IN ('MISSION','BOSS','CHEST','TOWER','EQUIPMENT','ACHIEVEMENT','EXPEDITION','CLAN',
                            'BIRTH','EVOLUTION','REBIRTH','FRAGMENT_EXCHANGE'));
