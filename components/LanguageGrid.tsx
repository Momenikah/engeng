import Link from "next/link";
import { LANGUAGES, type LanguageCode } from "@/lib/catalog-public";

/**
 * Kartu pemilihan bahasa — level pertama dari "menu tree" (Bahasa → item).
 * Dipakai di Materi dan Latihan Soal.
 */
export default function LanguageGrid({
  basePath,
  counts,
  itemLabel,
}: {
  /** Rute halaman, mis. "/quiz" atau "/materials". Kartu menuju `${basePath}?lang=code`. */
  basePath: string;
  /** Jumlah item per bahasa. */
  counts: Record<LanguageCode, number>;
  /** Kata untuk item, mis. "paket" atau "video". */
  itemLabel: string;
}) {
  const ACCENTS: Record<LanguageCode, string> = {
    en: "#4f46e5",
    zh: "#dc2626",
    ar: "#059669",
    ja: "#db2777",
    nl: "#ea580c",
    tr: "#dc2626",
    de: "#b45309",
    ko: "#0ea5e9",
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {LANGUAGES.map((l, i) => {
        const n = counts[l.code] ?? 0;
        const color = ACCENTS[l.code];
        return (
          <Link
            key={l.code}
            href={`${basePath}?lang=${l.code}`}
            className="card card-hover animate-fade-up relative flex items-center gap-4 overflow-hidden p-5"
            style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
          >
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-1"
              style={{ background: color }}
            />
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl"
              style={{ background: `${color}1a` }}
              aria-hidden
            >
              {l.emoji}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-lg font-bold">{l.label}</p>
              <p className="muted text-sm">
                {n > 0 ? `${n} ${itemLabel}` : "Belum ada"}
              </p>
            </div>
            <span className="muted text-lg" aria-hidden>
              →
            </span>
          </Link>
        );
      })}
    </div>
  );
}
