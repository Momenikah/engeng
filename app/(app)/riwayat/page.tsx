import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { listAttempts } from "@/lib/attempts";
import { quizTitle } from "@/lib/catalog";

export const dynamic = "force-dynamic";

/** Hanya paket ini yang punya konversi skor, jadi hanya ini yang bersertifikat. */
const CERT_QUIZ_ID = "toefl-practice-1";

export default async function RiwayatPage() {
  const me = await requireUser();
  const rows = await listAttempts(me.id);
  const avg = rows.length
    ? Math.round(
        (rows.reduce((s, a) => s + a.score / Math.max(a.total, 1), 0) /
          rows.length) *
          100
      )
    : 0;
  const passed = rows.filter((a) => a.score / Math.max(a.total, 1) >= 0.7).length;

  const stats = [
    { value: rows.length, label: "Percobaan", color: "var(--brand)" },
    {
      value: `${avg}%`,
      label: "Rata-rata",
      color: avg >= 70 ? "var(--ok)" : "var(--warn)",
    },
    { value: passed, label: "Lulus (≥70%)", color: "var(--ok)" },
  ];

  if (!rows.length) {
    return (
      <div className="space-y-5">
        <header>
          <h1 className="page-title">Riwayat Nilai</h1>
          <p className="muted text-sm">Semua percobaan latihan soal kamu.</p>
        </header>
        <div className="card animate-fade-up p-12 text-center">
          <div className="text-5xl" aria-hidden>
            📈
          </div>
          <p className="mt-4 font-semibold">Belum ada riwayat</p>
          <p className="muted mx-auto mt-1 max-w-xs text-sm">
            Kerjakan satu paket latihan soal, nilainya akan muncul di sini.
          </p>
          <Link href="/quiz" className="btn btn-primary mt-5">
            Mulai latihan →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <header>
        <h1 className="page-title">Riwayat Nilai</h1>
        <p className="muted text-sm">Semua percobaan latihan soal kamu.</p>
      </header>

      <div className="grid grid-cols-3 gap-3">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="card animate-fade-up p-4"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <p className="text-2xl font-bold" style={{ color: s.color }}>
              {s.value}
            </p>
            <p className="muted text-xs">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Mobile: daftar kartu — tabel 4 kolom tidak muat di layar sempit. */}
      <ul className="card divide-y overflow-hidden sm:hidden" style={{ borderColor: "var(--line)" }}>
        {rows.map((a) => {
          const pct = Math.round((a.score / Math.max(a.total, 1)) * 100);
          const good = pct >= 70;
          return (
            <li key={a.id} className="p-4" style={{ borderColor: "var(--line)" }}>
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{quizTitle(a.quiz_id)}</p>
                  <p className="muted text-sm">
                    {new Date(a.created_at).toLocaleString("id-ID", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
                <span
                  className="badge"
                  style={{
                    background: good ? "var(--ok-soft)" : "var(--warn-soft)",
                    color: good ? "var(--ok)" : "var(--warn)",
                  }}
                >
                  {pct}% ({a.score}/{a.total})
                </span>
              </div>

              <div
                className="mt-2.5 h-1.5 overflow-hidden rounded-full"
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

              <div className="mt-3 flex gap-2">
                {a.quiz_id === CERT_QUIZ_ID && (
                  <a
                    href={`/api/certificate/${a.id}`}
                    download
                    className="btn btn-ghost btn-sm flex-1"
                  >
                    Sertifikat
                  </a>
                )}
                <Link
                  href={`/quiz/${a.quiz_id}`}
                  className="btn btn-ghost btn-sm flex-1"
                >
                  Ulangi →
                </Link>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="card hidden overflow-hidden sm:block">
        <div className="scroll-x">
          <table className="w-full">
            <thead>
              <tr
                className="border-b text-left"
                style={{
                  borderColor: "var(--line)",
                  background: "var(--bg-soft)",
                }}
              >
                <th className="muted p-3 text-sm font-semibold">Paket soal</th>
                <th className="muted p-3 text-sm font-semibold">Nilai</th>
                <th className="muted p-3 text-sm font-semibold">Tanggal</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((a) => {
                const pct = Math.round((a.score / Math.max(a.total, 1)) * 100);
                const good = pct >= 70;
                return (
                  <tr
                    key={a.id}
                    className="border-b last:border-0"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <td className="p-3 font-medium">{quizTitle(a.quiz_id)}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-1.5 w-16 overflow-hidden rounded-full"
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
                        <span
                          className="text-xs font-bold"
                          style={{ color: good ? "var(--ok)" : "var(--warn)" }}
                        >
                          {pct}%
                        </span>
                        <span className="muted text-xs">
                          ({a.score}/{a.total})
                        </span>
                      </div>
                    </td>
                    <td className="muted p-3 text-xs">
                      {new Date(a.created_at).toLocaleString("id-ID", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex justify-end gap-2">
                        {a.quiz_id === CERT_QUIZ_ID && (
                          <a
                            href={`/api/certificate/${a.id}`}
                    download
                            className="btn btn-ghost btn-sm"
                          >
                            Sertifikat
                          </a>
                        )}
                        <Link
                          href={`/quiz/${a.quiz_id}`}
                          className="btn btn-ghost btn-sm"
                        >
                          Ulangi →
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
