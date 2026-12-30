CREATE TABLE IF NOT EXISTS auth_login_attempts (
  ip_address TEXT PRIMARY KEY,
  failure_count INTEGER NOT NULL,
  window_started_at INTEGER NOT NULL,
  blocked_until INTEGER
);
