CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY, code_hash TEXT UNIQUE NOT NULL, amount INTEGER NOT NULL, currency TEXT NOT NULL, state TEXT NOT NULL, provider_token TEXT UNIQUE, flow_order TEXT, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY, order_id TEXT NOT NULL REFERENCES orders(id), expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS sessions_order ON sessions(order_id);
