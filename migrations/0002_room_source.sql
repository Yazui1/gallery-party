-- Add per-room gallery source support (immich_vpc, immich_url, local_folder).
-- `source_config` stores encrypted JSON for immich_url (encrypted with gp_dk, never plaintext)
-- or public metadata JSON (e.g. {"ownerRole":"visitor"}) for local_folder.
ALTER TABLE parties ADD COLUMN source_type TEXT NOT NULL DEFAULT 'immich_vpc';
ALTER TABLE parties ADD COLUMN source_config TEXT;
