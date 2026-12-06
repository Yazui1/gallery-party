-- Active party codes table.
-- Stopping a party deletes its row from this table.
-- Decryption keys are NEVER stored in D1.
CREATE TABLE IF NOT EXISTS parties (
	code TEXT PRIMARY KEY NOT NULL,
	name TEXT NOT NULL DEFAULT '',
	created_at INTEGER NOT NULL,
	host_token_hash TEXT NOT NULL,
	source_type TEXT NOT NULL DEFAULT 'immich_vpc',
	source_config TEXT
);

CREATE INDEX IF NOT EXISTS idx_parties_created_at ON parties(created_at DESC);
