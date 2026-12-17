-- Active party codes table.
-- Stopping a party deletes its row from this table.
-- Decryption keys are NEVER stored in D1.
CREATE TABLE IF NOT EXISTS parties (
	code TEXT PRIMARY KEY NOT NULL,
	name TEXT NOT NULL DEFAULT '',
	created_at INTEGER NOT NULL,
	host_token_hash TEXT NOT NULL,
	room_salt TEXT NOT NULL,
	auth_token_hash TEXT NOT NULL,
	encrypted_config TEXT NOT NULL
);

CREATE INDEX idx_parties_created_at ON parties(created_at DESC);


CREATE INDEX IF NOT EXISTS idx_parties_created_at ON parties(created_at DESC);
