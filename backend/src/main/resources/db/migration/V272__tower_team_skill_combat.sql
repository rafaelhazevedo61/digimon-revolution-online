ALTER TABLE player_tower_progress ADD COLUMN last_combat JSONB
 CHECK(last_combat IS NULL OR jsonb_typeof(last_combat)='object');
-- Apenas o último combate por jogador, junto do progresso e da chave de repetição existentes.
