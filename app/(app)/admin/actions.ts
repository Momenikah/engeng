"use server";

import { revalidatePath } from "next/cache";
import { query, queryOne } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { revokeAllSessions } from "@/lib/session";
import { requireAdmin } from "@/lib/auth";

export type ActionState = { error?: string; message?: string };

function done(message: string): ActionState {
  revalidatePath("/admin");
  return { message };
}

export async function createUser(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const { error: guard } = await requireAdmin();
  if (guard) return { error: guard };

  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");
  const fullName = String(formData.get("full_name") ?? "").trim();
  const role = String(formData.get("role") ?? "student");

  if (!email) return { error: "Email wajib diisi." };
  if (password.length < 6) return { error: "Password minimal 6 karakter." };
  if (role !== "admin" && role !== "student")
    return { error: "Peran tidak valid." };

  const exists = await queryOne(
    `select 1 as ok from users where lower(email) = $1`,
    [email]
  );
  if (exists) return { error: `Email ${email} sudah terdaftar.` };

  await query(
    `insert into users (email, full_name, password_hash, role)
     values ($1, $2, $3, $4)`,
    [email, fullName || email.split("@")[0], await hashPassword(password), role]
  );

  return done(`User ${email} dibuat sebagai ${role}.`);
}

export async function setRole(
  userId: string,
  role: "admin" | "student"
): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth.me) return { error: auth.error };
  const me = auth.me;

  if (userId === me.id) {
    return { error: "Kamu tidak bisa mengubah peranmu sendiri." };
  }

  // Jangan sampai sistem kehilangan admin terakhir.
  if (role === "student") {
    const row = await queryOne<{ count: string }>(
      `select count(*)::text as count
         from users
        where role = 'admin' and status = 'active'`
    );
    if (Number(row?.count ?? 0) <= 1) {
      return { error: "Tidak bisa menurunkan admin terakhir." };
    }
  }

  await query(`update users set role = $1 where id = $2`, [role, userId]);
  return done(`Peran diubah menjadi ${role}.`);
}

export async function setStatus(
  userId: string,
  status: "active" | "suspended"
): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth.me) return { error: auth.error };
  const me = auth.me;

  if (userId === me.id) {
    return { error: "Kamu tidak bisa menonaktifkan akunmu sendiri." };
  }

  await query(`update users set status = $1 where id = $2`, [status, userId]);

  // Cabut sesi aktifnya supaya suspend langsung berlaku, bukan menunggu
  // cookie-nya kedaluwarsa sendiri.
  if (status === "suspended") await revokeAllSessions(userId);

  return done(
    status === "suspended" ? "Akun dinonaktifkan." : "Akun diaktifkan kembali."
  );
}

export async function resetPassword(
  userId: string,
  password: string
): Promise<ActionState> {
  const { error: guard } = await requireAdmin();
  if (guard) return { error: guard };

  if (password.length < 6) return { error: "Password minimal 6 karakter." };

  await query(`update users set password_hash = $1 where id = $2`, [
    await hashPassword(password),
    userId,
  ]);

  // Password lama tidak boleh tetap "hidup" lewat sesi yang sudah terbuka.
  await revokeAllSessions(userId);

  return done("Password berhasil diganti. Sesi lama user dicabut.");
}

export async function deleteUser(userId: string): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth.me) return { error: auth.error };
  const me = auth.me;

  if (userId === me.id) {
    return { error: "Kamu tidak bisa menghapus akunmu sendiri." };
  }

  // sessions & attempts ikut terhapus lewat ON DELETE CASCADE.
  await query(`delete from users where id = $1`, [userId]);

  return done("User dihapus beserta riwayat nilainya.");
}

