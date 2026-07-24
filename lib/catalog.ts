/**
 * Katalog bawaan (built-in) EnglishLab.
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
import {
  toeflListeningDirections5,
  toeflListeningQuestions5,
  toeflReadingDirections5,
  toeflReadingQuestions5,
} from "@/lib/toeflPractice5";
import {
  toeflStructureDirections5,
  toeflStructureQuestions5,
} from "@/lib/toeflPractice5Structure";
import {
  toaflAQawaidQuestions,
  toaflQawaidDirections,
} from "@/lib/toaflAQawaid";
import {
  toaflAIstimaQuestions,
  toaflIstimaDirections,
} from "@/lib/toaflAIstima";

export type MaterialKind = "pdf" | "doc" | "video";

/** Bahasa yang dipelajari di aplikasi (kategori utama Video & Latihan Soal). */
export type LanguageCode = "en" | "zh" | "ar" | "ja" | "ko";

export const LANGUAGES: { code: LanguageCode; label: string; emoji: string }[] =
  [
    { code: "en", label: "Inggris", emoji: "🇬🇧" },
    { code: "zh", label: "Mandarin", emoji: "🇨🇳" },
    { code: "ar", label: "Arabic", emoji: "🇸🇦" },
    { code: "ja", label: "Japanese", emoji: "🇯🇵" },
    { code: "ko", label: "Korea", emoji: "🇰🇷" },
  ];

export const LANGUAGE_LABEL: Record<LanguageCode, string> = Object.fromEntries(
  LANGUAGES.map((l) => [l.code, l.label])
) as Record<LanguageCode, string>;

export const LANGUAGE_EMOJI: Record<LanguageCode, string> = Object.fromEntries(
  LANGUAGES.map((l) => [l.code, l.emoji])
) as Record<LanguageCode, string>;

export function isLanguageCode(v: string): v is LanguageCode {
  return LANGUAGES.some((l) => l.code === v);
}

export type Material = {
  id: string;
  title: string;
  description: string;
  kind: MaterialKind;
  /** Bahasa yang diampu materi ini. */
  language: LanguageCode;
  folder: string;
  /** Berkas lokal di /public/materials, URL YouTube, atau tautan lain. */
  url: string;
  external: boolean;
  /** Gambar sampul/mockup opsional (path di /public). */
  cover?: string;
};

export type Question = {
  id: string;
  sectionId?: string;
  passageTitle?: string;
  passageText?: string;
  /**
   * Audio khusus SATU soal (path di /public) — dipakai istima TOAFL, yang tiap
   * soalnya punya rekaman sendiri. Berbeda dari QuizSectionMeta.audio yang satu
   * rekaman untuk seluruh section (model Listening TOEFL).
   */
  audio?: string;
  prompt: string;
  options: string[];
  /** Kunci jawaban. Hanya dibaca di server — lihat lib/quiz.ts. */
  correctIndex: number;
  correctIndexes?: number[];
  maxSelections?: number;
  points?: number;
  explanation: string;
};

export type QuizSectionMeta = {
  id: string;
  title: string;
  shortTitle: string;
  durationMinutes: number;
  questionCount: number;
  instructions: string;
  /**
   * Pengelompokan untuk tampilan. Listening dikerjakan per Part A/B/C di
   * halaman terpisah, tapi di daftar section tetap tampil sebagai satu
   * "Listening" — sama seperti pembagian section di tes aslinya.
   */
  groupId: string;
  groupTitle: string;
  /** Audio khusus section ini (Listening dipisah per Part A/B/C). */
  audio?: string;
  /** Directions lengkap dari naskah asli, ditampilkan sebelum section mulai. */
  directions?: string;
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

/**
 * Bank Materi sengaja kosong: yang tersisa hanya TOEFL Practice Test 1
 * (lihat QUIZZES). Tambahkan entri di sini bila ada materi sungguhan yang
 * mau ditampilkan — berkasnya taruh di public/materials/.
 */
/**
 * Video Pelajaran (dulu "Bank Materi"). Diisi tautan video YouTube per bahasa.
 * Contoh entri:
 *   {
 *     id: "vid-zh-1",
 *     title: "Pinyin Dasar untuk Pemula",
 *     description: "Pengenalan pinyin dan nada Mandarin.",
 *     kind: "video",
 *     language: "zh",
 *     folder: "Mandarin",
 *     url: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
 *     external: true,
 *   },
 */
export const MATERIALS: Material[] = [];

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

// TOEFL Practice Test 5 (Paket "Paket TOEFL Test E") — format ITP standar (140).
const toeflPractice5Questions: Question[] = [
  ...toeflListeningQuestions5,
  ...toeflStructureQuestions5,
  ...toeflReadingQuestions5,
];

export const QUIZZES: Quiz[] = [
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
        // Audio 12:47 — 13 menit hanya menyisakan 13 detik, padahal timer mulai
        // saat "Start section" sedangkan audio baru jalan setelah diklik play.
        durationMinutes: 14,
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
        // Audio 14:52 — dengan 14 menit, section ini auto-submit sebelum
        // audionya selesai dan 2-3 soal terakhir hangus.
        durationMinutes: 17,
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
        // Audio 11:29 — 12 menit hanya menyisakan 31 detik.
        durationMinutes: 13,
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
  {
    id: "toefl-practice-5",
    title: "Paket TOEFL Test E",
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
        audio: "/materials/toefl/test5/audio/toefl-5-part-A.mp3",
        directions: toeflListeningDirections5["listening-a"],
      },
      {
        id: "listening-b",
        groupId: "listening",
        groupTitle: "Listening",
        title: "Section 1 - Listening Comprehension · Part B",
        shortTitle: "Listening B",
        durationMinutes: 8,
        questionCount: 7,
        instructions:
          "Percakapan panjang, masing-masing diikuti beberapa pertanyaan. Audio hanya diputar sekali.",
        audio: "/materials/toefl/test5/audio/toefl-5-part-B.mp3",
        directions: toeflListeningDirections5["listening-b"],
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
        audio: "/materials/toefl/test5/audio/toefl-5-part-C.mp3",
        directions: toeflListeningDirections5["listening-c"],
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
        directions: toeflStructureDirections5,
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
        directions: toeflReadingDirections5,
      },
    ],
    // Format standar 140 soal → konversi skala ITP & sertifikat seperti Test A/B/D.
    scoreConversion: toeflPractice1Conversion,
    questions: toeflPractice5Questions,
  },
  {
    id: "toafl-a-qawaid",
    title: "TOAFL A Bagian QAWAID",
    description: "Latihan tata bahasa Arab (qawaid): 40 soal pilihan ganda",
    language: "ar",
    level: "intermediate",
    sections: [
      {
        id: "qawaid",
        groupId: "qawaid",
        groupTitle: "Qawaid",
        title: "Bagian QAWAID — القواعد",
        shortTitle: "Qawaid",
        durationMinutes: 40,
        questionCount: 40,
        instructions:
          "Pilih jawaban paling tepat dari empat pilihan untuk melengkapi tiap kalimat.",
        directions: toaflQawaidDirections,
      },
    ],
    // Tanpa scoreConversion: belum ada tabel konversi skala TOAFL, jadi
    // dinilai persentase biasa seperti Test C.
    questions: toaflAQawaidQuestions,
  },
  {
    // Paket terpisah dari Qawaid, bukan section tambahan di dalamnya: paket
    // Qawaid sudah punya riwayat nilai bernilai /40, dan menggabungkannya
    // membuat percobaan lama tampak tidak sepadan dengan totalnya yang baru.
    id: "toafl-a-istima",
    title: "TOAFL A Bagian ISTIMA",
    description: "Latihan menyimak Arab (istima'): 10 soal, tiap soal beraudio",
    language: "ar",
    level: "intermediate",
    sections: [
      {
        id: "istima",
        groupId: "istima",
        groupTitle: "Istima",
        title: "Bagian ISTIMA' — الاستماع",
        shortTitle: "Istima",
        // Audio seluruhnya ~3 menit; sisanya waktu menyimak ulang dan menjawab.
        durationMinutes: 15,
        questionCount: 10,
        instructions:
          "Tiap soal punya rekaman sendiri. Audio hanya diputar sekali — siapkan diri sebelum menekan tombol putar.",
        directions: toaflIstimaDirections,
      },
    ],
    questions: toaflAIstimaQuestions,
  },
];

// ------------------------------------------------------------------ HELPER

export const KIND_LABEL: Record<MaterialKind, string> = {
  pdf: "PDF",
  doc: "Dokumen",
  video: "Video",
};

export const KIND_ICON: Record<MaterialKind, string> = {
  pdf: "📕",
  doc: "📘",
  video: "🎬",
};

/** Warna aksen per tipe materi (dipakai di kartu Bank Materi). */
export const KIND_COLOR: Record<MaterialKind, string> = {
  pdf: "#e11d48",
  doc: "#2563eb",
  video: "#9333ea",
};

export const LEVEL_LABEL: Record<Quiz["level"], string> = {
  beginner: "Pemula",
  intermediate: "Menengah",
  advanced: "Mahir",
};

export const LEVEL_COLOR: Record<Quiz["level"], string> = {
  beginner: "#10b981",
  intermediate: "#f59e0b",
  advanced: "#ef4444",
};

export const FOLDERS = [...new Set(MATERIALS.map((m) => m.folder))].sort();

export function getQuiz(id: string): Quiz | undefined {
  return QUIZZES.find((q) => q.id === id);
}

/** Paket soal untuk satu bahasa. */
export function quizzesByLanguage(lang: LanguageCode): Quiz[] {
  return QUIZZES.filter((q) => q.language === lang);
}

/** Video pelajaran untuk satu bahasa. */
export function materialsByLanguage(lang: LanguageCode): Material[] {
  return MATERIALS.filter((m) => m.language === lang);
}

export function quizTitle(id: string): string {
  return getQuiz(id)?.title ?? "Paket soal (dihapus)";
}

/**
 * Label tes resmi (berbahasa Inggris) yang tercetak di sertifikat.
 * Dipetakan eksplisit — rantai if sebelumnya melewatkan toefl-practice-3
 * sehingga Test C ikut tercetak sebagai "Practice Test 1".
 */
const TOEFL_TEST_LABEL: Record<string, string> = {
  "toefl-practice-1": "TOEFL ITP® Practice Test 1",
  "toefl-practice-2": "TOEFL ITP® Practice Test 2",
  "toefl-practice-3": "TOEFL ITP® Practice Test 3",
  "toefl-practice-4": "TOEFL ITP® Practice Test 4",
  "toefl-practice-5": "TOEFL ITP® Practice Test 5",
};

export function toeflTestLabel(quizId: string): string {
  return TOEFL_TEST_LABEL[quizId] ?? "TOEFL ITP® Practice Test 1";
}

export type SectionGroup = {
  id: string;
  title: string;
  /** id section anggota, urut sesuai urutan pengerjaan. */
  sectionIds: string[];
  questionCount: number;
  durationMinutes: number;
};

/**
 * Gabungkan section menjadi kelompok tampilan (Listening / Structure / Reading).
 * Listening punya tiga section terpisah (Part A/B/C) yang tetap dikerjakan di
 * halaman sendiri-sendiri, tapi ditampilkan sebagai satu kelompok.
 */
export function sectionGroups(sections: QuizSectionMeta[]): SectionGroup[] {
  const groups: SectionGroup[] = [];
  for (const s of sections) {
    let g = groups.find((x) => x.id === s.groupId);
    if (!g) {
      g = {
        id: s.groupId,
        title: s.groupTitle,
        sectionIds: [],
        questionCount: 0,
        durationMinutes: 0,
      };
      groups.push(g);
    }
    g.sectionIds.push(s.id);
    g.questionCount += s.questionCount;
    g.durationMinutes += s.durationMinutes;
  }
  return groups;
}

export function countByKind(): Record<MaterialKind, number> {
  const counts: Record<MaterialKind, number> = { pdf: 0, doc: 0, video: 0 };
  for (const m of MATERIALS) counts[m.kind]++;
  return counts;
}
