import { getCurrentUser } from "@/lib/auth";
import { queryOne } from "@/lib/db";
import { parseSpeechInput } from "@/lib/tts";
export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    const me = await getCurrentUser();
    if (!me) return Response.json({ error: "Silakan masuk kembali." }, { status: 401 });
    if (request.headers.get("origin") !== new URL(request.url).origin) return Response.json({ error: "Permintaan tidak diizinkan." }, { status: 403 });
    const endpoint = process.env.KOKORO_BASE_URL;
    if (!endpoint) return Response.json({ error: "Suara Kokoro belum tersedia. Pilih suara perangkat." }, { status: 503 });
    const reader = request.body?.getReader();
    if (!reader) return Response.json({ error: "Teks wajib diisi." }, { status: 400 });
    const chunks: Uint8Array[] = []; let size = 0;
    while (true) {
      const { done, value } = await reader.read(); if (done) break;
      size += value.length;
      if (size > 8192) { await reader.cancel(); return Response.json({ error: "Teks terlalu panjang." }, { status: 413 }); }
      chunks.push(value);
    }
    let body;
    try { body = JSON.parse(Buffer.concat(chunks).toString()); } catch { return Response.json({ error: "Format tidak valid." }, { status: 400 }); }
    const payload = parseSpeechInput(body);
    if (!payload) return Response.json({ error: "Periksa teks (maksimal 1.000 karakter), suara, dan kecepatan." }, { status: 400 });
    const limit = await queryOne<{ attempts: number }>(
      `insert into login_limits (key_hash, attempts, expires_at) values ($1, 1, now() + interval '1 minute')
       on conflict (key_hash) do update set
       attempts = case when login_limits.expires_at <= now() then 1 else least(login_limits.attempts + 1, 1000000) end,
       expires_at = case when login_limits.expires_at <= now() then now() + interval '1 minute' else login_limits.expires_at end returning attempts`, [`tts:${me.id}`]);
    if (!limit || limit.attempts > 5) return Response.json({ error: "Batas 5 audio per menit tercapai. Coba sebentar lagi." }, { status: 429, headers: { "Retry-After": "60" } });
    const upstream = await fetch(`${endpoint.replace(/\/$/, "")}/audio/speech`, {
      method: "POST", headers: { "Content-Type": "application/json", ...(process.env.KOKORO_API_KEY ? { Authorization: `Bearer ${process.env.KOKORO_API_KEY}` } : {}) },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(90000), cache: "no-store", redirect: "error",
    });
    if (!upstream.ok || !upstream.headers.get("content-type")?.startsWith("audio/")) {
      await upstream.body?.cancel();
      return Response.json({ error: "Kokoro belum siap. Coba lagi atau pilih suara perangkat." }, { status: 502 });
    }
    return new Response(upstream.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store", "Content-Disposition": 'attachment; filename="podcast-bahasa.mp3"' } });
  } catch { return Response.json({ error: "Audio belum dapat dibuat. Coba lagi atau pilih suara perangkat." }, { status: 503 }); }
}
