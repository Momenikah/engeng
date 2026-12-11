"use client";

import { useEffect, useState } from "react";

type Choice = "light" | "dark" | "system";

const STORAGE_KEY = "englishlab-theme";

const OPTIONS: { value: Choice; label: string; icon: string; hint: string }[] = [
  { value: "light", label: "Terang", icon: "☀️", hint: "Latar cerah" },
  { value: "dark", label: "Gelap", icon: "🌙", hint: "Nyaman di malam hari" },
  { value: "system", label: "Sistem", icon: "💻", hint: "Ikuti perangkat" },
];

const systemDark = () =>
  window.matchMedia("(prefers-color-scheme: dark)").matches;

function apply(choice: Choice) {
  const dark = choice === "system" ? systemDark() : choice === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

/** Pilihan tema terang / gelap / ikuti sistem. Disimpan di localStorage. */
export default function ThemePicker() {
  const [choice, setChoice] = useState<Choice | null>(null);

  // Nilai awal sudah dipasang oleh skrip di app/layout.tsx sebelum paint.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {}
    setChoice(saved === "light" || saved === "dark" ? saved : "system");
  }, []);

  function select(next: Choice) {
    try {
      if (next === "system") localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    apply(next);
    setChoice(next);
  }

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const step =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0;
    if (!step) return;
    event.preventDefault();
    const next = OPTIONS[(index + step + OPTIONS.length) % OPTIONS.length];
    select(next.value);
    const group = event.currentTarget.parentElement;
    (group?.querySelector(`[data-value="${next.value}"]`) as HTMLElement | null)?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label="Tema aplikasi"
      className="grid grid-cols-3 gap-2"
    >
      {OPTIONS.map((opt, i) => {
        const checked = choice === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            data-value={opt.value}
            aria-checked={checked}
            tabIndex={checked || (choice === null && i === 0) ? 0 : -1}
            onClick={() => select(opt.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className="flex flex-col items-center gap-1 rounded-xl border px-2 py-3 text-center transition-colors"
            style={{
              borderColor: checked ? "var(--brand)" : "var(--line)",
              background: checked ? "var(--brand-soft)" : "var(--bg-soft)",
              color: checked ? "var(--brand-text)" : "var(--text)",
              boxShadow: checked
                ? "0 0 0 3px color-mix(in srgb, var(--brand) 15%, transparent)"
                : undefined,
            }}
          >
            <span aria-hidden className="text-xl leading-none">
              {opt.icon}
            </span>
            <span className="text-sm font-semibold">{opt.label}</span>
            <span className="muted hidden text-xs sm:block">{opt.hint}</span>
          </button>
        );
      })}
    </div>
  );
}
