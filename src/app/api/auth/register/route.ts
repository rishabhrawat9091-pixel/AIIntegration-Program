/**
 * POST /api/auth/register
 * Creates a new user account.
 */

import { NextRequest, NextResponse } from 'next/server';
import db, { UserRow } from '@/lib/db';
import { hashPassword, signJwt } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, password } = body as {
      name?: string;
      email?: string;
      password?: string;
    };

    // ── Validation ─────────────────────────────────────────────────────────
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { error: 'Name must be at least 2 characters.' },
        { status: 400 }
      );
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'A valid email address is required.' },
        { status: 400 }
      );
    }

    if (!password || password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters.' },
        { status: 400 }
      );
    }

    // ── Check for existing account ─────────────────────────────────────────
    const existing = db
      .prepare('SELECT id FROM users WHERE email = ?')
      .get(email.toLowerCase()) as UserRow | undefined;

    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    // ── Hash password & insert user ────────────────────────────────────────
    const passwordHash = await hashPassword(password);

    const result = db
      .prepare(
        `INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)`
      )
      .run(name.trim(), email.toLowerCase(), passwordHash);

    const userId = result.lastInsertRowid as number;

    // ── Issue JWT ──────────────────────────────────────────────────────────
    const token = await signJwt({
      sub: String(userId),
      email: email.toLowerCase(),
      role: 'user',
      name: name.trim(),
    });

    const response = NextResponse.json(
      {
        success: true,
        user: {
          id: userId,
          name: name.trim(),
          email: email.toLowerCase(),
          role: 'user',
        },
      },
      { status: 201 }
    );

    // Set HttpOnly cookie
    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (err) {
    console.error('[Register Error]', err);
    return NextResponse.json(
      { error: 'Internal server error. Please try again.' },
      { status: 500 }
    );
  }
}
