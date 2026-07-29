/**
 * Auth middleware helper — use in any Server Component or API route
 * to require authentication and get the current user.
 *
 * Usage in API route:
 *   import { requireAuth } from '@/lib/requireAuth';
 *   const { user, error } = await requireAuth(req);
 *   if (error) return error;
 */

import { NextRequest, NextResponse } from 'next/server';
import db, { UserRow } from '@/lib/db';
import { verifyJwt } from '@/lib/auth';

export interface AuthResult {
  user: UserRow;
  error: null;
}

export interface AuthError {
  user: null;
  error: NextResponse;
}

export async function requireAuth(
  req: NextRequest
): Promise<AuthResult | AuthError> {
  const token =
    req.cookies.get('auth_token')?.value ??
    req.headers.get('authorization')?.replace('Bearer ', '');

  if (!token) {
    return {
      user: null,
      error: NextResponse.json({ error: 'Authentication required.' }, { status: 401 }),
    };
  }

  const payload = await verifyJwt(token);
  if (!payload) {
    return {
      user: null,
      error: NextResponse.json({ error: 'Invalid or expired token.' }, { status: 401 }),
    };
  }

  const user = db
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(Number(payload.sub)) as UserRow | undefined;

  if (!user) {
    return {
      user: null,
      error: NextResponse.json({ error: 'User not found.' }, { status: 404 }),
    };
  }

  return { user, error: null };
}
