-- Projeção pública sanitizada, sem backfill do outbox ou do MongoDB.
CREATE TABLE player_activity_history (
    id BIGSERIAL PRIMARY KEY,
    player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    source_event_id VARCHAR(120) NOT NULL,
    activity_type VARCHAR(20) NOT NULL CHECK(activity_type IN ('MISSION','BOSS','CHEST','TOWER','EQUIPMENT','ACHIEVEMENT','EXPEDITION','CLAN')),
    title VARCHAR(200) NOT NULL,
    summary VARCHAR(500) NOT NULL,
    details JSONB NOT NULL CHECK(jsonb_typeof(details)='array'),
    occurred_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(player_id,source_event_id)
);
CREATE INDEX activity_history_player_feed ON player_activity_history(player_id,id DESC);
CREATE INDEX activity_history_player_type ON player_activity_history(player_id,activity_type,id DESC);
CREATE INDEX activity_history_retention ON player_activity_history(occurred_at,id);
