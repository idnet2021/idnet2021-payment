-- Run this migration in Cloudflare D1 console or wrangler d1 execute.
CREATE TABLE IF NOT EXISTS packages (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 name TEXT NOT NULL,
 speed TEXT NOT NULL DEFAULT '',
 price INTEGER NOT NULL DEFAULT 0,
 active INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS customers (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 customer_code TEXT UNIQUE NOT NULL,
 name TEXT NOT NULL,
 phone TEXT DEFAULT '',
 address TEXT DEFAULT '',
 package_id INTEGER,
 status TEXT NOT NULL DEFAULT 'active',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(package_id) REFERENCES packages(id)
);
CREATE TABLE IF NOT EXISTS payments (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 customer_id INTEGER NOT NULL,
 billing_month TEXT NOT NULL, -- YYYY-MM
 amount INTEGER NOT NULL,
 paid_at TEXT NOT NULL,
 method TEXT DEFAULT 'Cash',
 note TEXT DEFAULT '',
 FOREIGN KEY(customer_id) REFERENCES customers(id)
);
CREATE TABLE IF NOT EXISTS sessions (
 token_hash TEXT PRIMARY KEY,
 expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS payments_month_idx ON payments(billing_month);
CREATE INDEX IF NOT EXISTS payments_customer_idx ON payments(customer_id);
INSERT INTO packages(name,speed,price) SELECT '10 Mbps','10 Mbps',150000 WHERE NOT EXISTS (SELECT 1 FROM packages);
