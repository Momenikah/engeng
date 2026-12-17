function compact(input: string) {
  return input
    .normalize("NFC")
    .toLowerCase()
    .replace(/[\s\p{P}]/gu, "");
}
function plain(input: string) {
  return input
    .normalize("NFD")
    .replace(/[\u0300\u0301\u0304\u030c]/g, "")
    .normalize("NFC");
}
export function checkMandarin(input: string, answer: string, pinyin: string) {
  const value = compact(input);
  const key = compact(answer);
  if (!value) return false;
  if (/\p{Script=Han}/u.test(value)) {
    // Both third-person pronouns have identical pronunciation.
    return value.replaceAll("她", "他") === key.replaceAll("她", "他");
  }
  const roman = compact(pinyin);
  // Pinyin keyboards commonly use v for ü, a distinct vowel even without tone marks.
  const typed = value.replaceAll("v", "ü");
  return typed === roman || typed === plain(roman);
}
