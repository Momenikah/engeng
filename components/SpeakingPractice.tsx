"use client";

import { useEffect, useState } from "react";

export type SpeakingTask = {
  seconds: number;
  prompt: string;
  checks: string[];
  audio: string;
};

export default function SpeakingPractice({ task }: { task: SpeakingTask }) {
  const [remaining, setRemaining] = useState(task.seconds);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [checked, setChecked] = useState<string[]>([]);
  const running = deadline !== null;

  useEffect(() => {
    if (deadline === null) return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(left);
      if (!left) setDeadline(null);
    };
    const timer = window.setInterval(tick, 200);
    return () => window.clearInterval(timer);
  }, [deadline]);

  function reset() {
    setDeadline(null);
    setRemaining(task.seconds);
    setChecked([]);
  }

  return (
    <section id="lisan" className="card space-y-4 p-5 sm:p-7">
      <h2 className="text-xl font-bold">Latihan lisan</h2>
      <p>{task.prompt}</p>
      <div className="space-y-3 rounded-2xl bg-[var(--brand-soft)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div role="timer" className="text-4xl font-bold tabular-nums">
              {String(Math.floor(remaining / 60)).padStart(2, "0")}:
              {String(remaining % 60).padStart(2, "0")}
            </div>
            <p role="status" className="text-sm">
              {!remaining
                ? "Waktu habis. Periksa jawabanmu."
                : running
                  ? "Silakan berbicara"
                  : remaining === task.seconds
                    ? "Siap berlatih"
                    : "Dijeda"}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {remaining > 0 && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  setDeadline(running ? null : Date.now() + remaining * 1000)
                }
              >
                {running
                  ? "Jeda"
                  : remaining === task.seconds
                    ? "Mulai timer"
                    : "Lanjutkan"}
              </button>
            )}
            <button type="button" className="btn btn-ghost" onClick={reset}>
              Ulangi sesi
            </button>
          </div>
        </div>
        <progress
          className="block h-2 w-full accent-teal-600"
          aria-label="Sisa waktu berbicara"
          max={task.seconds}
          value={remaining}
        />
        <p className="muted text-sm">
          Latihan mandiri tanpa rekaman mikrofon. Ulangi sesi untuk mengatur
          ulang timer dan centang.
        </p>
      </div>
      <fieldset className="space-y-2">
        <legend className="font-semibold">
          Penilaian mandiri · {checked.length} dari {task.checks.length}
        </legend>
        {task.checks.map((item) => (
          <label
            key={item}
            className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--line)] p-3 text-sm"
          >
            <input
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 accent-teal-600"
              checked={checked.includes(item)}
              onChange={() =>
                setChecked((prev) =>
                  prev.includes(item)
                    ? prev.filter((value) => value !== item)
                    : [...prev, item],
                )
              }
            />
            {item}
          </label>
        ))}
      </fieldset>
      <p className="muted text-sm" aria-live="polite">
        {checked.length === task.checks.length
          ? "Semua poin sudah dicentang. Coba sampaikan lagi tanpa teks."
          : "Centang hal yang sudah kamu sampaikan. Gunakan poin yang tersisa untuk percobaan berikutnya."}
      </p>
      <a href="#contoh-jawaban" className="btn btn-ghost">
        Bandingkan dengan audio contoh ↑
      </a>
    </section>
  );
}
