export const SPEECH_LANGUAGES = [
  { code: 'en', label: 'Inggris', sample: 'Hello! I would like to practice speaking English.' },
  { code: 'zh', label: 'Mandarin', sample: '你好！我想练习说中文。' },
  { code: 'ja', label: 'Jepang', sample: 'こんにちは。日本語を話す練習をしたいです。' },
  { code: 'ar', label: 'Arab', sample: 'مرحبًا! أريد أن أتدرب على التحدث باللغة العربية.' },
  { code: 'de', label: 'Jerman', sample: 'Guten Tag! Ich möchte Deutsch lernen.' },
  { code: 'nl', label: 'Belanda', sample: 'Goedemorgen! Ik wil graag Nederlands leren.' },
  { code: 'tr', label: 'Turki', sample: 'Merhaba! Türkçe öğrenmek istiyorum.' },
  { code: 'ko', label: 'Korea', sample: '안녕하세요! 한국어 말하기를 연습하고 싶어요.' },
] as const;
export type SpeechLanguage = typeof SPEECH_LANGUAGES[number]['code'];
export type SavedSpeech = { id: string; title: string; text: string; language: SpeechLanguage; voice: string; speed: number; shared: boolean; owner_id: string; context: string; created_at: string };
export function parseSavedSpeech(value: unknown) {
  if (!value || typeof value !== 'object') return null;
  const v = value as Record<string, unknown>;
  if (typeof v.text !== 'string' || !v.text.trim() || v.text.length > 1000 ||
      typeof v.title !== 'string' || !v.title.trim() || v.title.length > 120 ||
      !SPEECH_LANGUAGES.some(l => l.code === v.language) ||
      typeof v.voice !== 'string' || !v.voice.trim() || v.voice.length > 160 ||
      typeof v.speed !== 'number' || !Number.isFinite(v.speed) || v.speed < 0.5 || v.speed > 1.5 ||
      typeof v.shared !== 'boolean' || typeof v.context !== 'string' || v.context.length > 200) return null;
  return { text: v.text.trim(), title: v.title.trim(), language: v.language as SpeechLanguage, voice: v.voice.trim(), speed: v.speed, shared: v.shared, context: v.context.trim() };
}
