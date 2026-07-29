/**
 * GET  /api/auth/me   — Returns the current authenticated user's profile.
 * POST /api/auth/me   — Updates the current user's name / avatar_url.
 * DELETE /api/auth/me — Logs out (clears auth cookie).
 */

import { NextRequest, NextResponse } from 'next/server';
import db, { UserRow } from '@/lib/db';
import { verifyJwt } from '@/lib/auth';

// ─── Helper: extract & verify token from request ─────────────────────────────

async function getAuthUser(req: NextRequest) {
  const token =
    req.cookies.get('auth_token')?.value ??
    req.headers.get('authorization')?.replace('Bearer ', '');

  if (!token) return null;

  const payload = await verifyJwt(token);
  if (!payload) return null;

  const user = db
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(Number(payload.sub)) as UserRow | undefined;

  return user ?? null;
}

// ─── GET /api/auth/me ────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const user = await getAuthUser(req);

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  return NextResponse.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar_url: user.avatar_url,
      is_verified: Boolean(user.is_verified),
      created_at: user.created_at,
    },
  });
}

// ─── POST /api/auth/me — Update profile ──────────────────────────────────────

export async function POST(req: NextRequest) {
  const user = await getAuthUser(req);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const body = await req.json();
  const { name, avatar_url } = body as { name?: string; avatar_url?: string };

  const updates: string[] = [];
  const params: (string | number)[] = [];

  if (name && name.trim().length >= 2) {
    updates.push('name = ?');
    params.push(name.trim());
  }

  if (avatar_url !== undefined) {
    updates.push('avatar_url = ?');
    params.push(avatar_url);
  }

  if (updates.length === 0) {
    return NextResponse.json({ error: 'Nothing to update.' }, { status: 400 });
  }

  updates.push("updated_at = datetime('now')");
  params.push(user.id);

  db.prepare(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`).run(
    ...params
  );

  const updated = db
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(user.id) as UserRow;

  return NextResponse.json({
    success: true,
    user: {
      id: updated.id,
      name: updated.name,
      email: updated.email,
      role: updated.role,
      avatar_url: updated.avatar_url,
    },
  });
}

// ─── DELETE /api/auth/me — Logout ────────────────────────────────────────────

export async function DELETE(req: NextRequest) {
  const response = NextResponse.json({ success: true, message: 'Logged out.' });

  response.cookies.set('auth_token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0, // expire immediately
  });

  return response;
}
