import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { query, queryOne } from "@/lib/db";

export const SESSION_COOKIE = "englishlab_session";
const SESSION_DAYS = 1;
const REMEMBERED_SESSION_DAYS = 30;

/**
 * Token acak dikirim ke browser; yang disimpan di database hanya hash-nya.
 * Jadi bocornya isi tabel sessions tidak cukup untuk membajak akun.
 */
const hashToken = (token: string) =>
  createHash("sha256").update(token).digest("hex");

export async function createSession(userId: string, rememberMe = false): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const days = rememberMe ? REMEMBERED_SESSION_DAYS : SESSION_DAYS;
  const expiresAt = new Date(Date.now() + days * 86_400_000);

  await query(
    `insert into sessions (token_hash, user_id, expires_at)
     values ($1, $2, $3)`,
    [hashToken(token), userId, expiresAt]
  );

  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    ...(rememberMe ? { expires: expiresAt } : {}),
  });
}

export type SessionUser = {
  id: string;
  email: string;
  fullName: string;
  role: "admin" | "student";
  status: "active" | "suspended";
};

/** User dari cookie sesi, atau null bila tidak ada / kedaluwarsa. */
export async function getSessionUser(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const row = await queryOne<{
    id: string;
    email: string;
    full_name: string;
    role: "admin" | "student";
    status: "active" | "suspended";
  }>(
    `select u.id, u.email, u.full_name, u.role, u.status
       from sessions s
       join users u on u.id = s.user_id
      where s.token_hash = $1
        and s.expires_at > now()
        and u.status = 'active'`,
    [hashToken(token)]
  );

  if (!row) return null;

  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name || row.email,
    role: row.role,
    status: row.status,
  };
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;

  if (token) {
    await query(`delete from sessions where token_hash = $1`, [
      hashToken(token),
    ]);
  }
  store.delete(SESSION_COOKIE);
}

/** Cabut semua sesi seorang user — dipakai saat akun dinonaktifkan/dihapus. */
export async function revokeAllSessions(userId: string): Promise<void> {
  await query(`delete from sessions where user_id = $1`, [userId]);
}
