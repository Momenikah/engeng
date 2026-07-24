"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  // Nilai awal sudah dipasang oleh skrip di app/layout.tsx sebelum paint.
  useEffect(() => {
    setTheme(
      (document.documentElement.dataset.theme as Theme | undefined) ?? "light"
    );
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("englishlab-theme", next);
    setTheme(next);
  }

  return (
    <button
      onClick={toggle}
      className="btn btn-ghost btn-sm"
      title={theme === "dark" ? "Mode terang" : "Mode gelap"}
      aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
