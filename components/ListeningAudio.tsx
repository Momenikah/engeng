"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Pemutar audio Listening dengan aturan tes sungguhan: audio hanya diputar
 * SEKALI, tidak bisa dijeda, dimundurkan, atau diulang. Karena itu kontrol
 * bawaan browser tidak dipakai — kontrol itu mengizinkan scrub dan replay.
 */
export default function ListeningAudio({
  src,
  label,
}: {
  src: string;
  label: string;
}) {
  const ref = useRef<HTMLAudioElement>(null);
  const [state, setState] = useState<"idle" | "playing" | "ended">("idle");
  const [now, setNow] = useState(0);
  const [duration, setDuration] = useState(0);

  // Audio tidak boleh dijeda atau dimundurkan di tengah jalan.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onPause = () => {
      if (state === "playing" && !el.ended) void el.play().catch(() => {});
    };
    const onSeeking = () => {
      // Browser/tombol media bisa memicu seek; kembalikan ke posisi berjalan.
      if (state === "playing" && Math.abs(el.currentTime - now) > 1.5) {
        el.currentTime = now;
      }
    };
    el.addEventListener("pause", onPause);
    el.addEventListener("seeking", onSeeking);
    return () => {
      el.removeEventListener("pause", onPause);
      el.removeEventListener("seeking", onSeeking);
    };
  }, [state, now]);

  const fmt = (s: number) => {
    if (!Number.isFinite(s)) return "--:--";
    const m = Math.floor(s / 60);
    return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  };

  const pct = duration ? (now / duration) * 100 : 0;

  return (
    <div
      className="rounded-xl border p-3"
      style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold">Audio — {label}</p>
        <p className="muted text-xs tabular">
          {fmt(now)} / {fmt(duration)}
        </p>
      </div>

      <audio
        ref={ref}
        src={src}
        preload="auto"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setNow(e.currentTarget.currentTime)}
        onEnded={() => setState("ended")}
      />

      <div
        className="mt-2 h-1.5 overflow-hidden rounded-full"
        style={{ background: "var(--line)" }}
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${pct}%`, background: "var(--brand)" }}
        />
      </div>

      {state === "idle" && (
        <>
          <button
            onClick={() => {
              setState("playing");
              void ref.current?.play().catch(() => setState("idle"));
            }}
            className="btn btn-primary mt-3"
          >
            Putar audio
          </button>
          <p className="muted mt-2 text-xs">
            Seperti tes sungguhan: audio hanya diputar <strong>sekali</strong>,
            tidak bisa dijeda atau diulang. Pastikan kamu siap sebelum menekan
            tombol ini.
          </p>
        </>
      )}

      {state === "playing" && (
        <p className="muted mt-2 text-xs">
          Audio sedang berjalan. Jawab sambil mendengarkan.
        </p>
      )}

      {state === "ended" && (
        <p className="muted mt-2 text-xs">
          Audio selesai. Lanjutkan menjawab sampai waktu section habis.
        </p>
      )}
    </div>
  );
}
