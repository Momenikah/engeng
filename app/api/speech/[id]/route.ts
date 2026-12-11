import { readFile, unlink } from 'node:fs/promises';
import { getCurrentUser } from '@/lib/auth';
import { queryOne, query } from '@/lib/db';
import { audioPath } from '@/lib/audio-storage';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
type Params = { params: Promise<{ id: string }> };
async function access(id: string) {
  const me = await getCurrentUser();
  if (!me) return { error: Response.json({ error: 'Silakan masuk kembali.' }, { status: 401 }) };
  try { audioPath(id); } catch { return { error: new Response(null, { status: 404 }) }; }
  const audio = await queryOne<{ owner_id: string; shared: boolean }>('select owner_id, shared from learning_audio where id=$1 and (owner_id=$2 or shared=true)', [id, me.id]);
  if (!audio) return { error: new Response(null, { status: 404 }) };
  return { me, audio };
}
export async function GET(request: Request, { params }: Params) {
  const { id } = await params;
  const result = await access(id);
  if (result.error) return result.error;
  let bytes: Buffer;
  try { bytes = await readFile(audioPath(id)); } catch { return Response.json({ error: 'Berkas audio tidak ditemukan.' }, { status: 404 }); }
  const headers: Record<string, string> = { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'private, no-store', 'Accept-Ranges': 'bytes', 'Content-Disposition': `${new URL(request.url).searchParams.has('download') ? 'attachment' : 'inline'}; filename="belajar-${id}.mp3"` };
  const range = request.headers.get('range');
  if (range) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!m || (!m[1] && !m[2])) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${bytes.length}` } });
    const start = m[1] ? Number(m[1]) : Math.max(0, bytes.length - Number(m[2]));
    const end = m[1] && m[2] ? Math.min(Number(m[2]), bytes.length - 1) : bytes.length - 1;
    if (start > end || start >= bytes.length) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${bytes.length}` } });
    return new Response(new Uint8Array(bytes.subarray(start, end + 1)), { status: 206, headers: { ...headers, 'Content-Range': `bytes ${start}-${end}/${bytes.length}`, 'Content-Length': String(end - start + 1) } });
  }
  return new Response(new Uint8Array(bytes), { headers: { ...headers, 'Content-Length': String(bytes.length) } });
}
export async function DELETE(request: Request, { params }: Params) {
  if (request.headers.get('origin') !== new URL(request.url).origin) return new Response(null, { status: 403 });
  const { id } = await params;
  const result = await access(id);
  if (result.error) return result.error;
  if (result.audio!.owner_id !== result.me!.id) return new Response(null, { status: 403 });
  try { await unlink(audioPath(id)); } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') return Response.json({ error: 'Audio belum dapat dihapus.' }, { status: 503 }); }
  await query('delete from learning_audio where id=$1 and owner_id=$2', [id, result.me!.id]);
  return new Response(null, { status: 204 });
}
