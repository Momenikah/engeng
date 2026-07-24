"use client";

import type { Bucket } from "@/lib/analytics";

/**
 * Bar chart bertumpuk sederhana, dibuat dengan div — tanpa pustaka chart,
 * supaya bundel tetap ringan dan warnanya ikut token tema.
 */
export default function ActivityChart({ buckets }: { buckets: Bucket[] }) {
  const max = Math.max(1, ...buckets.map((b) => b.materials + b.quizzes));

  return (
    <div className="scroll-x -mx-1 px-1">
      <div
        className="flex min-w-full items-end gap-1.5"
        style={{ height: 160 }}
        role="img"
        aria-label={`Grafik aktivitas: ${buckets
          .map((b) => `${b.label} ${b.materials} materi ${b.quizzes} latihan`)
          .join(", ")}`}
      >
        {buckets.map((b, i) => {
          const total = b.materials + b.quizzes;
          const h = (total / max) * 100;
          return (
            <div
              key={i}
              className="flex min-w-8 flex-1 flex-col items-center gap-1.5"
              title={`${b.label}: ${b.materials} materi, ${b.quizzes} latihan`}
            >
              <span className="muted text-sm font-semibold">
                {total || ""}
              </span>

              <div
                className="flex w-full flex-col justify-end overflow-hidden rounded-md"
                style={{ height: `${h}%`, minHeight: total ? 6 : 2 }}
              >
                {b.quizzes > 0 && (
                  <div
                    style={{
                      height: `${(b.quizzes / total) * 100}%`,
                      background: "#9333ea",
                    }}
                  />
                )}
                {b.materials > 0 && (
                  <div
                    style={{
                      height: `${(b.materials / total) * 100}%`,
                      background: "var(--brand)",
                    }}
                  />
                )}
                {total === 0 && (
                  <div className="h-full" style={{ background: "var(--line)" }} />
                )}
              </div>

              <span className="muted text-sm whitespace-nowrap">{b.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
