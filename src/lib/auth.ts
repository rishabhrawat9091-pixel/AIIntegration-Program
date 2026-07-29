/**
 * Auth helper utilities — hashing, JWT creation/verification.
 */

import crypto from 'crypto';
import { SignJWT, jwtVerify } from 'jose';

// ─── Config ──────────────────────────────────────────────────────────────────

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET ?? 'omnimind-super-secret-change-in-production-32chars!'
);

const JWT_EXPIRY = '7d';

// ─── Password helpers ────────────────────────────────────────────────────────

/**
 * Hash a plaintext password using PBKDF2 (no native addon required).
 * Format: "salt:hash"
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = await new Promise<string>((resolve, reject) => {
    crypto.pbkdf2(password, salt, 100_000, 64, 'sha512', (err, key) => {
      if (err) reject(err);
      else resolve(key.toString('hex'));
    });
  });
  return `${salt}:${hash}`;
}

/**
 * Verify a plaintext password against a stored "salt:hash" string.
 */
export async function verifyPassword(
  password: string,
  stored: string
): Promise<boolean> {
  const [salt, expectedHash] = stored.split(':');
  const hash = await new Promise<string>((resolve, reject) => {
    crypto.pbkdf2(password, salt, 100_000, 64, 'sha512', (err, key) => {
      if (err) reject(err);
      else resolve(key.toString('hex'));
    });
  });
  return crypto.timingSafeEqual(
    Buffer.from(hash, 'hex'),
    Buffer.from(expectedHash, 'hex')
  );
}

// ─── JWT helpers ─────────────────────────────────────────────────────────────

export interface JwtPayload {
  sub: string;   // user id (as string)
  email: string;
  role: string;
  name: string;
}

/**
 * Sign a JWT for a user. Returns the token string.
 */
export async function signJwt(payload: JwtPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(JWT_EXPIRY)
    .sign(JWT_SECRET);
}

/**
 * Verify and decode a JWT. Returns the payload or null if invalid.
 */
export async function verifyJwt(token: string): Promise<JwtPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as JwtPayload;
  } catch {
    return null;
  }
}

// ─── Token hash helper (for storing in DB) ───────────────────────────────────

export function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}
