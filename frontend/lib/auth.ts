import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE } from "@/lib/auth-cookie";
import { ensureSeeded, getDb } from "@/lib/db";
import { verifyPassword } from "@/lib/password";

export type UserRole = "student" | "teacher" | "admin";

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  locale: string;
  emailVerified: boolean;
  createdAt: string;
}

const REMEMBER_DAYS = 30;
const SESSION_DAYS = 1;

/**
 * `Secure` cookies are only effective over HTTPS. When the app is served over
 * plain HTTP (local `next start`, LAN preview) the flag is dropped so sessions
 * still work. Production deployments use an https `NEXT_PUBLIC_SITE_URL`.
 */
function secureCookieEnabled(): boolean {
  const site = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "";
  if (site.startsWith("https://")) return true;
  if (site.startsWith("http://")) return false;
  return process.env.NODE_ENV === "production";
}

function toSessionUser(row: Record<string, unknown>): SessionUser {
  return {
    id: String(row.id),
    email: String(row.email),
    name: String(row.name),
    role: String(row.role) as UserRole,
    locale: String(row.locale),
    emailVerified: Number(row.email_verified) === 1,
    createdAt: String(row.created_at),
  };
}

export async function createSession(userId: string, remember: boolean): Promise<void> {
  await ensureSeeded();
  const db = getDb();
  const now = Date.now();
  const days = remember ? REMEMBER_DAYS : SESSION_DAYS;
  const id = randomBytes(32).toString("base64url");

  db.prepare("INSERT INTO sessions (id, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)").run(
    id,
    userId,
    new Date(now).toISOString(),
    new Date(now + days * 86_400_000).toISOString(),
  );

  const store = await cookies();
  store.set({
    name: SESSION_COOKIE,
    value: id,
    httpOnly: true,
    sameSite: "lax",
    secure: secureCookieEnabled(),
    path: "/",
    ...(remember ? { maxAge: days * 86_400 } : {}),
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;

  if (token) {
    await ensureSeeded();
    getDb().prepare("DELETE FROM sessions WHERE id = ?").run(token);
  }

  store.delete(SESSION_COOKIE);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  await ensureSeeded();
  const db = getDb();
  const row = db
    .prepare(
      `SELECT s.expires_at AS session_expires_at, u.*
       FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.id = ?`,
    )
    .get(token) as Record<string, unknown> | undefined;

  if (!row) return null;

  if (new Date(String(row.session_expires_at)).getTime() <= Date.now()) {
    db.prepare("DELETE FROM sessions WHERE id = ?").run(token);
    return null;
  }

  return toSessionUser(row);
}

export async function requireUser(locale: string): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) {
    redirect(`/${locale}/login?next=${encodeURIComponent(`/${locale}/dashboard`)}`);
  }
  return user;
}

export async function authenticate(email: string, password: string): Promise<SessionUser | null> {
  await ensureSeeded();
  const row = getDb()
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(email.trim().toLowerCase()) as Record<string, unknown> | undefined;

  if (!row) return null;

  const ok = await verifyPassword(password, String(row.password_hash));
  return ok ? toSessionUser(row) : null;
}

export function isAdmin(user: SessionUser | null): boolean {
  return user?.role === "admin";
}
