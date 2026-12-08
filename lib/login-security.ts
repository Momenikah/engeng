import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { queryOne } from "@/lib/db";

export function safeLoginDestination(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/") || /[\\\s\x00-\x1f]/.test(value)) return "/";
  try {
    const url = new URL(value, "https://local.invalid");
    if (url.origin !== "https://local.invalid" || url.pathname.startsWith("/login")) return "/";
    return url.pathname + url.search + url.hash;
  } catch { return "/"; }
}

/** Atomic fixed-window counters shared across application instances. */
export async function allowLoginAttempt(email: string): Promise<boolean> {
  const keys: [string, number][] = [[`account:${email}`, 5]];
  // Enable only behind a proxy that overwrites X-Real-IP; never trust arbitrary forwarded headers.
  if (process.env.TRUST_PROXY_IP === "true") {
    const ip = (await headers()).get("x-real-ip");
    if (ip) keys.push([`ip:${ip}`, 30]);
  }
  let allowed = true;
  for (const [key, limit] of keys) {
    const row = await queryOne<{ attempts: number }>(
      `insert into login_limits (key_hash, attempts, expires_at)
       values ($1, 1, now() + interval '15 minutes')
       on conflict (key_hash) do update set
         attempts = case when login_limits.expires_at <= now() then 1 else least(login_limits.attempts + 1, 1000000) end,
         expires_at = case when login_limits.expires_at <= now() then now() + interval '15 minutes' else login_limits.expires_at end
       returning attempts`, [createHash("sha256").update(key).digest("hex")]);
    if (!row || row.attempts > limit) allowed = false;
  }
  return allowed;
}
