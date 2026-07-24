import "server-only";
import {
  randomBytes,
  scrypt,
  timingSafeEqual,
  type ScryptOptions,
} from "node:crypto";
import { promisify } from "node:util";

// promisify memilih overload 3-argumen; paksa ke bentuk yang menerima options.
const scryptAsync = promisify(scrypt) as (
  password: string,
  salt: Buffer,
  keylen: number,
  options: ScryptOptions
) => Promise<Buffer>;

const KEYLEN = 64;
const N = 16384; // biaya CPU; ~100ms per hash di VPS kecil

/**
 * Hash password memakai scrypt bawaan Node — tidak perlu dependensi native
 * seperti bcrypt, jadi image Docker tetap ramping.
 * Format tersimpan: scrypt$<N>$<salt-hex>$<hash-hex>
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await scryptAsync(password, salt, KEYLEN, { N });
  return `scrypt$${N}$${salt.toString("hex")}$${hash.toString("hex")}`;
}

export async function verifyPassword(
  password: string,
  stored: string
): Promise<boolean> {
  const [scheme, nStr, saltHex, hashHex] = stored.split("$");
  if (scheme !== "scrypt" || !nStr || !saltHex || !hashHex) return false;

  const expected = Buffer.from(hashHex, "hex");
  const actual = await scryptAsync(
    password,
    Buffer.from(saltHex, "hex"),
    expected.length,
    { N: Number(nStr) }
  );

  // Perbandingan waktu-tetap agar tidak bocor lewat timing attack.
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
