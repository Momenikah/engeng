"use client";

import { useEffect, useState } from "react";

/**
 * Menyembunyikan header halaman tes (judul, deskripsi, ringkasan section)
 * selama section ujian sedang berjalan, supaya tidak mengganggu fokus.
 *
 * Mendengarkan event `englishlab:test-focus` yang sama dengan Sidebar —
 * di-dispatch oleh QuizRunner ketika `sectionStarted && !result`. Saat ujian
 * belum mulai atau sudah selesai, header kembali tampil seperti biasa.
 */
export default function CollapsibleExamHeader({
  children,
}: {
  children: React.ReactNode;
}) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    function onTestFocus(event: Event) {
      const detail = (event as CustomEvent<{ hidden?: boolean }>).detail;
      setHidden(Boolean(detail?.hidden));
    }

    window.addEventListener("englishlab:test-focus", onTestFocus);
    return () =>
      window.removeEventListener("englishlab:test-focus", onTestFocus);
  }, []);

  if (hidden) return null;
  return <>{children}</>;
}
