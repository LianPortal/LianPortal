CREATE TABLE IF NOT EXISTS user_accounts (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TRIGGER IF NOT EXISTS user_accounts_email_conflict
BEFORE INSERT ON user_accounts
WHEN EXISTS (SELECT 1 FROM team_accounts WHERE email = NEW.email COLLATE NOCASE)
BEGIN
  SELECT RAISE(ABORT, 'email already exists');
END;

CREATE TRIGGER IF NOT EXISTS team_accounts_user_email_conflict
BEFORE INSERT ON team_accounts
WHEN EXISTS (SELECT 1 FROM user_accounts WHERE email = NEW.email COLLATE NOCASE)
BEGIN
  SELECT RAISE(ABORT, 'email already exists');
END;
