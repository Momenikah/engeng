import "server-only";
import { query } from "@/lib/db";
import { MATERIALS, QUIZZES } from "@/lib/catalog";

export const RANGES = [
  { key: "7d", label: "1 minggu", days: 7 },
  { key: "14d", label: "2 minggu", days: 14 },
  { key: "30d", label: "1 bulan", days: 30 },
  { key: "90d", label: "3 bulan", days: 90 },
  { key: "180d", label: "6 bulan", days: 180 },
  { key: "365d", label: "1 tahun", days: 365 },
  { key: "all", label: "Semua", days: 0 },
] as const;

export type RangeKey = (typeof RANGES)[number]["key"];

export function resolveRange(key: string | undefined) {
  return RANGES.find((r) => r.key === key) ?? RANGES[2]; // default 1 bulan
}

export type Bucket = { label: string; materials: number; quizzes: number };

export type Summary = {
  /** Materi unik yang dibuka/diunduh dalam rentang ini. */
  materialsStudied: number;
  materialsTotal: number;
  downloads: number;
  quizAttempts: number;
  quizzesPassed: number;
  avgScore: number | null;
  activeDays: number;
  streak: number;
  perFolder: { folder: string; studied: number; total: number }[];
  perQuiz: { id: string; title: string; attempts: number; best: number }[];
  buckets: Bucket[];
  notStudied: { url: string; id: string; title: string; folder: string }[];
};

type ViewRow = { material_id: string; action: string; created_at: Date };
type AttemptRow = {
  quiz_id: string;
  score: number;
  total: number;
  created_at: Date;
};

/** Beruntun hari aktif, dihitung mundur dari hari ini (toleransi: kemarin). */
function calcStreak(days: Set<string>): number {
  const key = (d: Date) => d.toISOString().slice(0, 10);
  const today = new Date();
  const yesterday = new Date(Date.now() - 86_400_000);

  // Kalau hari ini belum ada aktivitas, streak masih hidup bila kemarin ada.
  let cursor = days.has(key(today))
    ? today
    : days.has(key(yesterday))
      ? yesterday
      : null;
  if (!cursor) return 0;

  let streak = 0;
  while (days.has(key(cursor))) {
    streak++;
    cursor = new Date(cursor.getTime() - 86_400_000);
  }
  return streak;
}

/**
 * Bucket grafik menyesuaikan rentang: harian untuk 1–2 minggu, mingguan
 * untuk 1–3 bulan, bulanan untuk 6 bulan ke atas — supaya batangnya tidak
 * terlalu banyak atau terlalu sedikit.
 */
function buildBuckets(
  days: number,
  views: ViewRow[],
  attempts: AttemptRow[]
): Bucket[] {
  const now = new Date();

  let count: number;
  let step: "day" | "week" | "month";
  if (days === 0 || days > 180) {
    step = "month";
    count = 12;
  } else if (days > 30) {
    step = "week";
    count = Math.ceil(days / 7);
  } else if (days > 14) {
    step = "week";
    count = 5;
  } else {
    step = "day";
    count = days;
  }

  const buckets: (Bucket & { start: Date; end: Date })[] = [];
  for (let i = count - 1; i >= 0; i--) {
    let start: Date;
    let end: Date;
    let label: string;

    if (step === "day") {
      start = new Date(now);
      start.setHours(0, 0, 0, 0);
      start.setDate(start.getDate() - i);
      end = new Date(start.getTime() + 86_400_000);
      label = start.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
    } else if (step === "week") {
      end = new Date(now.getTime() - i * 7 * 86_400_000);
      start = new Date(end.getTime() - 7 * 86_400_000);
      label = start.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
    } else {
      start = new Date(now.getFullYear(), now.getMonth() - i, 1);
      end = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
      label = start.toLocaleDateString("id-ID", { month: "short" });
    }

    buckets.push({ label, materials: 0, quizzes: 0, start, end });
  }

  for (const v of views) {
    const b = buckets.find((x) => v.created_at >= x.start && v.created_at < x.end);
    if (b) b.materials++;
  }
  for (const a of attempts) {
    const b = buckets.find((x) => a.created_at >= x.start && a.created_at < x.end);
    if (b) b.quizzes++;
  }

  return buckets.map(({ label, materials, quizzes }) => ({
    label,
    materials,
    quizzes,
  }));
}

export async function getSummary(
  userId: string,
  days: number
): Promise<Summary> {
  // days = 0 berarti "semua waktu".
  const where = days
    ? `and created_at >= now() - make_interval(days => $2)`
    : ``;
  const params = days ? [userId, days] : [userId];

  const [views, attempts] = await Promise.all([
    query<ViewRow>(
      `select material_id, action, created_at
         from material_views
        where user_id = $1 ${where}
        order by created_at`,
      params
    ),
    query<AttemptRow>(
      `select quiz_id, score, total, created_at
         from attempts
        where user_id = $1 ${where}
        order by created_at`,
      params
    ),
  ]);

  const studiedIds = new Set(views.map((v) => v.material_id).filter(id => MATERIALS.some(m => m.id === id)));
  const downloads = views.filter((v) => v.action === "download").length;

  const dayKeys = new Set<string>([
    ...views.map((v) => v.created_at.toISOString().slice(0, 10)),
    ...attempts.map((a) => a.created_at.toISOString().slice(0, 10)),
  ]);

  const ratios = attempts.map((a) => a.score / Math.max(a.total, 1));
  const avgScore = ratios.length
    ? Math.round((ratios.reduce((s, r) => s + r, 0) / ratios.length) * 100)
    : null;

  const perFolderMap = new Map<string, { studied: number; total: number }>();
  for (const m of MATERIALS) {
    const f = perFolderMap.get(m.folder) ?? { studied: 0, total: 0 };
    f.total++;
    if (studiedIds.has(m.id)) f.studied++;
    perFolderMap.set(m.folder, f);
  }

  const perQuiz = QUIZZES.map((qz) => {
    const mine = attempts.filter((a) => a.quiz_id === qz.id);
    const best = mine.length
      ? Math.round(
          Math.max(...mine.map((a) => a.score / Math.max(a.total, 1))) * 100
        )
      : 0;
    return { id: qz.id, title: qz.title, attempts: mine.length, best };
  }).filter((q) => q.attempts > 0);

  return {
    materialsStudied: studiedIds.size,
    materialsTotal: MATERIALS.length,
    downloads,
    quizAttempts: attempts.length,
    quizzesPassed: ratios.filter((r) => r >= 0.7).length,
    avgScore,
    activeDays: dayKeys.size,
    streak: calcStreak(dayKeys),
    perFolder: [...perFolderMap.entries()]
      .map(([folder, v]) => ({ folder, ...v }))
      .sort((a, b) => b.studied - a.studied || a.folder.localeCompare(b.folder)),
    perQuiz: perQuiz.sort((a, b) => b.best - a.best),
    buckets: buildBuckets(days, views, attempts),
    notStudied: MATERIALS.filter((m) => !studiedIds.has(m.id))
      .slice(0, 6)
      .map((m) => ({ url: m.url, id: m.id, title: m.title, folder: m.folder })),
  };
}
