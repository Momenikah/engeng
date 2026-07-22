/**
 * Menjalankan db/schema.sql pada DATABASE_URL.
 * Idempoten — aman dijalankan berkali-kali (semua CREATE pakai IF NOT EXISTS).
 *
 *   npm run db:migrate
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Muat .env.local / .env tanpa dependensi tambahan.
for (const file of [".env.local", ".env"]) {
  try {
    for (const line of readFileSync(resolve(root, file), "utf8").split("\n")) {
      const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/i);
      if (m && !process.env[m[1]]) {
        process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
      }
    }
  } catch {
    // berkas tidak ada — tidak apa-apa (mis. di dalam container)
  }
}

if (!process.env.DATABASE_URL) {
  console.error("✗ DATABASE_URL belum diisi (cek .env.local).");
  process.exit(1);
}

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.DATABASE_SSL === "true"
      ? { rejectUnauthorized: false }
      : undefined,
});

const sql = readFileSync(resolve(root, "db/schema.sql"), "utf8");

try {
  await client.connect();
  await client.query(sql);
  const { rows } = await client.query(
    `select table_name from information_schema.tables
      where table_schema = 'public' order by table_name`
  );
  console.log("✓ Migrasi selesai. Tabel:", rows.map((r) => r.table_name).join(", "));
} catch (e) {
  console.error("✗ Migrasi gagal:", e.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
