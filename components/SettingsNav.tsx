"use client";

import { useEffect, useState } from "react";

export type SettingsSection = { id: string; label: string; icon: string };

/**
 * Tab bagian pengaturan yang menempel saat di-scroll dan menandai
 * bagian yang sedang terlihat (scroll-spy).
 */
export default function SettingsNav({ sections }: { sections: SettingsSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;

    const fromHash = window.location.hash.slice(1);
    if (sections.some((s) => s.id === fromHash)) setActive(fromHash);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // Bagian dianggap "aktif" saat berada di sepertiga atas layar.
      { rootMargin: "-20% 0px -60% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="Bagian pengaturan"
      className="card sticky top-20 z-20 p-1.5 md:top-6"
      style={{ background: "color-mix(in srgb, var(--card) 92%, transparent)", backdropFilter: "blur(8px)" }}
    >
      <ul className="scroll-x flex gap-1">
        {sections.map((s) => {
          const current = active === s.id;
          return (
            <li key={s.id} className="flex-1">
              <a
                href={`#${s.id}`}
                onClick={() => setActive(s.id)}
                aria-current={current ? "location" : undefined}
                className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                style={{
                  background: current ? "var(--brand-soft)" : "transparent",
                  color: current ? "var(--brand-text)" : "var(--muted)",
                }}
              >
                <span aria-hidden>{s.icon}</span>
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
