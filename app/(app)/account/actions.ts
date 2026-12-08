"use server";
import { pool } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/password";
import { allowLoginAttempt } from "@/lib/login-security";
import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/lib/session";
import { redirect } from "next/navigation";

export async function changePassword(_state: { error?: string }, form: FormData): Promise<{ error?: string }> {
  const me = await requireUser();
  const current = String(form.get("current") ?? "");
  const password = String(form.get("password") ?? "");
  if (password.length < 12 || password.length > 128) return { error: "Gunakan password sepanjang 12–128 karakter." };
  if (password !== form.get("confirmation")) return { error: "Konfirmasi password tidak cocok." };
  if (password === current) return { error: "Password baru harus berbeda dari password lama." };
  try {
    if (!(await allowLoginAttempt(me.email))) return { error: "Terlalu banyak percobaan. Coba lagi dalam 15 menit." };
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const { rows } = await client.query("select password_hash from users where id = $1 and status = 'active' for update", [me.id]);
      if (!rows[0] || !(await verifyPassword(current, rows[0].password_hash))) {
        await client.query("ROLLBACK");
        return { error: "Password lama tidak sesuai." };
      }
      await client.query("update users set password_hash = $1 where id = $2", [await hashPassword(password), me.id]);
      await client.query("delete from sessions where user_id = $1", [me.id]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally { client.release(); }
  } catch { return { error: "Layanan sedang bermasalah. Silakan coba lagi." }; }
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/login?passwordChanged=1");
}
