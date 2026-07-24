"use client";

import { useEffect, useRef } from "react";

/**
 * Dialog dasar: tutup dengan Esc atau klik backdrop, fokus pindah ke dalam,
 * dan scroll body dikunci selama terbuka.
 */
export default function Modal({
  title,
  onClose,
  children,
  size = "md",
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  size?: "md" | "full";
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("modal-open");
    panelRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("modal-open");
    };
  }, [onClose]);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className={`card animate-pop-in flex w-full flex-col overflow-hidden outline-none ${
          size === "full" ? "h-full max-w-5xl" : "max-w-md"
        }`}
        style={{ boxShadow: "var(--shadow-lg)" }}
      >
        <div
          className="flex shrink-0 items-center justify-between gap-3 border-b px-4 py-3"
          style={{ borderColor: "var(--line)" }}
        >
          <h2 className="truncate font-semibold">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Tutup"
            className="btn btn-ghost btn-icon btn-sm"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
