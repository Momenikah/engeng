import arabicLevel3 from "./arabic-level3.json";
import arabicLevel2 from "./arabic-level2.json";
import arabicLevel1 from "./arabic-level1.json";
import mandarinAdvanced from "./mandarin-hsk7-9.json";
import mandarinHSK6 from "./mandarin-hsk6.json";
import mandarinHSK5 from "./mandarin-hsk5.json";
import mandarinHSK4 from "./mandarin-hsk4.json";
import mandarinHSK3 from "./mandarin-hsk3.json";
import mandarinHSK2 from "./mandarin-hsk2.json";
import mandarinHSK1 from "./mandarin-hsk1.json";
import englishC2 from "./english-c2.json";
import englishC1 from "./english-c1.json";
import englishB2 from "./english-b2.json";
import englishB1 from "./english-b1.json";
import englishA2 from "./english-a2.json";
import englishA1 from "./english-a1.json";
import { turkish2Practice } from "./turkish2";
import { turkish1Practice } from "./turkish1";
import { dutch2Practice } from "./dutch2";
import { dutch1Practice } from "./dutch1";
import { german2Practice } from "./german2";
import { german1Practice } from "./german1";
import { korean3Practice } from "./korean3";
import { korean2Practice } from "./korean2";
import { korean1Practice } from "./korean1";
import { japanese4Practice } from "./japanese4";
import { japanese3Practice } from "./japanese3";
import { japanese2Practice } from "./japanese2";
import { japanese1Practice } from "./japanese1";
import { arabic4Practice } from "./arabic4";
import { arabic5Practice } from "./arabic5";
import { arabic2Practice } from "./arabic2";
import { arabic3PracticeB } from "./arabic3b";
import { arabic3Practice } from "./arabic3";
import { arabic1Practice } from "./arabic1";
import { hsk3Practice } from "./hsk3";
import "server-only";
export * from "./catalog-public";
import { type MaterialKind, type LanguageCode, type Material, type QuizSectionMeta } from "./catalog-public";
import { hsk2Practice } from "./hsk2";
import { hsk1Practice } from "./hsk1";
/**
 * Katalog bawaan (built-in) Podcast Bahasa.
 *
 * Materi dan paket soal TIDAK dikelola lewat aplikasi — semuanya didefinisikan
 * di berkas ini dan ikut ter-deploy. Untuk menambah konten: edit berkas ini,
 * taruh berkasnya di `public/materials/`, lalu deploy ulang.
 *
 * Admin di aplikasi hanya bertugas mengelola user.
 */

import {
  toeflListeningDirections,
  toeflListeningQuestions,
  toeflReadingDirections,
  toeflReadingQuestions,
} from "@/lib/toeflPractice1";
import {
  toeflStructureDirections,
  toeflStructureQuestions,
} from "@/lib/toeflPractice1Structure";
import {
  toeflListeningDirections2,
  toeflListeningQuestions2,
  toeflReadingDirections2,
  toeflReadingQuestions2,
} from "@/lib/toeflPractice2";
import {
  toeflStructureDirections2,
  toeflStructureQuestions2,
} from "@/lib/toeflPractice2Structure";
import {
  toeflListeningDirections3,
  toeflListeningQuestions3,
  toeflReadingDirections3,
  toeflReadingQuestions3,
} from "@/lib/toeflPractice3";
import {
  toeflStructureDirections3,
  toeflStructureQuestions3,
} from "@/lib/toeflPractice3Structure";
import {
  toeflListeningDirections4,
  toeflListeningQuestions4,
  toeflReadingDirections4,
  toeflReadingQuestions4,
} from "@/lib/toeflPractice4";
import {
  toeflStructureDirections4,
  toeflStructureQuestions4,
} from "@/lib/toeflPractice4Structure";

export type Question = {
  answerType?: "text";
  acceptedAnswers?: string[];
  id: string;
  sectionId?: string;
  passageTitle?: string;
  passageText?: string;
  prompt: string;
  options: string[];
  /** Kunci jawaban. Hanya dibaca di server — lihat lib/quiz.ts. */
  correctIndex: number;
  correctIndexes?: number[];
  maxSelections?: number;
  points?: number;
  explanation: string;
};

export type ScoreRange = {
  rawMin: number;
  rawMax: number;
  label: string;
  lower: number;
  upper: number;
};

export type ScoreSection = {
  id: string;
  title: string;
  total: number;
  /**
   * sectionId soal yang dihitung untuk bagian skor ini. Diisi bila satu bagian
   * skor mencakup beberapa section tes — Listening ITP dinilai sebagai satu
   * kesatuan (50 soal) walau dikerjakan terpisah per Part A/B/C.
   * Bila kosong, dipakai `id`.
   */
  questionSectionIds?: string[];
  ranges: ScoreRange[];
};

export type ScoreConversion = {
  kind: "toefl-itp";
  sections: ScoreSection[];
};

export type Quiz = {
  id: string;
  title: string;
  description: string;
  /** Bahasa yang diampu paket soal ini. */
  language: LanguageCode;
  level: "beginner" | "intermediate" | "advanced";
  sections?: QuizSectionMeta[];
  scoreConversion?: ScoreConversion;
  questions: Question[];
};

// ---------------------------------------------------------------- MATERI

function englishMaterials(level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2", units: typeof englishA1): Material[] {
  return units.map(({ id, title, goal }, index) => ({
  id, title, description: goal, language: "en", kind: "lesson",
  folder: `Inggris ${level}`, external: false,
  url: `/materials?lang=en&level=${level}&lesson=${index + 1}`,
  }));
}

function mandarinMaterials(level: "HSK1" | "HSK2" | "HSK3" | "HSK4" | "HSK5" | "HSK6" | "HSK7-9", units: typeof mandarinHSK1): Material[] {
  return units.map(({ id, title, goal }, index) => ({
    id, title, description: goal, language: "zh", kind: "lesson",
    folder: `Mandarin ${level}`, external: false,
    url: `/materials?lang=zh&level=${level}&lesson=${index + 1}`,
  }));
}

export const MATERIALS: Material[] = [
  ...arabicLevel1.map(({ id, title, goal }, index): Material => ({
    id, title, description: goal, language: "ar", kind: "lesson",
    folder: "Arabic Level1", external: false,
    url: `/materials?lang=ar&level=Level1&lesson=${index + 1}`,
  })),
  ...arabicLevel2.map(({ id, title, goal }, index): Material => ({
    id, title, description: goal, language: "ar", kind: "lesson",
    folder: "Arabic Level2", external: false,
    url: `/materials?lang=ar&level=Level2&lesson=${index + 1}`,
  })),
  ...arabicLevel3.map(({ id, title, goal }, index): Material => ({
    id, title, description: goal, language: "ar", kind: "lesson",
    folder: "Arabic Level3", external: false,
    url: `/materials?lang=ar&level=Level3&lesson=${index + 1}`,
  })),
  ...englishMaterials("A1", englishA1),
  ...englishMaterials("A2", englishA2),
  ...englishMaterials("B1", englishB1),
  ...englishMaterials("B2", englishB2),
  ...englishMaterials("C1", englishC1),
  ...englishMaterials("C2", englishC2),
  ...mandarinMaterials("HSK1", mandarinHSK1),
  ...mandarinMaterials("HSK2", mandarinHSK2),
  ...mandarinMaterials("HSK3", mandarinHSK3),
  ...mandarinMaterials("HSK4", mandarinHSK4),
  ...mandarinMaterials("HSK5", mandarinHSK5),
  ...mandarinMaterials("HSK6", mandarinHSK6),
  ...mandarinMaterials("HSK7-9", mandarinAdvanced),
];

// ------------------------------------------------------------ LATIHAN SOAL

/**
 * Konversi skor TOEFL ITP — pemetaan 1:1 (jumlah benar → skor skala) sesuai
 * tabel konversi standar (sumber: geniustoefl.com/…/cara-menghitung-score-toefl).
 * Indeks array = jumlah jawaban BENAR. Listening & Reading 0..50, Structure 0..40.
 *
 * Skor total ITP = (Section1 + Section2 + Section3) × 10 ÷ 3, dihitung di
 * convertScore() (lib/quiz.ts). Contoh dari sumber: 43/28/37 benar →
 * 60 + 52 + 53 = 165 → ×10 ÷3 = 550.
 */
const LISTENING_SCALED = [
  24, 25, 26, 27, 28, 29, 30, 31, 32, 32, 33, 35, 37, 38, 39, 41, 41, 42, 43,
  44, 45, 45, 46, 47, 48, 48, 48, 49, 49, 50, 51, 51, 52, 52, 53, 54, 54, 55,
  56, 57, 57, 58, 59, 60, 61, 62, 63, 65, 66, 67, 68,
]; // raw 24 tak ada di tabel sumber → diisi = nilai raw 25 (48)

const STRUCTURE_SCALED = [
  20, 20, 21, 22, 23, 25, 26, 27, 29, 31, 33, 35, 36, 37, 38, 40, 40, 41, 42,
  43, 44, 45, 46, 47, 49, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 60, 61, 63,
  65, 67, 68,
]; // raw 24 tak ada di tabel sumber → diisi = nilai raw 25 (49)

const READING_SCALED = [
  21, 22, 23, 23, 25, 26, 27, 28, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38,
  39, 40, 41, 42, 43, 44, 44, 45, 46, 46, 47, 48, 48, 49, 50, 51, 52, 52, 53,
  54, 54, 55, 56, 57, 58, 59, 60, 61, 63, 65, 66, 67,
]; // raw 7 di sumber tertulis 18 — jelas salah ketik (6→27, 8→28) → dikoreksi 28.
//    raw 24 tak ada di tabel sumber → diisi = nilai raw 25 (44)

/** Ubah pemetaan 1:1 jadi ScoreRange[] (rawMin==rawMax, satu nilai skala). */
function singleValueRanges(scaled: number[]): ScoreRange[] {
  return scaled.map((value, raw) => ({
    rawMin: raw,
    rawMax: raw,
    label: String(value),
    lower: value,
    upper: value,
  }));
}

const toeflPractice1Conversion: ScoreConversion = {
  kind: "toefl-itp",
  sections: [
    {
      id: "listening",
      title: "Listening Comprehension",
      total: 50,
      questionSectionIds: ["listening-a", "listening-b", "listening-c"],
      ranges: singleValueRanges(LISTENING_SCALED),
    },
    {
      id: "structure",
      title: "Structure & Written Expression",
      total: 40,
      ranges: singleValueRanges(STRUCTURE_SCALED),
    },
    {
      id: "reading",
      title: "Reading Comprehension",
      total: 50,
      ranges: singleValueRanges(READING_SCALED),
    },
  ],
};

// Soal asli TOEFL Practice Test 1 — semua teksnya ada di dalam aplikasi.
const toeflPractice1Questions: Question[] = [
  ...toeflListeningQuestions,
  ...toeflStructureQuestions,
  ...toeflReadingQuestions,
];

// TOEFL Practice Test 2 (Paket "Paket TOEFL Test B").
const toeflPractice2Questions: Question[] = [
  ...toeflListeningQuestions2,
  ...toeflStructureQuestions2,
  ...toeflReadingQuestions2,
];

// TOEFL Practice Test 3 (Paket "Paket TOEFL Test C") — versi panjang (210 soal).
const toeflPractice3Questions: Question[] = [
  ...toeflListeningQuestions3,
  ...toeflStructureQuestions3,
  ...toeflReadingQuestions3,
];

// TOEFL Practice Test 4 (Paket "Paket TOEFL Test D") — format ITP standar (140).
const toeflPractice4Questions: Question[] = [
  ...toeflListeningQuestions4,
  ...toeflStructureQuestions4,
  ...toeflReadingQuestions4,
];

export const QUIZZES: Quiz[] = [
  hsk1Practice,
  hsk2Practice,
  hsk3Practice,
  arabic1Practice,
  arabic2Practice,
  arabic3Practice,
  arabic3PracticeB,
  arabic4Practice,
  arabic5Practice,
  japanese1Practice,
  japanese2Practice,
  japanese3Practice,
  japanese4Practice,
  korean1Practice,
  korean2Practice,
  korean3Practice,
  german1Practice,
  german2Practice,
  dutch1Practice,
  dutch2Practice,
  turkish1Practice,
  turkish2Practice,
  {
    id: "toefl-practice-1",
    title: "Paket TOEFL Test A",
    description:
      "Simulasi TOEFL ITP Level 1: Listening 50, Structure 40, Reading 50",
    language: "en",
    level: "advanced",
    sections: [
      // Listening dipecah per part: tiap part punya audio dan halamannya sendiri.
      {
        id: "listening-a",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part A",
        shortTitle: "Listening A",
        durationMinutes: 13,
        questionCount: 30,
        instructions:
          "Percakapan singkat antara dua orang, diikuti satu pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test1/audio/toefl-1-part-A.mp3",
        directions: toeflListeningDirections["listening-a"],
      },
      {
        id: "listening-b",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part B",
        shortTitle: "Listening B",
        durationMinutes: 8,
        questionCount: 8,
        instructions:
          "Percakapan panjang, masing-masing diikuti beberapa pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test1/audio/toefl-1-part-B.mp3",
        directions: toeflListeningDirections["listening-b"],
      },
      {
        id: "listening-c",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part C",
        shortTitle: "Listening C",
        durationMinutes: 14,
        questionCount: 12,
        instructions:
          "Ceramah singkat oleh satu pembicara, masing-masing diikuti beberapa pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test1/audio/toefl-1-part-C.mp3",
        directions: toeflListeningDirections["listening-c"],
      },
      {
        id: "structure",
        groupId: "structure",
        groupTitle: "Structure",
        title: "Section 2 - Structure and Written Expression",
        shortTitle: "Structure",
        durationMinutes: 25,
        questionCount: 40,
        instructions:
          "Soal 1-15: lengkapi kalimat. Soal 16-40: pilih bagian yang harus diperbaiki.",
        directions: toeflStructureDirections,
      },
      {
        id: "reading",
        groupId: "reading",
        groupTitle: "Reading",
        title: "Section 3 - Reading Comprehension",
        shortTitle: "Reading",
        durationMinutes: 55,
        questionCount: 50,
        instructions:
          "Read each passage and choose the best answer to each question. Manage your time carefully.",
        directions: toeflReadingDirections,
      },
    ],
    // Skor ITP: Listening (50) + Structure (40) + Reading (50) dikonversi jadi
    // satu skor akhir, walau Listening dikerjakan terpisah per Part A/B/C.
    scoreConversion: toeflPractice1Conversion,
    // Semua teks soal sudah ada di dalam aplikasi, jadi tidak ada PDF yang perlu
    // dibuka. Audio menempel di masing-masing section Listening di atas.
    questions: toeflPractice1Questions,
  },
  {
    id: "toefl-practice-2",
    title: "Paket TOEFL Test B",
    description:
      "Simulasi TOEFL ITP Level 1: Listening 50, Structure 40, Reading 50",
    language: "en",
    level: "advanced",
    sections: [
      {
        id: "listening-a",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part A",
        shortTitle: "Listening A",
        durationMinutes: 13,
        questionCount: 30,
        instructions:
          "Percakapan singkat antara dua orang, diikuti satu pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test2/audio/toefl-2-part-A.mp3",
        directions: toeflListeningDirections2["listening-a"],
      },
      {
        id: "listening-b",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part B",
        shortTitle: "Listening B",
        durationMinutes: 8,
        questionCount: 8,
        instructions:
          "Percakapan panjang, masing-masing diikuti beberapa pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test2/audio/toefl-2-part-B.mp3",
        directions: toeflListeningDirections2["listening-b"],
      },
      {
        id: "listening-c",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part C",
        shortTitle: "Listening C",
        durationMinutes: 14,
        questionCount: 12,
        instructions:
          "Ceramah singkat oleh satu pembicara, masing-masing diikuti beberapa pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test2/audio/toefl-2-part-C.mp3",
        directions: toeflListeningDirections2["listening-c"],
      },
      {
        id: "structure",
        groupId: "structure",
        groupTitle: "Structure",
        title: "Section 2 - Structure and Written Expression",
        shortTitle: "Structure",
        durationMinutes: 25,
        questionCount: 40,
        instructions:
          "Soal 1-15: lengkapi kalimat. Soal 16-40: pilih bagian yang harus diperbaiki.",
        directions: toeflStructureDirections2,
      },
      {
        id: "reading",
        groupId: "reading",
        groupTitle: "Reading",
        title: "Section 3 - Reading Comprehension",
        shortTitle: "Reading",
        durationMinutes: 55,
        questionCount: 50,
        instructions:
          "Read each passage and choose the best answer to each question. Manage your time carefully.",
        directions: toeflReadingDirections2,
      },
    ],
    // Konversi skor ITP sama dengan Test A (tabel standar 1:1).
    scoreConversion: toeflPractice1Conversion,
    questions: toeflPractice2Questions,
  },
  {
    id: "toefl-practice-3",
    title: "Paket TOEFL Test C",
    description:
      "Paket panjang 210 soal: Listening 80, Structure 60, Reading 70 (dinilai persentase)",
    language: "en",
    level: "advanced",
    sections: [
      {
        id: "listening-a",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part A",
        shortTitle: "Listening A",
        durationMinutes: 20,
        questionCount: 47,
        instructions:
          "Percakapan singkat antara dua orang, diikuti satu pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test3/audio/toefl-3-part-A.mp3",
        directions: toeflListeningDirections3["listening-a"],
      },
      {
        id: "listening-b",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part B",
        shortTitle: "Listening B",
        durationMinutes: 10,
        questionCount: 16,
        instructions:
          "Percakapan panjang, masing-masing diikuti beberapa pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test3/audio/toefl-3-part-B.mp3",
        directions: toeflListeningDirections3["listening-b"],
      },
      {
        id: "listening-c",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part C",
        shortTitle: "Listening C",
        durationMinutes: 14,
        questionCount: 17,
        instructions:
          "Ceramah singkat oleh satu pembicara, masing-masing diikuti beberapa pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test3/audio/toefl-3-part-C.mp3",
        directions: toeflListeningDirections3["listening-c"],
      },
      {
        id: "structure",
        groupId: "structure",
        groupTitle: "Structure",
        title: "Section 2 - Structure and Written Expression",
        shortTitle: "Structure",
        durationMinutes: 35,
        questionCount: 60,
        instructions:
          "Soal 1-23: lengkapi kalimat. Soal 24-60: pilih bagian yang harus diperbaiki.",
        directions: toeflStructureDirections3,
      },
      {
        id: "reading",
        groupId: "reading",
        groupTitle: "Reading",
        title: "Section 3 - Reading Comprehension",
        shortTitle: "Reading",
        durationMinutes: 75,
        questionCount: 70,
        instructions:
          "Read each passage and choose the best answer to each question. Manage your time carefully.",
        directions: toeflReadingDirections3,
      },
    ],
    // Sengaja TANPA scoreConversion: 210 soal tak cocok tabel ITP 50/40/50,
    // jadi dinilai persentase biasa (tanpa skor skala & tanpa sertifikat).
    questions: toeflPractice3Questions,
  },
  {
    id: "toefl-practice-4",
    title: "Paket TOEFL Test D",
    description:
      "Simulasi TOEFL ITP Level 1: Listening 50, Structure 40, Reading 50",
    language: "en",
    level: "advanced",
    sections: [
      {
        id: "listening-a",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part A",
        shortTitle: "Listening A",
        durationMinutes: 12,
        questionCount: 26,
        instructions:
          "Percakapan singkat antara dua orang, diikuti satu pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test4/audio/toefl-4-part-A.mp3",
        directions: toeflListeningDirections4["listening-a"],
      },
      {
        id: "listening-b",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part B",
        shortTitle: "Listening B",
        durationMinutes: 8,
        questionCount: 11,
        instructions:
          "Percakapan panjang, masing-masing diikuti beberapa pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test4/audio/toefl-4-part-B.mp3",
        directions: toeflListeningDirections4["listening-b"],
      },
      {
        id: "listening-c",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part C",
        shortTitle: "Listening C",
        durationMinutes: 14,
        questionCount: 13,
        instructions:
          "Ceramah singkat oleh satu pembicara, masing-masing diikuti beberapa pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test4/audio/toefl-4-part-C.mp3",
        directions: toeflListeningDirections4["listening-c"],
      },
      {
        id: "structure",
        groupId: "structure",
        groupTitle: "Structure",
        title: "Section 2 - Structure and Written Expression",
        shortTitle: "Structure",
        durationMinutes: 25,
        questionCount: 40,
        instructions:
          "Soal 1-15: lengkapi kalimat. Soal 16-40: pilih bagian yang harus diperbaiki.",
        directions: toeflStructureDirections4,
      },
      {
        id: "reading",
        groupId: "reading",
        groupTitle: "Reading",
        title: "Section 3 - Reading Comprehension",
        shortTitle: "Reading",
        durationMinutes: 55,
        questionCount: 50,
        instructions:
          "Read each passage and choose the best answer to each question. Manage your time carefully.",
        directions: toeflReadingDirections4,
      },
    ],
    // Format standar 140 soal → konversi skala ITP & sertifikat seperti Test A/B.
    scoreConversion: toeflPractice1Conversion,
    questions: toeflPractice4Questions,
  },
];

// ------------------------------------------------------------------ HELPER

export const FOLDERS = [...new Set(MATERIALS.map((m) => m.folder))].sort();

export function getQuiz(id: string): Quiz | undefined {
  return QUIZZES.find((q) => q.id === id);
}

/** Paket soal untuk satu bahasa. */
export function quizzesByLanguage(lang: LanguageCode): Quiz[] {
  return QUIZZES.filter((q) => q.language === lang);
}

/** Materi untuk satu bahasa. */
export function materialsByLanguage(lang: LanguageCode): Material[] {
  return MATERIALS.filter((m) => m.language === lang);
}

export function quizTitle(id: string): string {
  return getQuiz(id)?.title ?? "Paket soal (dihapus)";
}

/** Label tes resmi (berbahasa Inggris) yang tercetak di sertifikat. */
export function toeflTestLabel(quizId: string): string {
  if (quizId === "toefl-practice-4") return "TOEFL ITP® Practice Test 4";
  if (quizId === "toefl-practice-2") return "TOEFL ITP® Practice Test 2";
  return "TOEFL ITP® Practice Test 1";
}

export function countByKind(): Record<MaterialKind, number> {
  const counts: Record<MaterialKind, number> = { pdf: 0, doc: 0, video: 0, lesson: 0 };
  for (const m of MATERIALS) counts[m.kind]++;
  return counts;
}
