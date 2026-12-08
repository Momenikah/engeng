import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import LoginForm from "./LoginForm";

const HIGHLIGHTS = [
  { icon: "🎬", title: "Video Pelajaran", desc: "Video belajar per bahasa — Inggris, Mandarin, Arab, Jepang, Korea." },
  { icon: "✍️", title: "Latihan Soal", desc: "Dinilai otomatis, lengkap dengan pembahasan tiap soal." },
  { icon: "📈", title: "Riwayat Nilai", desc: "Pantau rata-rata dan progres belajarmu." },
];

export default async function LoginPage() {
  const me = await getCurrentUser().catch(() => null);
  const contact = process.env.SUPPORT_EMAIL;
  const supportEmail = contact && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ? contact : undefined;
  if (me) redirect("/");

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* Panel kiri — hanya tampil di layar lebar */}
      <section
        className="hidden flex-col justify-center gap-8 p-12 text-white lg:flex"
        style={{
          background:
            "linear-gradient(150deg, #4f46e5 0%, #6366f1 45%, #0ea5e9 100%)",
        }}
      >
        <div>
          <p className="text-4xl" aria-hidden>
            🎧
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight">
            Podcast Bahasa
          </h1>
          <p className="mt-3 max-w-sm text-white/80">
            Dengarkan, pahami, dan latih kemampuan bahasamu melalui video pelajaran serta latihan listening dan soal
            berpenilaian otomatis, dalam satu tempat.
          </p>
        </div>

        <ul className="space-y-4">
          {HIGHLIGHTS.map((h) => (
            <li key={h.title} className="flex gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-lg"
                aria-hidden
              >
                {h.icon}
              </span>
              <div>
                <p className="font-semibold">{h.title}</p>
                <p className="text-sm text-white/70">{h.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Panel kanan — form */}
      <section className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center lg:hidden">
            <div className="text-4xl" aria-hidden>
              🎧
            </div>
            <h1 className="mt-3 text-2xl font-bold">Podcast Bahasa</h1>
            <p className="muted mt-1 text-sm">
              Video pelajaran &amp; latihan soal banyak bahasa.
            </p>
          </div>

          <Suspense>
            <LoginForm supportEmail={supportEmail} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
