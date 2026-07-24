import "server-only";
import { Pool } from "pg";

/**
 * Satu pool per proses. Di dev, Next me-reload modul tiap perubahan berkas —
 * simpan di globalThis agar koneksi tidak menumpuk sampai Postgres menolak.
 */
const globalForDb = globalThis as unknown as { pool?: Pool };

export const pool =
  globalForDb.pool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30_000,
    // VPS umumnya Postgres lokal tanpa TLS; aktifkan bila DB di host lain.
    ssl:
      process.env.DATABASE_SSL === "true"
        ? { rejectUnauthorized: false }
        : undefined,
  });

if (process.env.NODE_ENV !== "production") globalForDb.pool = pool;

export async function query<T extends Record<string, unknown>>(
  text: string,
  params: unknown[] = []
): Promise<T[]> {
  const res = await pool.query(text, params);
  return res.rows as T[];
}

/** Baris pertama, atau null. */
export async function queryOne<T extends Record<string, unknown>>(
  text: string,
  params: unknown[] = []
): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] ?? null;
}
