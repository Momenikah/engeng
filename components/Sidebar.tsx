"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { LANGUAGES } from "@/lib/catalog";

const LINKS = [
  { href: "/speaking", label: "Latihan Pengucapan", icon: "🎧", adminOnly: false, languages: false },
  { href: "/account", label: "Keamanan Akun", icon: "🔐", adminOnly: false, languages: false },
  { href: "/", label: "Dashboard", icon: "🏠", adminOnly: false, languages: false },
  { href: "/materials", label: "Video Pelajaran", icon: "🎬", adminOnly: false, languages: true },
  { href: "/quiz", label: "Latihan Soal", icon: "✍️", adminOnly: false, languages: true },
  { href: "/ringkasan", label: "Ringkasan", icon: "📊", adminOnly: false, languages: false },
  { href: "/riwayat", label: "Riwayat Nilai", icon: "📈", adminOnly: false, languages: false },
  { href: "/admin", label: "Kelola User", icon: "👥", adminOnly: true, languages: false },
];

export default function Sidebar({
  isAdmin,
  name,
  email,
  signOutButton,
}: {
  isAdmin: boolean;
  name: string;
  email: string;
  /** Form sign-out dirender di server agar server action tetap dipakai. */
  signOutButton: React.ReactNode;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentLang = searchParams.get("lang");
  const [open, setOpen] = useState(false);
  const [testFocusHidden, setTestFocusHidden] = useState(false);
  // Submenu bahasa: state expand eksplisit (override default per-section).
  const [subOpen, setSubOpen] = useState<Record<string, boolean>>({});
  // Default terbuka saat sedang di section itu; bisa di-toggle manual.
  const isSubOpen = (href: string) => subOpen[href] ?? pathname.startsWith(href);

  // Tutup drawer setiap kali pindah halaman.
  useEffect(() => {
    setOpen(false);
    setTestFocusHidden(false);
  }, [pathname]);

  useEffect(() => {
    function onTestFocus(event: Event) {
      const detail = (event as CustomEvent<{ hidden?: boolean }>).detail;
      setTestFocusHidden(Boolean(detail?.hidden));
      if (detail?.hidden) setOpen(false);
    }

    window.addEventListener("englishlab:test-focus", onTestFocus);
    return () => window.removeEventListener("englishlab:test-focus", onTestFocus);
  }, []);

  const links = LINKS.filter((l) => !l.adminOnly || isAdmin);
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const nav = (
    <nav className="flex flex-col gap-1">
      {links.map((link) => {
        const active =
          link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

        // Menu biasa (tanpa submenu bahasa).
        if (!link.languages) {
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={active ? "page" : undefined}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors"
              style={{
                background: active ? "var(--brand)" : "transparent",
                color: active ? "#fff" : "var(--text)",
                boxShadow: active ? "var(--shadow-sm)" : undefined,
              }}
            >
              <span aria-hidden>{link.icon}</span>
              {link.label}
            </Link>
          );
        }

        // Menu dengan submenu bahasa (Video Pelajaran, Latihan Soal).
        const expanded = isSubOpen(link.href);
        // "Aktif" untuk induk hanya bila di landing (tanpa ?lang).
        const parentActive = active && !currentLang;
        return (
          <div key={link.href}>
            <div
              className="flex items-center rounded-xl transition-colors"
              style={{
                background: parentActive ? "var(--brand)" : "transparent",
                boxShadow: parentActive ? "var(--shadow-sm)" : undefined,
              }}
            >
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={parentActive ? "page" : undefined}
                className="flex flex-1 items-center gap-2.5 px-3 py-2.5 text-sm font-medium"
                style={{ color: parentActive ? "#fff" : "var(--text)" }}
              >
                <span aria-hidden>{link.icon}</span>
                {link.label}
              </Link>
              <button
                type="button"
                onClick={() =>
                  setSubOpen((s) => ({ ...s, [link.href]: !expanded }))
                }
                aria-label={`${expanded ? "Tutup" : "Buka"} daftar bahasa ${link.label}`}
                aria-expanded={expanded}
                className="px-2.5 py-2.5 text-xs"
                style={{ color: parentActive ? "#fff" : "var(--muted)" }}
              >
                {expanded ? "▾" : "▸"}
              </button>
            </div>

            {expanded && (
              <div
                className="mt-1 mb-1 ml-5 flex flex-col gap-0.5 border-l pl-2"
                style={{ borderColor: "var(--line)" }}
              >
                {LANGUAGES.map((lng) => {
                  const childActive = active && currentLang === lng.code;
                  return (
                    <Link
                      key={lng.code}
                      href={`${link.href}?lang=${lng.code}`}
                      onClick={() => setOpen(false)}
                      aria-current={childActive ? "page" : undefined}
                      className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors"
                      style={{
                        background: childActive
                          ? "var(--brand-soft)"
                          : "transparent",
                        color: childActive
                          ? "var(--brand-text)"
                          : "var(--muted)",
                        fontWeight: childActive ? 600 : 500,
                      }}
                    >
                      <span aria-hidden>{lng.emoji}</span>
                      {lng.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );

  const account = (
    <div
      className="rounded-xl border p-3"
      style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
    >
      <div className="flex items-center gap-2.5">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
          style={{ background: "var(--brand)" }}
          aria-hidden
        >
          {initials || "?"}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="muted truncate text-xs">{email}</p>
        </div>
      </div>
      <span
        className="badge mt-2.5"
        style={{
          background: isAdmin ? "var(--brand-soft)" : "var(--bg)",
          color: isAdmin ? "var(--brand-text)" : "var(--muted)",
        }}
      >
        {isAdmin ? "👑 Admin" : "🎓 Siswa"}
      </span>
      <div className="mt-3">{signOutButton}</div>
    </div>
  );

  return (
    <>
      {/* Bar atas — hanya di layar kecil */}
      <header
        className="card sticky top-0 z-30 flex items-center gap-2 p-3 md:hidden"
        hidden={testFocusHidden}
        style={{ display: testFocusHidden ? "none" : undefined }}
      >
        <button
          onClick={() => setOpen(true)}
          className="btn btn-ghost btn-icon"
          aria-label="Buka menu"
          aria-expanded={open}
        >
          ☰
        </button>
        <Link href="/" className="flex flex-1 items-center gap-2">
          <span className="text-xl" aria-hidden>
            🌐
          </span>
          <span className="font-bold">Podcast Bahasa</span>
        </Link>
        <ThemeToggle />
      </header>

      {/* Drawer mobile */}
      {open && (
        <div
          className="animate-fade-in fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        >
          <aside
            className="animate-pop-in flex h-full w-72 max-w-[85%] flex-col gap-4 p-4"
            style={{ background: "var(--card)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-1">
              <span className="text-lg font-bold">🌐 Podcast Bahasa</span>
              <button
                onClick={() => setOpen(false)}
                className="btn btn-ghost btn-icon btn-sm"
                aria-label="Tutup menu"
              >
                ✕
              </button>
            </div>
            {nav}
            <div className="mt-auto">{account}</div>
          </aside>
        </div>
      )}

      {/* Sidebar desktop */}
      <aside
        className="card sticky top-6 hidden h-[calc(100vh-3rem)] w-64 shrink-0 flex-col p-4 md:flex"
        hidden={testFocusHidden}
        style={{ display: testFocusHidden ? "none" : undefined }}
      >
        <div className="mb-6 flex items-center justify-between px-1">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden>
              🌐
            </span>
            <span className="text-lg font-bold tracking-tight">
              Podcast Bahasa
            </span>
          </Link>
          <ThemeToggle />
        </div>
        {nav}
        <div className="mt-auto">{account}</div>
      </aside>

      {testFocusHidden && (
        <button
          type="button"
          onClick={() => setTestFocusHidden(false)}
          className="btn btn-ghost fixed left-3 top-3 z-40 shadow-sm"
          style={{ background: "var(--card)", borderColor: "var(--line)" }}
          aria-label="Tampilkan menu"
        >
          Menu
        </button>
      )}
    </>
  );
}
