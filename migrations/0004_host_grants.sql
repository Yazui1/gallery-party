-- Multi-host access grants managed by the deployment owner.
-- Plaintext access keys are never stored; only SHA-256 hashes of the key and derived session token.
CREATE TABLE IF NOT EXISTS host_grants (
	id TEXT PRIMARY KEY NOT NULL,
	label TEXT NOT NULL,
	key_hash TEXT NOT NULL UNIQUE,
	session_token_hash TEXT NOT NULL UNIQUE,
	max_active_rooms INTEGER NOT NULL DEFAULT 1,
	max_total_rooms INTEGER,
	max_visitors_per_room INTEGER,
	rooms_created INTEGER NOT NULL DEFAULT 0,
	created_at INTEGER NOT NULL,
	expires_at INTEGER,
	revoked_at INTEGER,
	last_used_at INTEGER
);

CREATE INDEX IF NOT EXISTS idx_host_grants_created_at ON host_grants(created_at DESC);

-- Singleton global resource-limit settings configurable by the owner.
CREATE TABLE IF NOT EXISTS app_settings (
	id INTEGER PRIMARY KEY CHECK (id = 1),
	max_global_active_rooms INTEGER NOT NULL DEFAULT 10,
	default_max_active_rooms_per_host INTEGER NOT NULL DEFAULT 1,
	default_max_visitors_per_room INTEGER NOT NULL DEFAULT 6,
	unjoined_room_ttl_ms INTEGER NOT NULL DEFAULT 300000,
	max_room_lifetime_ms INTEGER NOT NULL DEFAULT 43200000,
	updated_at INTEGER NOT NULL
);

-- Rebuild parties table to enforce strict metadata privacy (drop plaintext `name`)
-- and add grant attribution, host connection tracking, hard expiration, and visitor cap.
DROP TABLE IF EXISTS parties;

CREATE TABLE parties (
	code TEXT PRIMARY KEY NOT NULL,
	created_at INTEGER NOT NULL,
	host_token_hash TEXT NOT NULL,
	room_salt TEXT NOT NULL,
	auth_token_hash TEXT NOT NULL,
	encrypted_config TEXT NOT NULL,
	grant_id TEXT,
	host_connected_at INTEGER,
	expires_at INTEGER,
	max_visitors INTEGER
);

CREATE INDEX idx_parties_created_at ON parties(created_at DESC);
CREATE INDEX idx_parties_grant_id ON parties(grant_id);
CREATE INDEX idx_parties_expires_at ON parties(expires_at);
