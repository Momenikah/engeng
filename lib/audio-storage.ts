import 'server-only';
import { resolve, join } from 'node:path';
export const audioDirectory = () => resolve(process.env.AUDIO_STORAGE_DIR || './data/audio');
export const audioPath = (id: string) => {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) throw Error('Invalid audio ID');
  return join(audioDirectory(), `${id}.mp3`);
};
