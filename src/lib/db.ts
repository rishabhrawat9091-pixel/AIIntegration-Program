/**
 * Auth Database - SQLite via better-sqlite3
 * Supports both email/password and OAuth (NextAuth) logins.
 */

import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH  = path.join(DATA_DIR, 'auth.db');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

declare global {
  // eslint-disable-next-line no-var
  var __db: Database.Database | undefined;
}

function initDb(): Database.Database {
  const db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  // ─── Users ───────────────────────────────────────────────────────────────
  // password_hash is nullable for OAuth-only accounts
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      name          TEXT    NOT NULL DEFAULT '',
      email         TEXT    NOT NULL UNIQUE,
      password_hash TEXT,
      role          TEXT    NOT NULL DEFAULT 'user',
      avatar_url    TEXT,
      is_verified   INTEGER NOT NULL DEFAULT 0,
      created_at    TEXT    NOT NULL DEFAULT (datetime('now')),
      updated_at    TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // ─── OAuth Accounts (NextAuth) ────────────────────────────────────────────
  db.exec(`
    CREATE TABLE IF NOT EXISTS accounts (
      id                  INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id             INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      provider            TEXT    NOT NULL,
      provider_account_id TEXT    NOT NULL,
      access_token        TEXT,
      refresh_token       TEXT,
      expires_at          INTEGER,
      token_type          TEXT,
      scope               TEXT,
      id_token            TEXT,
      session_state       TEXT,
      UNIQUE(provider, provider_account_id)
    );
  `);

  // ─── NextAuth Sessions ────────────────────────────────────────────────────
  db.exec(`
    CREATE TABLE IF NOT EXISTS nextauth_sessions (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      session_token TEXT    NOT NULL UNIQUE,
      user_id       INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires       TEXT    NOT NULL
    );
  `);

  // ─── Verification tokens (email magic-link, future use) ───────────────────
  db.exec(`
    CREATE TABLE IF NOT EXISTS verification_tokens (
      identifier TEXT NOT NULL,
      token      TEXT NOT NULL UNIQUE,
      expires    TEXT NOT NULL,
      PRIMARY KEY (identifier, token)
    );
  `);

  // ─── Custom sessions (email/password JWT path) ────────────────────────────
  db.exec(`
    CREATE TABLE IF NOT EXISTS sessions (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash TEXT    NOT NULL UNIQUE,
      expires_at TEXT    NOT NULL,
      created_at TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // ─── Password reset tokens ────────────────────────────────────────────────
  db.exec(`
    CREATE TABLE IF NOT EXISTS password_reset_tokens (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash TEXT    NOT NULL UNIQUE,
      expires_at TEXT    NOT NULL,
      used       INTEGER NOT NULL DEFAULT 0,
      created_at TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // ─── Indexes ──────────────────────────────────────────────────────────────
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_users_email          ON users(email);
    CREATE INDEX IF NOT EXISTS idx_accounts_user        ON accounts(user_id);
    CREATE INDEX IF NOT EXISTS idx_na_sessions_user     ON nextauth_sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_na_sessions_token    ON nextauth_sessions(session_token);
    CREATE INDEX IF NOT EXISTS idx_sessions_user_id     ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_token       ON sessions(token_hash);
    CREATE INDEX IF NOT EXISTS idx_prt_user_id          ON password_reset_tokens(user_id);
  `);

  return db;
}

const db: Database.Database =
  global.__db ?? (global.__db = initDb());

export default db;

// ─── Row types ───────────────────────────────────────────────────────────────

export interface UserRow {
  id: number;
  name: string;
  email: string;
  password_hash: string | null;
  role: string;
  avatar_url: string | null;
  is_verified: number;
  created_at: string;
  updated_at: string;
}

export interface AccountRow {
  id: number;
  user_id: number;
  provider: string;
  provider_account_id: string;
  access_token: string | null;
  refresh_token: string | null;
  expires_at: number | null;
  token_type: string | null;
  scope: string | null;
  id_token: string | null;
  session_state: string | null;
}

export interface NextAuthSessionRow {
  id: number;
  session_token: string;
  user_id: number;
  expires: string;
}

export interface SessionRow {
  id: number;
  user_id: number;
  token_hash: string;
  expires_at: string;
  created_at: string;
}

export interface PasswordResetTokenRow {
  id: number;
  user_id: number;
  token_hash: string;
  expires_at: string;
  used: number;
  created_at: string;
}
