import type { PoolClient } from 'pg';
import { randomUUID } from 'node:crypto';
import { mkdir, writeFile, unlink } from 'node:fs/promises';
import { getCurrentUser } from '@/lib/auth';
import { pool, query, queryOne } from '@/lib/db';
import { audioDirectory, audioPath } from '@/lib/audio-storage';
import { parseSavedSpeech } from '@/lib/speech-input';
import { SpeechError, voiceOptions, voiceStudio, readLimitedBody } from '@/lib/voicestudio';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET() {
  const me = await getCurrentUser();
  if (!me) return Response.json({ error: 'Silakan masuk kembali.' }, { status: 401 });
  const audio = await query('select id, owner_id, title, text, language, voice, speed, shared, context, created_at from learning_audio where owner_id=$1 or shared=true order by created_at desc limit 200', [me.id]);
  return Response.json({ audio }, { headers: { 'Cache-Control': 'private, no-store' } });
}
export async function POST(request: Request) {
  const me = await getCurrentUser();
  if (!me) return Response.json({ error: 'Silakan masuk kembali.' }, { status: 401 });
  if (request.headers.get('origin') !== new URL(request.url).origin) return Response.json({ error: 'Permintaan tidak diizinkan.' }, { status: 403 });
  // Pembuatan audio VoiceStudio kini khusus admin (bahan listening untuk ujian online).
  if (me.role !== 'admin' || me.status !== 'active') return Response.json({ error: 'Pembuatan audio khusus admin.' }, { status: 403 });
  let client: PoolClient | undefined;
  let locked = false;
  try {
    let body;
    try { body = JSON.parse((await readLimitedBody(request, 16384)).toString()); }
    catch (e) { if (e instanceof SpeechError) throw e; throw new SpeechError('Format data tidak valid.', 400); }
    const input = parseSavedSpeech(body);
    if (!input) throw new SpeechError('Periksa judul, teks (maks. 1.000 karakter), bahasa, suara, dan kecepatan.', 400);
    if (input.shared && me.role !== 'admin') throw new SpeechError('Hanya admin yang dapat membagikan audio.', 403);
    const limit = await queryOne<{ attempts: number }>(`insert into login_limits(key_hash, attempts, expires_at) values ($1,1,now()+interval '1 minute') on conflict(key_hash) do update set attempts=case when login_limits.expires_at<=now() then 1 else least(login_limits.attempts+1,1000000) end, expires_at=case when login_limits.expires_at<=now() then now()+interval '1 minute' else login_limits.expires_at end returning attempts`, [`speech:${me.id}`]);
    if (!limit || limit.attempts > 5) throw new SpeechError('Maksimal 5 permintaan per menit. Coba lagi nanti.', 429);
    client = await pool.connect();
    locked = (await client.query('select pg_try_advisory_lock(836401) as locked')).rows[0].locked;
    if (!locked) throw new SpeechError('Pembuatan audio sedang berjalan. Coba lagi setelah selesai.', 429);
    const quota = await queryOne<{ count: string }>('select count(*) from learning_audio where owner_id=$1', [me.id]);
    if (Number(quota?.count) >= 100) throw new SpeechError('Pustaka penuh (100 audio pribadi). Hapus audio lama terlebih dahulu.', 409);
    const voices = await voiceOptions();
    if (!voices.some(v => v.id === input.voice)) throw new SpeechError('Suara tidak tersedia. Muat ulang daftar suara.', 400);
    const model = process.env.VOICESTUDIO_MODEL || 'omnivoice-gguf';
    const response = await voiceStudio('/audio/speech', { method: 'POST', body: JSON.stringify({ model, input: input.text, voice: input.voice, language: input.language, speed: input.speed, response_format: 'mp3' }) });
    if (!response.headers.get('content-type')?.startsWith('audio/')) { await response.body?.cancel(); throw new SpeechError('VoiceStudio tidak mengembalikan audio.', 502); }
    const bytes = await readLimitedBody(response, 20 * 1024 * 1024);
    if (!bytes.length) throw new SpeechError('VoiceStudio mengembalikan audio kosong.', 502);
    const id = randomUUID();
    await mkdir(audioDirectory(), { recursive: true });
    await writeFile(audioPath(id), bytes, { flag: 'wx', mode: 0o600 });
    try {
      const audio = await queryOne('insert into learning_audio(id,owner_id,title,text,language,voice,model,speed,shared,context) values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) returning id,owner_id,title,text,language,voice,speed,shared,context,created_at', [id, me.id, input.title, input.text, input.language, input.voice, model, input.speed, input.shared, input.context]);
      return Response.json({ audio }, { status: 201 });
    } catch (e) { await unlink(audioPath(id)).catch(() => {}); throw e; }
  } catch (e) {
    return Response.json({ error: e instanceof SpeechError ? e.message : 'Audio belum dapat disimpan. Periksa koneksi dan penyimpanan server.' }, { status: e instanceof SpeechError ? e.status : 503 });
  } finally {
    if (client) { try { if (locked) await client.query('select pg_advisory_unlock(836401)'); } finally { client.release(); } }
  }
}
