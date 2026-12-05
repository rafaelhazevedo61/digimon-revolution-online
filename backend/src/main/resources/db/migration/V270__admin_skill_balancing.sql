ALTER TABLE skill_definitions ADD COLUMN version BIGINT NOT NULL DEFAULT 0 CHECK(version>=0);
CREATE TABLE skill_definition_changes (
 id BIGSERIAL PRIMARY KEY,
 skill_code VARCHAR(80) NOT NULL REFERENCES skill_definitions(code),
 actor_id UUID NOT NULL,
 version BIGINT NOT NULL,
 before_values JSONB NOT NULL CHECK(jsonb_typeof(before_values)='object'),
 after_values JSONB NOT NULL CHECK(jsonb_typeof(after_values)='object'),
 created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(skill_code,version)
);
CREATE INDEX idx_skill_definition_changes_history ON skill_definition_changes(skill_code,id DESC);
-- actor_id é um snapshot para preservar a autoria mesmo após exclusão da conta.
