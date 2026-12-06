CREATE TABLE player_language_preferences (
 player_id UUID PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,
 language VARCHAR(2) NOT NULL CHECK(language IN ('pt','en','es')),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
-- Sem backfill: ausência de preferência permite detectar o idioma no primeiro acesso.
