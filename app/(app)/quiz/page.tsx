import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { bestScores } from "@/lib/attempts";
import LanguageGrid from "@/components/LanguageGrid";
import {
  isLanguageCode,
  LANGUAGE_EMOJI,
  LANGUAGE_LABEL,
  LANGUAGES,
  LEVEL_COLOR,
  LEVEL_LABEL,
  quizzesByLanguage,
  sectionGroups,
  type LanguageCode,
} from "@/lib/catalog";

export const dynamic = "force-dynamic";

const GROUP_ICON: Record<string, string> = {
  listening: "🎧",
  structure: "✍️",
  reading: "📖",
  qawaid: "🕌",
  istima: "🎧",
};

export default async function QuizListPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await searchParams;
  const me = await requireUser();
  const best = await bestScores(me.id);

  // ---- Level 1: pilih bahasa ----
  if (!lang || !isLanguageCode(lang)) {
    const counts = Object.fromEntries(
      LANGUAGES.map((l) => [l.code, quizzesByLanguage(l.code).length])
    ) as Record<LanguageCode, number>;

    return (
      <div className="space-y-6">
        <header className="flex items-center gap-3">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl"
            style={{ background: "var(--brand-soft)" }}
            aria-hidden
          >
            ✍️
          </span>
          <div>
            <h1 className="page-title">Latihan Soal</h1>
            <p className="muted text-sm">Pilih bahasa untuk mulai berlatih.</p>
          </div>
        </header>

        <LanguageGrid basePath="/quiz" counts={counts} itemLabel="paket" />
      </div>
    );
  }

  // ---- Level 2: daftar paket untuk bahasa terpilih ----
  const quizzes = quizzesByLanguage(lang);
  const doneCount = quizzes.filter((q) => best.has(q.id)).length;
  const scores = quizzes
    .map((q) => best.get(q.id))
    .filter((s): s is number => s !== undefined);
  const avg = scores.length
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : null;

  const chip = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.3rem",
    background: "var(--bg-soft)",
    color: "var(--muted)",
    border: "1px solid var(--line)",
  } as const;

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/quiz"
          className="muted text-sm transition-colors hover:text-[var(--text)]"
        >
          ← Latihan Soal
        </Link>
        <header className="mt-2 space-y-3.5">
          <div className="flex items-center gap-3">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl"
              style={{ background: "var(--brand-soft)" }}
              aria-hidden
            >
              {LANGUAGE_EMOJI[lang]}
            </span>
            <div>
              <h1 className="page-title">
                Latihan Soal · {LANGUAGE_LABEL[lang]}
              </h1>
              <p className="muted text-sm">
                {quizzes.length > 0
                  ? "Simulasi & latihan berpenilaian otomatis."
                  : "Belum ada paket soal untuk bahasa ini."}
              </p>
            </div>
          </div>

          {quizzes.length > 0 && (
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="badge" style={chip}>
                📦 {quizzes.length} paket
              </span>
              <span className="badge" style={chip}>
                ✓ {doneCount} selesai
              </span>
              {avg !== null && (
                <span className="badge" style={chip}>
                  📊 Rata-rata {avg}%
                </span>
              )}
              <span className="badge" style={chip}>
                🎯 KKM 70%
              </span>
            </div>
          )}
        </header>
      </div>

      {quizzes.length === 0 ? (
        <div className="card animate-fade-up p-12 text-center">
          <div className="text-5xl" aria-hidden>
            🗒️
          </div>
          <p className="mt-4 font-semibold">Belum ada paket soal</p>
          <p className="muted mx-auto mt-1 max-w-xs text-sm">
            Paket soal {LANGUAGE_LABEL[lang]} akan muncul di sini setelah
            ditambahkan.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {quizzes.map((qz, i) => {
            const score = best.get(qz.id);
            const passed = score !== undefined && score >= 70;
            const color = LEVEL_COLOR[qz.level];
            const groups = qz.sections ? sectionGroups(qz.sections) : [];
            const toeflPages: Record<string, string> = {
              "toefl-practice-1": "/quiz/test/toefl/toefltest1",
              "toefl-practice-2": "/quiz/test/toefl/toefltest2",
              "toefl-practice-3": "/quiz/test/toefl/toefltest3",
              "toefl-practice-4": "/quiz/test/toefl/toefltest4",
              "toefl-practice-5": "/quiz/test/toefl/toefltest5",
            };
            const href = toeflPages[qz.id] ?? `/quiz/${qz.id}`;

            return (
              <article
                key={qz.id}
                className="card card-hover animate-fade-up flex flex-col overflow-hidden"
                style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
              >
                <div
                  aria-hidden
                  style={{
                    height: "4px",
                    background: `linear-gradient(90deg, ${color}, ${color}55)`,
                  }}
                />

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className="badge"
                      style={{ background: `${color}1a`, color }}
                    >
                      {LEVEL_LABEL[qz.level]}
                    </span>
                    {score !== undefined && (
                      <span
                        className="badge"
                        style={{
                          background: passed
                            ? "var(--ok-soft)"
                            : "var(--warn-soft)",
                          color: passed ? "var(--ok)" : "var(--warn)",
                        }}
                      >
                        {passed ? "✓ Lulus" : "Terbaik"} {score}%
                      </span>
                    )}
                  </div>

                  <div className="mt-3.5 flex items-start gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl"
                      style={{ background: `${color}1a` }}
                      aria-hidden
                    >
                      🎓
                    </span>
                    <div className="min-w-0">
                      <h2 className="leading-snug font-bold">{qz.title}</h2>
                      <p className="muted mt-0.5 text-sm leading-snug">
                        {qz.description}
                      </p>
                    </div>
                  </div>

                  {groups.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {groups.map((g) => (
                        <span
                          key={g.id}
                          className="badge"
                          style={{
                            background: "var(--bg-soft)",
                            color: "var(--muted)",
                            border: "1px solid var(--line)",
                          }}
                        >
                          <span aria-hidden>{GROUP_ICON[g.id] ?? "•"}</span>
                          {g.title} {g.questionCount}
                        </span>
                      ))}
                    </div>
                  )}

                  {score !== undefined && (
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="muted font-medium">Nilai terbaik</span>
                        <span
                          className="font-bold tabular"
                          style={{
                            color: passed ? "var(--ok)" : "var(--warn)",
                          }}
                        >
                          {score}%
                        </span>
                      </div>
                      <div
                        className="mt-1.5 h-2 overflow-hidden rounded-full"
                        style={{ background: "var(--bg-soft)" }}
                        role="img"
                        aria-label={`Nilai terbaik ${score} persen`}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${score}%`,
                            background: passed ? "var(--ok)" : "var(--warn)",
                          }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="mt-auto flex items-center gap-3 pt-5">
                    <span className="muted text-xs font-medium">
                      {qz.questions.length} soal
                    </span>
                    <Link href={href} className="btn btn-primary ml-auto">
                      {score !== undefined ? "🔄 Ulangi" : "Mulai →"}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
