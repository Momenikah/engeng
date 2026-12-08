export const TTS_MAX_TEXT = 1000;
export const KOKORO_VOICES = [
  { id: "af_heart", label: "Heart · Inggris AS" },
  { id: "am_michael", label: "Michael · Inggris AS" },
  { id: "bf_emma", label: "Emma · Inggris UK" },
  { id: "jf_alpha", label: "Alpha · Jepang" },
  { id: "zf_xiaobei", label: "Xiaobei · Mandarin" },
] as const;
export function parseSpeechInput(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const { text, voice, speed } = value as Record<string, unknown>;
  if (typeof text !== "string" || !text.trim() || text.length > TTS_MAX_TEXT ||
      !KOKORO_VOICES.some(v => v.id === voice) || typeof speed !== "number" ||
      !Number.isFinite(speed) || speed < 0.5 || speed > 1.5) return null;
  return { input: text.trim(), voice: voice as string, speed, model: "kokoro", response_format: "mp3" };
}
