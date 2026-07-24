import type { Question } from "@/lib/catalog";

/**
 * TOAFL A — Bagian ISTIMA' (menyimak), 10 soal pilihan ganda.
 *
 * Berbeda dari Listening TOEFL yang satu rekaman untuk seluruh Part: di sini
 * TIAP SOAL punya audionya sendiri (lihat Question.audio di lib/catalog.ts).
 * Berkas: public/materials/toafl/testA/audio/istima-{1..10}.mp3, urut sesuai
 * nomor soal.
 *
 * Kunci dibaca dari penanda hijau di lembar aslinya (أ=A, ب=B, ج=C, د=D).
 */

const AR_LETTERS = ["أ", "ب", "ج", "د"];

/** 0-based: أ=0, ب=1, ج=2, د=3. */
const ISTIMA_KEYS: Record<number, number> = {
  1: 1,
  2: 0,
  3: 3,
  4: 2,
  5: 0,
  6: 1,
  7: 0,
  8: 2,
  9: 2,
  10: 3,
};

const keyOf = (n: number) => ISTIMA_KEYS[n] ?? 0;
const explain = (n: number) =>
  n in ISTIMA_KEYS
    ? `Kunci jawaban: ${"ABCD"[ISTIMA_KEYS[n]]} (${AR_LETTERS[ISTIMA_KEYS[n]]}).`
    : "Kunci jawaban belum diisi.";

const audioOf = (n: number) => `/materials/toafl/testA/audio/istima-${n}.mp3`;

export const toaflIstimaDirections =
  "استمع إلى كل نص جيّدا، ثمّ اختر أنسب جواب من الأجوبة الأربعة!\n\n" +
  "Dengarkan tiap rekaman baik-baik, lalu pilih satu jawaban yang paling tepat " +
  "dari empat pilihan. Tiap soal punya rekamannya sendiri dan hanya diputar " +
  "sekali — pastikan siap sebelum menekan tombol putar.";

export const toaflAIstimaQuestions: Question[] = [
  {
    id: "toafl-a-i-1",
    sectionId: "istima",
    audio: audioOf(1),
    prompt: "ماذا يريدُ أن يكون الطالبُ في المستقبل ؟",
    options: [
      "يريد أن يكون طبيبا",
      "يريد أن يكون أستاذا",
      "يريد أن يكون مهندسا",
      "يريد أن يكون موظّفا حكوميّا",
    ],
    correctIndex: keyOf(1),
    points: 1,
    explanation: explain(1),
  },
  {
    id: "toafl-a-i-2",
    sectionId: "istima",
    audio: audioOf(2),
    prompt: "ما الذي يُعتبرُ جميلا عند المتكلّم ؟",
    options: [
      "استخدام وسائل النقل المتنوّعة",
      "السفر إلى خارج البلاد بوسيطة الطائرة",
      "ركوب المسافر الطائرة والقطار",
      "السفر إلى خارج البلاد والتجول فيها",
    ],
    correctIndex: keyOf(2),
    points: 1,
    explanation: explain(2),
  },
  {
    id: "toafl-a-i-3",
    sectionId: "istima",
    audio: audioOf(3),
    prompt: "عما تتحدثُ المتكلمةُ إجمالاً ؟",
    options: [
      "أعمال الناس البارزة",
      "تنظيم الوقت",
      "أعمال لانتفاع الوقت",
      "إضاعة الوقت",
    ],
    correctIndex: keyOf(3),
    points: 1,
    explanation: explain(3),
  },
  {
    id: "toafl-a-i-4",
    sectionId: "istima",
    audio: audioOf(4),
    prompt: "كيف حالُ البيتِ الذي يريده الزائرُ على الأقلّ ؟",
    options: [
      "البيت بغرفتين وصالة وشرفة",
      "البيت في حيّ الجامعة",
      "البيت بغرفتين وصالة",
      "الشقة المناسبة في حيّ الجامعة",
    ],
    correctIndex: keyOf(4),
    points: 1,
    explanation: explain(4),
  },
  {
    id: "toafl-a-i-5",
    sectionId: "istima",
    audio: audioOf(5),
    prompt: "ما نوعُ الملابس التي تريد أن تشتريها البنتُ ؟",
    options: [
      "الفستان والسترة",
      "السترة بطراز خاص",
      "القميص والسترة",
      "الفستان بمقاص كاف",
    ],
    correctIndex: keyOf(5),
    points: 1,
    explanation: explain(5),
  },
  {
    id: "toafl-a-i-6",
    sectionId: "istima",
    audio: audioOf(6),
    prompt: "كيف كان المريضُ ؟",
    options: [
      "تناول المريض الدواء",
      "لم يتناول المريض الدواء",
      "ذهب المريض إلى الطبيب",
      "ما شعر المريض أيّ ألمٍ",
    ],
    correctIndex: keyOf(6),
    points: 1,
    explanation: explain(6),
  },
  {
    id: "toafl-a-i-7",
    sectionId: "istima",
    audio: audioOf(7),
    prompt: "كم وجبةً متناولةً في الغالب ؟",
    options: ["ثلاث وجبات", "وجبتان", "الفطور ، الغذاء ، العشاء", "أربع وجبات"],
    correctIndex: keyOf(7),
    points: 1,
    explanation: explain(7),
  },
  {
    id: "toafl-a-i-8",
    sectionId: "istima",
    audio: audioOf(8),
    prompt: "ما الذي يحبُّه المتحدّثُ من الطعام ؟",
    options: ["السمك واللحم", "الماء الصافي", "السمك والرزّ", "الرز واللحم"],
    correctIndex: keyOf(8),
    points: 1,
    explanation: explain(8),
  },
  {
    id: "toafl-a-i-9",
    sectionId: "istima",
    audio: audioOf(9),
    prompt: "ماذا يُفهمُ من القطعة ؟",
    options: [
      "يعمل المتكلّم الأوّل مهندسا",
      "يعمل المتكلّم الثاني في المستشفى",
      "يعمل المتكلّم الثالث في الشركة",
      "يعمل المتكلّم الرابع طبيبا",
    ],
    correctIndex: keyOf(9),
    points: 1,
    explanation: explain(9),
  },
  {
    id: "toafl-a-i-10",
    sectionId: "istima",
    audio: audioOf(10),
    prompt: "ماذا سيكون الطالبُ الثاني بعدَ الدراسة .........",
    options: ["يكون مهندسا", "يكون مدرّسا", "يكون طبيبا", "يكون صيدليّا"],
    correctIndex: keyOf(10),
    points: 1,
    explanation: explain(10),
  },
];
