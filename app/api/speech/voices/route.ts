import { getCurrentUser } from '@/lib/auth';
import { SpeechError, voiceOptions } from '@/lib/voicestudio';
export const dynamic = 'force-dynamic';
export async function GET() {
  const me = await getCurrentUser();
  if (!me) return Response.json({ error: 'Silakan masuk kembali.' }, { status: 401 });
  if (me.role !== 'admin') return Response.json({ error: 'Khusus admin.' }, { status: 403 });
  try { return Response.json({ voices: await voiceOptions() }); }
  catch (e) { return Response.json({ error: e instanceof SpeechError ? e.message : 'Tidak dapat memuat suara.' }, { status: 503 }); }
}
