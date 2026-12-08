CREATE TABLE IF NOT EXISTS google_challenges(browser_hash TEXT PRIMARY KEY, nonce_hash TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS adult_sessions(token_hash TEXT PRIMARY KEY, subject_hash TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS account_orders(order_id TEXT PRIMARY KEY REFERENCES orders(id), subject_hash TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS account_orders_subject ON account_orders(subject_hash);
CREATE INDEX IF NOT EXISTS google_challenges_expiry ON google_challenges(expires);
CREATE INDEX IF NOT EXISTS adult_sessions_expiry ON adult_sessions(expires);
