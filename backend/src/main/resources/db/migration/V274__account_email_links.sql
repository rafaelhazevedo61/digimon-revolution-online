-- Existing accounts remain playable; only new registrations can require verification.
CREATE TABLE account_email_state (
 player_id uuid PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,
 email varchar(320) NOT NULL,
 verified_at timestamp,
 verification_required boolean NOT NULL DEFAULT false
);
CREATE TABLE account_email_tokens (
 token_hash varchar(64) PRIMARY KEY,
 player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,
 email varchar(320) NOT NULL,
 purpose varchar(10) NOT NULL CHECK(purpose IN ('VERIFY','RESET')),
 token_version integer NOT NULL,
 expires_at timestamp NOT NULL
);
CREATE INDEX account_email_tokens_player ON account_email_tokens(player_id);
CREATE TABLE account_email_queue (
 id uuid PRIMARY KEY,
 email varchar(320) NOT NULL,
 purpose varchar(10) NOT NULL CHECK(purpose IN ('VERIFY','RESET')),
 language varchar(2) NOT NULL CHECK(language IN ('pt','en','es')),
 created_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
 available_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
 attempts integer NOT NULL DEFAULT 0,
 UNIQUE(email,purpose)
);
CREATE TABLE account_email_rate (
 bucket_hash varchar(64) PRIMARY KEY,
 window_start timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
 hits integer NOT NULL DEFAULT 1
);
