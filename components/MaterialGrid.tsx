"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";
import { markMaterial } from "@/app/(app)/materials/actions";
import type { StudiedInfo } from "@/lib/materials";
import {
  KIND_COLOR,
  KIND_ICON,
  KIND_LABEL,
  type Material,
} from "@/lib/catalog-public";

/** Ubah tautan YouTube biasa menjadi URL embed. */
function toEmbed(url: string): string {
  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/
  );
  return yt ? `https://www.youtube.com/embed/${yt[1]}` : url;
}

export default function MaterialGrid({
  materials,
  studied,
}: {
  materials: Material[];
  studied: Record<string, StudiedInfo>;
}) {
  const [viewer, setViewer] = useState<Material | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  // Tandai centang seketika, tanpa menunggu server — pencatatannya sendiri
  // berjalan di latar belakang.
  const [marked, setMarked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  function track(m: Material, action: "open" | "download") {
    setMarked((s) => ({ ...s, [m.id]: true }));
    void markMaterial(m.id, action);
  }

  /**
   * Chrome di Android tidak bisa merender PDF di dalam iframe — hasilnya
   * halaman kosong. Di perangkat sentuh, PDF dibuka di tab baru saja.
   */
  function open(m: Material) {
    track(m, "open");
    if (isTouch && m.kind === "pdf") {
      window.open(m.url, "_blank", "noopener");
      return;
    }
    setViewer(m);
  }

  if (!materials.length) {
    return (
      <div className="card animate-fade-up p-12 text-center">
        <div className="text-5xl" aria-hidden>
          🔍
        </div>
        <p className="mt-4 font-semibold">Tidak ada materi yang cocok</p>
        <p className="muted mx-auto mt-1 max-w-xs text-sm">
          Coba kata kunci lain, atau reset filter untuk melihat semua materi.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* 2 kolom di ponsel, 3 kolom di tablet ke atas (kartu lebih lega). */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {materials.map((m, i) => {
          const color = KIND_COLOR[m.kind];
          const info = studied[m.id];
          const done = Boolean(info) || marked[m.id];
          const downloaded = info?.downloaded || false;

          return (
            <article
              key={m.id}
              className="card card-hover animate-fade-up relative flex flex-col overflow-hidden p-3 sm:p-4"
              style={{
                animationDelay: `${Math.min(i, 8) * 35}ms`,
                borderColor: done ? "var(--ok)" : undefined,
              }}
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 z-10 h-1"
                style={{ background: done ? "var(--ok)" : color }}
              />

              {m.cover && (
                <div className="-mx-3 -mt-3 mb-2.5 sm:-mx-4 sm:-mt-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.cover}
                    alt=""
                    loading="lazy"
                    className="h-40 w-full object-contain md:h-48 lg:h-56"
                    style={{ background: "var(--bg-soft)" }}
                  />
                </div>
              )}

              <div className="flex items-start justify-between gap-2">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-lg sm:h-10 sm:w-10"
                  style={{ background: `${color}1a` }}
                  aria-hidden
                >
                  {KIND_ICON[m.kind]}
                </span>

                {done && (
                  <span
                    className="badge"
                    style={{ background: "var(--ok-soft)", color: "var(--ok)" }}
                    title={
                      info
                        ? `Terakhir dibuka ${new Date(info.lastAt).toLocaleDateString("id-ID")}`
                        : "Baru saja dibuka"
                    }
                  >
                    ✓ Dipelajari
                  </span>
                )}
              </div>

              <h3 className="mt-2.5 line-clamp-2 leading-snug font-semibold">
                {m.title}
              </h3>

              <div className="mt-1.5 flex flex-wrap items-center gap-1">
                <span className="badge" style={{ background: `${color}1a`, color }}>
                  {KIND_LABEL[m.kind]}
                </span>
                <span
                  className="badge"
                  style={{ background: "var(--bg-soft)", color: "var(--muted)" }}
                >
                  {m.folder}
                </span>
                {downloaded && (
                  <span
                    className="badge"
                    style={{ background: "var(--bg-soft)", color: "var(--muted)" }}
                    title="Berkas ini sudah kamu unduh"
                  >
                    ⬇ Terunduh
                  </span>
                )}
              </div>

              {/* Tinggi dipatok agar semua kartu sejajar; teks yang lebih
                  panjang digulir di dalam kotaknya sendiri, tidak terpotong. */}
              <div
                className="scroll-y mt-2.5 hidden rounded-lg px-2 py-1.5 sm:block"
                style={{ background: "var(--bg-soft)", maxHeight: "4.75rem" }}
              >
                <p className="muted text-sm leading-relaxed">{m.description}</p>
              </div>

              <div className="mt-3 flex flex-1 items-end gap-1.5">
                {m.kind === "video" ? (
                  // Video (mis. YouTube) diputar di dalam modal — embed, bukan tab baru.
                  <button
                    onClick={() => open(m)}
                    className="btn btn-primary flex-1"
                  >
                    ▶ Tonton
                  </button>
                ) : m.external ? (
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track(m, "download")}
                    className="btn btn-primary flex-1"
                  >
                    {m.kind === "doc" ? "📂 Buka folder ↗" : "⬇ Unduh ↗"}
                  </a>
                ) : m.kind === "doc" ? (
                  <a
                    href={m.url}
                    download
                    onClick={() => track(m, "download")}
                    className="btn btn-primary flex-1"
                  >
                    ⬇ Unduh
                  </a>
                ) : (
                  <button
                    onClick={() => open(m)}
                    className="btn btn-primary flex-1"
                  >
                    📖 Baca
                  </button>
                )}
                {!m.external && m.kind !== "doc" && m.kind !== "video" && (
                  <a
                    href={m.url}
                    download
                    onClick={() => track(m, "download")}
                    className="btn btn-ghost btn-icon"
                    title={`Unduh ${m.title}`}
                    aria-label={`Unduh ${m.title}`}
                  >
                    ⬇
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {viewer && (
        <Modal title={viewer.title} size="full" onClose={() => setViewer(null)}>
          <div className="flex-1 bg-black">
            <iframe
              title={viewer.title}
              src={viewer.external ? toEmbed(viewer.url) : viewer.url}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
          <div
            className="flex shrink-0 items-center justify-between gap-3 border-t px-4 py-2.5"
            style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
          >
            <p className="muted text-sm">Tekan Esc untuk menutup</p>
            <a
              href={viewer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              Buka di tab baru ↗
            </a>
          </div>
        </Modal>
      )}
    </>
  );
}
