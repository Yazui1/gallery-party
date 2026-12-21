-- Clean break to zero-knowledge E2EE rooms.
-- The server never receives the room encryption key, source type, or Immich credentials.
-- `room_salt`: public random salt used by browsers to derive per-room subkeys via HKDF.
-- `auth_token_hash`: SHA-256 hex of the one-way derived `roomAuthToken` for WS & cache-miss auth.
-- `encrypted_config`: AES-256-GCM ciphertext of `{ shortcuts, videoCall }` encrypted client-side.
DROP TABLE IF EXISTS parties;

CREATE TABLE parties (
	code TEXT PRIMARY KEY NOT NULL,
	name TEXT NOT NULL DEFAULT '',
	created_at INTEGER NOT NULL,
	host_token_hash TEXT NOT NULL,
	room_salt TEXT NOT NULL,
	auth_token_hash TEXT NOT NULL,
	encrypted_config TEXT NOT NULL
);

CREATE INDEX idx_parties_created_at ON parties(created_at DESC);
