"use client";

import type { RefObject } from "react";

export default function ArabicKeyboard({
  field,
  onEdit,
}: {
  field: RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
  onEdit: (text: string) => void;
}) {
  function edit(key: string) {
    const el = field.current;
    if (!el) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? start;
    const from = key === "⌫" && start === end ? Math.max(0, start - 1) : start;
    const insert = key === "⌫" ? "" : key;
    const value = el.value.slice(0, from) + insert + el.value.slice(end);
    onEdit(value);
    requestAnimationFrame(() => {
      el.focus({ preventScroll: true });
      el.setSelectionRange(from + insert.length, from + insert.length);
    });
  }
  return (
    <details className="rounded-xl border border-[var(--line)] p-3">
      <summary className="cursor-pointer font-semibold text-sm">
        Keyboard Arab
      </summary>
      <div dir="rtl" className="grid grid-cols-7 gap-1 pt-3 sm:grid-cols-10">
        {Array.from("ابتثجحخدذرزسشصضطظعغفقكلمنهويءأإآؤئةى").map((key) => (
          <button
            type="button"
            key={key}
            lang="ar"
            className="cursor-pointer rounded-lg bg-[var(--brand-soft)] py-2 text-xl"
            onClick={() => edit(key)}
          >
            {key}
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <button
          type="button"
          className="btn btn-ghost flex-1"
          onClick={() => edit(" ")}
        >
          Spasi
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => edit("⌫")}
        >
          ⌫ Hapus
        </button>
      </div>
    </details>
  );
}
