/**
 * Custom NextAuth SQLite Adapter
 * Bridges NextAuth.js with our better-sqlite3 database.
 */

import type { Adapter, AdapterUser, AdapterAccount, AdapterSession, VerificationToken } from 'next-auth/adapters';
import db, { UserRow, AccountRow, NextAuthSessionRow } from './db';

function toAdapterUser(row: UserRow): AdapterUser {
  return {
    id: String(row.id),
    name: row.name || null,
    email: row.email,
    emailVerified: row.is_verified ? new Date(row.updated_at) : null,
    image: row.avatar_url || null,
  };
}

export function SQLiteAdapter(): Adapter {
  return {
    // ── Users ──────────────────────────────────────────────────────────────

    async createUser(user) {
      const result = db
        .prepare(
          `INSERT INTO users (name, email, avatar_url, is_verified)
           VALUES (?, ?, ?, ?)`
        )
        .run(
          user.name ?? '',
          user.email,
          user.image ?? null,
          user.emailVerified ? 1 : 0
        );
      const row = db
        .prepare('SELECT * FROM users WHERE id = ?')
        .get(result.lastInsertRowid) as UserRow;
      return toAdapterUser(row);
    },

    async getUser(id) {
      const row = db
        .prepare('SELECT * FROM users WHERE id = ?')
        .get(Number(id)) as UserRow | undefined;
      return row ? toAdapterUser(row) : null;
    },

    async getUserByEmail(email) {
      const row = db
        .prepare('SELECT * FROM users WHERE email = ?')
        .get(email.toLowerCase()) as UserRow | undefined;
      return row ? toAdapterUser(row) : null;
    },

    async getUserByAccount({ provider, providerAccountId }) {
      const account = db
        .prepare(
          `SELECT * FROM accounts WHERE provider = ? AND provider_account_id = ?`
        )
        .get(provider, providerAccountId) as AccountRow | undefined;
      if (!account) return null;
      const row = db
        .prepare('SELECT * FROM users WHERE id = ?')
        .get(account.user_id) as UserRow | undefined;
      return row ? toAdapterUser(row) : null;
    },

    async updateUser(user) {
      db.prepare(
        `UPDATE users
         SET name = ?, avatar_url = ?, is_verified = ?, updated_at = datetime('now')
         WHERE id = ?`
      ).run(
        user.name ?? '',
        user.image ?? null,
        user.emailVerified ? 1 : 0,
        Number(user.id)
      );
      const row = db
        .prepare('SELECT * FROM users WHERE id = ?')
        .get(Number(user.id)) as UserRow;
      return toAdapterUser(row);
    },

    async deleteUser(userId) {
      db.prepare('DELETE FROM users WHERE id = ?').run(Number(userId));
    },

    // ── Accounts (OAuth links) ─────────────────────────────────────────────

    async linkAccount(account: AdapterAccount) {
      db.prepare(
        `INSERT OR REPLACE INTO accounts
           (user_id, provider, provider_account_id, access_token, refresh_token,
            expires_at, token_type, scope, id_token, session_state)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        Number(account.userId),
        account.provider,
        account.providerAccountId,
        account.access_token ?? null,
        account.refresh_token ?? null,
        account.expires_at ?? null,
        account.token_type ?? null,
        account.scope ?? null,
        account.id_token ?? null,
        account.session_state ?? null
      );
    },

    async unlinkAccount({ provider, providerAccountId }) {
      db.prepare(
        `DELETE FROM accounts WHERE provider = ? AND provider_account_id = ?`
      ).run(provider, providerAccountId);
    },

    // ── Sessions ───────────────────────────────────────────────────────────

    async createSession(session) {
      db.prepare(
        `INSERT INTO nextauth_sessions (session_token, user_id, expires)
         VALUES (?, ?, ?)`
      ).run(session.sessionToken, Number(session.userId), session.expires.toISOString());
      return session;
    },

    async getSessionAndUser(sessionToken) {
      const sessionRow = db
        .prepare('SELECT * FROM nextauth_sessions WHERE session_token = ?')
        .get(sessionToken) as NextAuthSessionRow | undefined;
      if (!sessionRow) return null;

      const userRow = db
        .prepare('SELECT * FROM users WHERE id = ?')
        .get(sessionRow.user_id) as UserRow | undefined;
      if (!userRow) return null;

      return {
        session: {
          sessionToken: sessionRow.session_token,
          userId: String(sessionRow.user_id),
          expires: new Date(sessionRow.expires),
        } as AdapterSession,
        user: toAdapterUser(userRow),
      };
    },

    async updateSession(session) {
      db.prepare(
        `UPDATE nextauth_sessions SET expires = ? WHERE session_token = ?`
      ).run(session.expires?.toISOString(), session.sessionToken);
      const row = db
        .prepare('SELECT * FROM nextauth_sessions WHERE session_token = ?')
        .get(session.sessionToken) as NextAuthSessionRow | undefined;
      if (!row) return null;
      return {
        sessionToken: row.session_token,
        userId: String(row.user_id),
        expires: new Date(row.expires),
      };
    },

    async deleteSession(sessionToken) {
      db.prepare(
        'DELETE FROM nextauth_sessions WHERE session_token = ?'
      ).run(sessionToken);
    },

    // ── Verification tokens ────────────────────────────────────────────────

    async createVerificationToken(token: VerificationToken) {
      db.prepare(
        `INSERT INTO verification_tokens (identifier, token, expires)
         VALUES (?, ?, ?)`
      ).run(token.identifier, token.token, token.expires.toISOString());
      return token;
    },

    async useVerificationToken({ identifier, token }) {
      const row = db
        .prepare(
          `SELECT * FROM verification_tokens WHERE identifier = ? AND token = ?`
        )
        .get(identifier, token) as { identifier: string; token: string; expires: string } | undefined;
      if (!row) return null;
      db.prepare(
        `DELETE FROM verification_tokens WHERE identifier = ? AND token = ?`
      ).run(identifier, token);
      return {
        identifier: row.identifier,
        token: row.token,
        expires: new Date(row.expires),
      };
    },
  };
}
