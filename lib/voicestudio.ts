import 'server-only';
export class SpeechError extends Error {
  constructor(message: string, public status = 503) { super(message); }
}
export async function voiceStudio(path: string, init: RequestInit = {}) {
  const base = process.env.VOICESTUDIO_BASE_URL;
  if (!base) throw new SpeechError('VoiceStudio belum dikonfigurasi.');
  try {
    const response = await fetch(`${base.replace(/\/$/, '')}${path}`, {
      ...init, headers: { 'Content-Type': 'application/json', ...(process.env.VOICESTUDIO_API_KEY ? { Authorization: `Bearer ${process.env.VOICESTUDIO_API_KEY}` } : {}), ...init.headers },
      signal: AbortSignal.timeout(path === '/audio/speech' ? 300000 : 8000), cache: 'no-store', redirect: 'error',
    });
    if (!response.ok) {
      await response.body?.cancel();
      if (response.status === 401 || response.status === 403) throw new SpeechError('Kunci API VoiceStudio belum sesuai. Hubungi admin.');
      throw new SpeechError('VoiceStudio belum dapat melayani permintaan. Periksa runtime, model, dan bahasa di aplikasi VoiceStudio.', 502);
    }
    return response;
  } catch (error) {
    if (error instanceof SpeechError) throw error;
    throw new SpeechError('VoiceStudio tidak terhubung atau melewati batas waktu. Buka aplikasinya dan selesaikan setup runtime/model.');
  }
}
export async function voiceOptions() {
  const data = await (await voiceStudio('/audio/voices')).json();
  const voices: { id: string; name: string; language?: string }[] = [{ id: 'default', name: 'Suara bawaan model' }];
  for (const v of data.voices ?? []) {
    if (v.type === 'profile' && typeof v.voice_id === 'string' && typeof v.name === 'string') voices.push({ id: v.voice_id, name: v.name, language: v.language });
  }
  return voices;
}
export async function readLimitedBody(request: { body: ReadableStream<Uint8Array> | null }, maxBytes: number) {
  const reader = request.body?.getReader();
  if (!reader) throw new SpeechError('Data wajib diisi.', 400);
  const chunks: Uint8Array[] = []; let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read(); if (done) break;
      size += value.length;
      if (size > maxBytes) throw new SpeechError('Data terlalu besar.', 413);
      chunks.push(value);
    }
    return Buffer.concat(chunks);
  } finally { await reader.cancel().catch(() => {}); }
}
