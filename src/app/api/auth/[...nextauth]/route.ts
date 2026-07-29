/**
 * NextAuth.js configuration
 * Supports: Google OAuth + Email/Password (Credentials)
 */

import NextAuth, { type NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import db, { UserRow } from '@/lib/db';
import { verifyPassword } from '@/lib/auth';
import { SQLiteAdapter } from '@/lib/sqliteAdapter';

export const authOptions: NextAuthOptions = {
  adapter: SQLiteAdapter(),

  providers: [
    // ── Google OAuth ────────────────────────────────────────────────────────
    GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    // ── Email + Password ────────────────────────────────────────────────────
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email:    { label: 'Email',    type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = db
          .prepare('SELECT * FROM users WHERE email = ?')
          .get(credentials.email.toLowerCase()) as UserRow | undefined;

        if (!user || !user.password_hash) return null;

        const valid = await verifyPassword(credentials.password, user.password_hash);
        if (!valid) return null;

        return {
          id:    String(user.id),
          name:  user.name,
          email: user.email,
          image: user.avatar_url,
          role:  user.role,
        };
      },
    }),
  ],

  // Use JWT strategy for Credentials (adapter handles Google sessions)
  session: { strategy: 'jwt' },

  callbacks: {
    async jwt({ token, user, account }) {
      // On first sign-in, persist extra fields into the token
      if (user) {
        token.id   = user.id;
        // @ts-expect-error – custom field
        token.role = (user as { role?: string }).role ?? 'user';
      }
      // For Google OAuth, fetch the DB role on each sign-in
      if (account?.provider === 'google' && token.email) {
        const row = db
          .prepare('SELECT id, role FROM users WHERE email = ?')
          .get(token.email) as { id: number; role: string } | undefined;
        if (row) {
          token.id   = String(row.id);
          token.role = row.role;
        }
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        // @ts-expect-error – extend session type
        session.user.id   = token.id as string;
        // @ts-expect-error – extend session type
        session.user.role = token.role as string;
      }
      return session;
    },
  },

  pages: {
    signIn: '/signin',        // custom sign-in page
    error:  '/signin',        // redirect auth errors to sign-in
  },

  secret: process.env.NEXTAUTH_SECRET ?? 'omnimind-nextauth-secret-change-in-prod',
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
