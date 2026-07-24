import "server-only";
import { redirect } from "next/navigation";
import { getSessionUser, type SessionUser } from "@/lib/session";

export type Role = "admin" | "student";
export type Status = "active" | "suspended";
export type CurrentUser = SessionUser;

/** Profil user yang sedang login, atau null bila tidak ada sesi. */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  return getSessionUser();
}

/**
 * Untuk page/layout yang mensyaratkan login.
 *
 * Layout dan page dirender PARALEL di Next.js, jadi redirect di layout tidak
 * mencegah page ikut berjalan. Karena itu setiap page wajib memakai ini,
 * bukan `me!` — kalau tidak, sesi yang kedaluwarsa membuat page crash
 * ("Cannot read properties of null") sebelum redirect layout sempat berlaku.
 */
export async function requireUser(): Promise<CurrentUser> {
  const me = await getCurrentUser();
  if (!me) redirect("/login");
  return me;
}

/**
 * Dipakai setiap server action milik admin. Jangan pernah mengandalkan UI
 * yang menyembunyikan tombol — peran selalu dicek ulang di server.
 */
export async function requireAdmin(): Promise<
  { me: CurrentUser; error: null } | { me: null; error: string }
> {
  const me = await getCurrentUser();
  if (!me || me.role !== "admin" || me.status !== "active") {
    return { me: null, error: "Akses ditolak: khusus admin." };
  }
  return { me, error: null };
}
