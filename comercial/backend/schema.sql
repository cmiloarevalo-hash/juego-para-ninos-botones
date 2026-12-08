CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY, code_hash TEXT UNIQUE NOT NULL, amount INTEGER NOT NULL, currency TEXT NOT NULL, state TEXT NOT NULL, provider_token TEXT UNIQUE, flow_order TEXT, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY, order_id TEXT NOT NULL REFERENCES orders(id), expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS sessions_order ON sessions(order_id);

CREATE TABLE IF NOT EXISTS google_challenges(browser_hash TEXT PRIMARY KEY, nonce_hash TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS adult_sessions(token_hash TEXT PRIMARY KEY, subject_hash TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS account_orders(order_id TEXT PRIMARY KEY REFERENCES orders(id), subject_hash TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS account_orders_subject ON account_orders(subject_hash);
CREATE INDEX IF NOT EXISTS google_challenges_expiry ON google_challenges(expires);
CREATE INDEX IF NOT EXISTS adult_sessions_expiry ON adult_sessions(expires);

CREATE TABLE IF NOT EXISTS android_pairs(id TEXT PRIMARY KEY, verifier_hash TEXT NOT NULL, expires INTEGER NOT NULL, subject_hash TEXT);
CREATE INDEX IF NOT EXISTS android_pairs_expiry ON android_pairs(expires);
CREATE TABLE IF NOT EXISTS android_downloads(token_hash TEXT PRIMARY KEY, subject_hash TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS android_downloads_expiry ON android_downloads(expires);

CREATE TABLE IF NOT EXISTS native_challenges(nonce_hash TEXT PRIMARY KEY, device TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS native_sessions(token_hash TEXT PRIMARY KEY, subject_hash TEXT NOT NULL, device TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS native_checkout_tickets(ticket_hash TEXT PRIMARY KEY, subject_hash TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS native_challenge_expiry ON native_challenges(expires);
CREATE INDEX IF NOT EXISTS native_session_expiry ON native_sessions(expires);
CREATE INDEX IF NOT EXISTS native_ticket_expiry ON native_checkout_tickets(expires);
