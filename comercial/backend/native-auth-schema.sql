CREATE TABLE IF NOT EXISTS native_challenges(nonce_hash TEXT PRIMARY KEY, device TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS native_sessions(token_hash TEXT PRIMARY KEY, subject_hash TEXT NOT NULL, device TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS native_checkout_tickets(ticket_hash TEXT PRIMARY KEY, subject_hash TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS native_challenge_expiry ON native_challenges(expires);
CREATE INDEX IF NOT EXISTS native_session_expiry ON native_sessions(expires);
CREATE INDEX IF NOT EXISTS native_ticket_expiry ON native_checkout_tickets(expires);