"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { queryOne } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { createSession, destroySession } from "@/lib/session";

export type AuthState = { error?: string };

/**
 * Pendaftaran mandiri sengaja tidak disediakan: akun dibuat oleh admin
 * lewat menu Kelola User.
 */
export async function signIn(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email dan password wajib diisi." };
  }

  const user = await queryOne<{
    id: string;
    password_hash: string;
    status: string;
  }>(`select id, password_hash, status from users where lower(email) = $1`, [
    email,
  ]);

  // Pesan error sengaja sama untuk email tidak ada maupun password salah,
  // supaya tidak bisa dipakai menebak email mana yang terdaftar.
  const ok = user ? await verifyPassword(password, user.password_hash) : false;
  if (!user || !ok) {
    return { error: "Email atau password salah." };
  }

  if (user.status === "suspended") {
    return { error: "Akun kamu dinonaktifkan. Hubungi admin." };
  }

  await createSession(user.id);

  revalidatePath("/", "layout");
  redirect(String(formData.get("next") || "/"));
}

export async function signOut() {
  await destroySession();
  revalidatePath("/", "layout");
  redirect("/login");
}
