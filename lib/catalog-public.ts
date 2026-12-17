// Browser-safe catalog labels, types and section grouping. No exam data or keys.
export type MaterialKind = "pdf" | "doc" | "video" | "lesson";

/** Bahasa yang dipelajari di aplikasi (kategori utama Materi & Latihan Soal). */
export type LanguageCode = "en" | "zh" | "ar" | "ja" | "ko" | "de" | "nl" | "tr";

export const LANGUAGES: { code: LanguageCode; label: string; emoji: string }[] =
  [
    { code: "en", label: "Inggris", emoji: "🇬🇧" },
    { code: "zh", label: "Mandarin", emoji: "🇨🇳" },
    { code: "ar", label: "Arabic", emoji: "🇸🇦" },
    { code: "ja", label: "Japanese", emoji: "🇯🇵" },
    { code: "de", label: "Jerman", emoji: "🇩🇪" },
    { code: "nl", label: "Belanda", emoji: "🇳🇱" },
    { code: "tr", label: "Turki", emoji: "🇹🇷" },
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


export const KIND_LABEL: Record<MaterialKind, string> = {
  pdf: "PDF",
  doc: "Dokumen",
  video: "Video",
  lesson: "Pelajaran",
};

export const KIND_ICON: Record<MaterialKind, string> = {
  pdf: "📕",
  doc: "📘",
  video: "🎬",
  lesson: "📚",
};

/** Warna aksen per tipe materi (dipakai di kartu Bank Materi). */
export const KIND_COLOR: Record<MaterialKind, string> = {
  pdf: "#e11d48",
  doc: "#2563eb",
  video: "#9333ea",
  lesson: "#0d9488",
};

export const LEVEL_LABEL: Record<"beginner" | "intermediate" | "advanced", string> = {
  beginner: "Pemula",
  intermediate: "Menengah",
  advanced: "Mahir",
};

export const LEVEL_COLOR: Record<"beginner" | "intermediate" | "advanced", string> = {
  beginner: "#10b981",
  intermediate: "#f59e0b",
  advanced: "#ef4444",
};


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
