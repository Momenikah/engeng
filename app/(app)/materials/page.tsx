import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getStudied } from "@/lib/materials";
import LanguageGrid from "@/components/LanguageGrid";
import MaterialGrid from "@/components/MaterialGrid";
import {
  isLanguageCode,
  LANGUAGE_EMOJI,
  LANGUAGE_LABEL,
  LANGUAGES,
  materialsByLanguage,
  type LanguageCode,
} from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function MaterialsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await searchParams;
  const me = await requireUser();
  const studied = await getStudied(me.id);

  // ---- Level 1: pilih bahasa ----
  if (!lang || !isLanguageCode(lang)) {
    const counts = Object.fromEntries(
      LANGUAGES.map((l) => [l.code, materialsByLanguage(l.code).length])
    ) as Record<LanguageCode, number>;

    return (
      <div className="space-y-6">
        <header className="flex items-center gap-3">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl"
            style={{ background: "var(--brand-soft)" }}
            aria-hidden
          >
            🎬
          </span>
          <div>
            <h1 className="page-title">Video Pelajaran</h1>
            <p className="muted text-sm">
              Pilih bahasa untuk menonton video pelajaran.
            </p>
          </div>
        </header>

        <LanguageGrid basePath="/materials" counts={counts} itemLabel="video" />
      </div>
    );
  }

  // ---- Level 2: daftar video untuk bahasa terpilih ----
  const videos = materialsByLanguage(lang);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/materials"
          className="muted text-sm transition-colors hover:text-[var(--text)]"
        >
          ← Video Pelajaran
        </Link>
        <header className="mt-2 flex items-center gap-3">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl"
            style={{ background: "var(--brand-soft)" }}
            aria-hidden
          >
            {LANGUAGE_EMOJI[lang]}
          </span>
          <div>
            <h1 className="page-title">
              Video Pelajaran · {LANGUAGE_LABEL[lang]}
            </h1>
            <p className="muted text-sm">
              {videos.length > 0
                ? `${videos.length} video`
                : "Belum ada video untuk bahasa ini."}
            </p>
          </div>
        </header>
      </div>

      {videos.length === 0 ? (
        <div className="card animate-fade-up p-12 text-center">
          <div className="text-5xl" aria-hidden>
            🎬
          </div>
          <p className="mt-4 font-semibold">Belum ada video</p>
          <p className="muted mx-auto mt-1 max-w-xs text-sm">
            Video pelajaran {LANGUAGE_LABEL[lang]} akan muncul di sini setelah
            ditambahkan.
          </p>
        </div>
      ) : (
        <MaterialGrid materials={videos} studied={studied} />
      )}
    </div>
  );
}
