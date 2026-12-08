CREATE TABLE IF NOT EXISTS android_pairs(id TEXT PRIMARY KEY, verifier_hash TEXT NOT NULL, expires INTEGER NOT NULL, subject_hash TEXT);
CREATE INDEX IF NOT EXISTS android_pairs_expiry ON android_pairs(expires);
CREATE TABLE IF NOT EXISTS android_downloads(token_hash TEXT PRIMARY KEY, subject_hash TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS android_downloads_expiry ON android_downloads(expires);