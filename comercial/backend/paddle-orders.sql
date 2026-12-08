-- Apply only in a separate Paddle D1 database, after schema.sql.
CREATE TABLE IF NOT EXISTS paddle_orders(
 order_id TEXT PRIMARY KEY REFERENCES orders(id),
 subject_hash TEXT UNIQUE NOT NULL,
 transaction_id TEXT UNIQUE,
 accepted_at INTEGER NOT NULL
);
