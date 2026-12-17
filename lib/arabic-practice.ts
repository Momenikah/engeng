// Ignore optional vocalization, elongation and punctuation, but preserve hamza and letters.
export function normalizeArabicDictation(text: string) {
  return text
    .normalize("NFC")
    .replace(/[\u0640\u064b-\u0652\u0670\u200e\u200f\u061c]/gu, "")
    .replace(/\p{P}/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}
