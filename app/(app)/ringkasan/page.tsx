import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getSummary, RANGES, resolveRange } from "@/lib/analytics";
import ActivityChart from "@/components/ActivityChart";

export const dynamic = "force-dynamic";

export default async function RingkasanPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const { range } = await searchParams;
  const period = resolveRange(range);

  const me = await requireUser();
  const s = await getSummary(me.id, period.days);

  // Bank Materi bisa kosong (0 materi) — hindari 0/0 = NaN.
  const progress = s.materialsTotal
    ? Math.round((s.materialsStudied / s.materialsTotal) * 100)
    : 0;
  const kosong = s.materialsStudied === 0 && s.quizAttempts === 0;

  const tiles = [
    {
      icon: "📚",
      value: `${s.materialsStudied}/${s.materialsTotal}`,
      label: "Materi dipelajari",
      color: "#4f46e5",
    },
    {
      icon: "⬇",
      value: s.downloads,
      label: "Berkas diunduh",
      color: "#0891b2",
    },
    {
      icon: "✍️",
      value: s.quizAttempts,
      label: "Latihan dikerjakan",
      color: "#9333ea",
    },
    {
      icon: "🎯",
      value: s.avgScore === null ? "—" : `${s.avgScore}%`,
      label: "Rata-rata nilai",
      color: s.avgScore !== null && s.avgScore >= 70 ? "#059669" : "#d97706",
    },
    {
      icon: "📅",
      value: s.activeDays,
      label: "Hari aktif",
      color: "#e11d48",
    },
    {
      icon: "🔥",
      value: s.streak,
      label: "Hari beruntun",
      color: "#ea580c",
    },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="page-title">Ringkasan Belajar</h1>
        <p className="muted text-sm">
          Rekap aktivitasmu selama{" "}
          {period.days ? period.label.toLowerCase() : "seluruh waktu"} terakhir.
        </p>
      </header>

      {/* Pemilih rentang waktu */}
      <div className="flex flex-wrap gap-2">
        {RANGES.map((r) => {
          const active = r.key === period.key;
          return (
            <Link
              key={r.key}
              href={r.key === "30d" ? "/ringkasan" : `/ringkasan?range=${r.key}`}
              className="badge px-3 py-1.5 transition-colors"
              style={{
                background: active ? "var(--brand)" : "var(--bg-soft)",
                color: active ? "#fff" : "var(--muted)",
                border: `1px solid ${active ? "var(--brand)" : "var(--line)"}`,
              }}
            >
              {r.label}
            </Link>
          );
        })}
      </div>

      {kosong ? (
        <div className="card animate-fade-up p-12 text-center">
          <div className="text-5xl" aria-hidden>
            📊
          </div>
          <p className="mt-4 font-semibold">
            Belum ada aktivitas pada rentang ini
          </p>
          <p className="muted mx-auto mt-1 max-w-sm text-sm">
            Buka satu materi atau kerjakan satu paket latihan soal — rekapnya
            akan langsung muncul di sini.
          </p>
          <div className="mt-5 flex justify-center gap-2">
            <Link href="/materials" className="btn btn-primary">
              Buka Video Pelajaran
            </Link>
            <Link href="/quiz" className="btn btn-ghost">
              Latihan soal
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
            {tiles.map((t, i) => (
              <div
                key={t.label}
                className="card animate-fade-up p-4"
                style={{ animationDelay: `${i * 35}ms` }}
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg"
                  style={{ background: `${t.color}1a` }}
                  aria-hidden
                >
                  {t.icon}
                </span>
                <p className="mt-2.5 text-xl font-bold" style={{ color: t.color }}>
                  {t.value}
                </p>
                <p className="muted text-sm">{t.label}</p>
              </div>
            ))}
          </div>

          <section className="card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">Aktivitas</h2>
              <div className="flex gap-3">
                <span className="badge" style={{ color: "var(--brand-text)" }}>
                  ● Materi
                </span>
                <span className="badge" style={{ color: "#9333ea" }}>
                  ● Latihan
                </span>
              </div>
            </div>
            <ActivityChart buckets={s.buckets} />
          </section>

          <div className="grid gap-4 lg:grid-cols-2">
            <section className="card p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold">Progres per kategori</h2>
                <span className="muted text-sm">{progress}% total</span>
              </div>
              <ul className="space-y-3">
                {s.perFolder.map((f) => {
                  const pct = Math.round((f.studied / f.total) * 100);
                  return (
                    <li key={f.folder}>
                      <div className="mb-1 flex items-center gap-2 text-sm">
                        <span className="flex-1 font-medium">{f.folder}</span>
                        <span className="muted text-sm">
                          {f.studied}/{f.total}
                        </span>
                      </div>
                      <div
                        className="h-1.5 overflow-hidden rounded-full"
                        style={{ background: "var(--bg-soft)" }}
                      >
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${pct}%`,
                            background:
                              pct === 100 ? "var(--ok)" : "var(--brand)",
                          }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="card p-5">
              <h2 className="mb-4 font-semibold">Nilai per paket soal</h2>
              {s.perQuiz.length ? (
                <ul className="space-y-3">
                  {s.perQuiz.map((q) => {
                    const good = q.best >= 70;
                    return (
                      <li key={q.id}>
                        <div className="mb-1 flex items-center gap-2 text-sm">
                          <span className="flex-1 truncate font-medium">
                            {q.title}
                          </span>
                          <span className="muted text-sm">{q.attempts}×</span>
                          <span
                            className="text-sm font-bold"
                            style={{ color: good ? "var(--ok)" : "var(--warn)" }}
                          >
                            {q.best}%
                          </span>
                        </div>
                        <div
                          className="h-1.5 overflow-hidden rounded-full"
                          style={{ background: "var(--bg-soft)" }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${q.best}%`,
                              background: good ? "var(--ok)" : "var(--warn)",
                            }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="muted text-sm">
                  Belum ada latihan yang dikerjakan pada rentang ini.
                </p>
              )}
            </section>
          </div>

          {s.notStudied.length > 0 && (
            <section className="card p-5">
              <h2 className="mb-1 font-semibold">Belum dipelajari</h2>
              <p className="muted mb-4 text-sm">
                {s.notStudied.length} materi berikut belum pernah kamu buka.
              </p>
              <div className="flex flex-wrap gap-2">
                {s.notStudied.map((m) => (
                  <Link
                    key={m.id}
                    href={`/materials?q=${encodeURIComponent(m.title)}`}
                    className="rounded-lg border px-3 py-2 text-sm transition-colors hover:border-[var(--line-strong)]"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <span className="muted mr-1.5 text-sm">{m.folder}</span>
                    {m.title}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
