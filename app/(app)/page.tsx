import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { listAttempts } from "@/lib/attempts";
import {
  countByKind,
  KIND_COLOR,
  KIND_ICON,
  KIND_LABEL,
  LEVEL_COLOR,
  LEVEL_LABEL,
  MATERIALS,
  QUIZZES,
  quizTitle,
  type MaterialKind,
} from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const me = await requireUser();
  const rows = await listAttempts(me.id);
  const recent = rows.slice(0, 4);
  const counts = countByKind();

  const avg = rows.length
    ? Math.round(
        (rows.reduce((s, a) => s + a.score / Math.max(a.total, 1), 0) /
          rows.length) *
          100
      )
    : null;

  // Paket soal yang belum pernah dikerjakan — jadi saran langkah berikutnya.
  const done = new Set(rows.map((a) => a.quiz_id));
  const nextQuiz = QUIZZES.find((q) => !done.has(q.id));

  const tiles = [
    ...(Object.keys(counts) as MaterialKind[]).map((k) => ({
      key: k,
      icon: KIND_ICON[k],
      color: KIND_COLOR[k],
      value: counts[k],
      label: KIND_LABEL[k],
      href: `/materials?kind=${k}`,
    })),
    {
      key: "quiz",
      icon: "✍️",
      color: "#4f46e5",
      value: QUIZZES.length,
      label: "Paket soal",
      href: "/quiz",
    },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="page-title">Halo, {me.fullName} 👋</h1>
        <p className="muted text-sm">
          Semua materi dan latihan soal sudah tersedia — tinggal dipakai.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((t, i) => (
          <Link
            key={t.key}
            href={t.href}
            className="card card-hover animate-fade-up p-4"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl text-lg"
              style={{ background: `${t.color}1a` }}
              aria-hidden
            >
              {t.icon}
            </span>
            <p className="mt-3 text-2xl font-bold">{t.value}</p>
            <p className="muted text-xs">{t.label}</p>
          </Link>
        ))}
      </div>

      {/* Ajakan langkah berikutnya */}
      {nextQuiz && (
        <Link
          href={`/quiz/${nextQuiz.id}`}
          className="card card-hover animate-fade-up flex flex-wrap items-center gap-4 p-5"
          style={{
            borderColor: "var(--brand)",
            background: "var(--brand-soft)",
          }}
        >
          <span className="text-3xl" aria-hidden>
            🎯
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold" style={{ color: "var(--brand-text)" }}>
              LANJUTKAN BELAJAR
            </p>
            <p className="font-semibold">{nextQuiz.title}</p>
            <p className="muted text-xs">
              {nextQuiz.questions.length} soal ·{" "}
              {LEVEL_LABEL[nextQuiz.level]} · belum pernah dikerjakan
            </p>
          </div>
          <span className="btn btn-primary">Mulai →</span>
        </Link>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Materi tersedia</h2>
            <Link
              href="/materials"
              className="text-xs font-semibold"
              style={{ color: "var(--brand-text)" }}
            >
              Lihat semua →
            </Link>
          </div>
          <ul className="space-y-1">
            {MATERIALS.slice(0, 5).map((m) => (
              <li key={m.id}>
                <Link
                  href="/materials"
                  className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-[var(--bg-soft)]"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: `${KIND_COLOR[m.kind]}1a` }}
                    aria-hidden
                  >
                    {KIND_ICON[m.kind]}
                  </span>
                  <span className="flex-1 truncate">{m.title}</span>
                  <span className="muted text-xs">{m.folder}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Nilai terakhir</h2>
            {avg !== null && (
              <span
                className="badge"
                style={{
                  background: avg >= 70 ? "var(--ok-soft)" : "var(--warn-soft)",
                  color: avg >= 70 ? "var(--ok)" : "var(--warn)",
                }}
              >
                Rata-rata {avg}%
              </span>
            )}
          </div>

          {recent.length ? (
            <ul className="space-y-2.5">
              {recent.map((a) => {
                const pct = Math.round((a.score / Math.max(a.total, 1)) * 100);
                const good = pct >= 70;
                return (
                  <li key={a.id}>
                    <div className="mb-1 flex items-center gap-2 text-sm">
                      <span className="flex-1 truncate">
                        {quizTitle(a.quiz_id)}
                      </span>
                      <span
                        className="text-xs font-bold"
                        style={{ color: good ? "var(--ok)" : "var(--warn)" }}
                      >
                        {a.score}/{a.total}
                      </span>
                    </div>
                    <div
                      className="h-1.5 overflow-hidden rounded-full"
                      style={{ background: "var(--bg-soft)" }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          background: good ? "var(--ok)" : "var(--warn)",
                        }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="py-6 text-center">
              <p className="text-3xl" aria-hidden>
                ✍️
              </p>
              <p className="muted mt-2 text-sm">Belum ada percobaan.</p>
              <Link href="/quiz" className="btn btn-primary btn-sm mt-3">
                Mulai latihan
              </Link>
            </div>
          )}
        </section>
      </div>

      {/* Ringkasan tingkat kesulitan paket soal */}
      <section className="card p-5">
        <h2 className="mb-4 font-semibold">Paket latihan soal</h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {QUIZZES.map((qz) => (
            <Link
              key={qz.id}
              href={`/quiz/${qz.id}`}
              className="rounded-xl border p-3 transition-colors hover:border-[var(--line-strong)]"
              style={{ borderColor: "var(--line)" }}
            >
              <span
                className="badge"
                style={{
                  background: `${LEVEL_COLOR[qz.level]}1a`,
                  color: LEVEL_COLOR[qz.level],
                }}
              >
                {LEVEL_LABEL[qz.level]}
              </span>
              <p className="mt-2 text-sm font-semibold">{qz.title}</p>
              <p className="muted text-xs">{qz.questions.length} soal</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
