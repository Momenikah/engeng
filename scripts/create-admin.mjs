/**
 * Membuat (atau menaikkan) satu akun admin. Ini cara membuat admin PERTAMA,
 * karena aplikasi tidak menyediakan pendaftaran mandiri.
 *
 *   npm run create-admin -- admin@sekolah.sch.id "Nama Admin" [password]
 *
 * Jika password tidak diberikan, dibuatkan acak dan ditampilkan sekali.
 * Jika email sudah ada, perannya dinaikkan jadi admin dan password diganti.
 */
import { readFileSync } from "node:fs";
import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const scryptAsync = promisify(scrypt);
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

for (const file of [".env.local", ".env"]) {
  try {
    for (const line of readFileSync(resolve(root, file), "utf8").split("\n")) {
      const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/i);
      if (m && !process.env[m[1]]) {
        process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
      }
    }
  } catch {
    // berkas tidak ada
  }
}

const [email, fullName, passwordArg] = process.argv.slice(2);

if (!email) {
  console.error(
    'Pakai: npm run create-admin -- admin@sekolah.sch.id "Nama Admin" [password]'
  );
  process.exit(1);
}

// Hindari karakter ambigu (O/0, l/1) agar password mudah dibacakan.
const CHARS = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
const password =
  passwordArg ||
  Array.from(
    randomBytes(12),
    (b) => CHARS[b % CHARS.length]
  ).join("");

if (password.length < 6) {
  console.error("✗ Password minimal 6 karakter.");
  process.exit(1);
}

// Format hash harus sama persis dengan lib/password.ts
const N = 16384;
const salt = randomBytes(16);
const hash = await scryptAsync(password, salt, 64, { N });
const passwordHash = `scrypt$${N}$${salt.toString("hex")}$${hash.toString("hex")}`;

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.DATABASE_SSL === "true"
      ? { rejectUnauthorized: false }
      : undefined,
});

try {
  await client.connect();
  const { rows } = await client.query(
    `insert into users (email, full_name, password_hash, role, status)
     values ($1, $2, $3, 'admin', 'active')
     on conflict (email) do update
       set role = 'admin',
           status = 'active',
           password_hash = excluded.password_hash,
           full_name = coalesce(nullif(excluded.full_name, ''), users.full_name)
     returning id, email, role`,
    [email.trim().toLowerCase(), (fullName ?? "").trim(), passwordHash]
  );

  console.log("\n✓ Admin siap dipakai");
  console.log("  Email    :", rows[0].email);
  console.log("  Password :", password);
  console.log("\n  Ganti password ini setelah login pertama.\n");
} catch (e) {
  console.error("✗ Gagal:", e.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
