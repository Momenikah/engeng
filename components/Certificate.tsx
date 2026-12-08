"use client";

import type { ConvertedScoreResult } from "@/lib/quiz";

/**
 * Sertifikat versi layar. Tata letak, font, dan ornamennya dibuat sama dengan
 * versi PDF di lib/certificatePdf.tsx (itu yang diunduh & dilampirkan ke email)
 * — kalau salah satu diubah, ubah keduanya.
 *
 * Font: Cinzel (judul), EB Garamond (teks), Great Vibes (nama) — lisensi OFL,
 * didaftarkan lewat @font-face di app/globals.css.
 *
 * PENTING — diterbitkan atas nama Podcast Bahasa dan berlabel simulasi, BUKAN
 * tiruan sertifikat resmi ETS. Skornya dari latihan mandiri tanpa pengawas.
 */
export default function Certificate({
  name,
  serial,
  issuedAt,
  score,
  testLabel = "TOEFL ITP® Practice Test 1",
  issuer = "Podcast Bahasa",
  place = "Online",
}: {
  name: string;
  serial: string;
  issuedAt: string;
  score: ConvertedScoreResult;
  testLabel?: string;
  issuer?: string;
  place?: string;
}) {
  const tanggal = new Date(issuedAt).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="cert">
      <div className="ribbon">
        <div className="paper">
          <div className="inner">
            <Watermark />
            <header className="head">
              <div>
                <p className="brand">
                  <span className="mark">✦</span> {issuer}
                </p>
                <p className="brand-sub">
                  TOEFL ITP® Practice Test — Simulation
                </p>
              </div>
              <p className="serial">No. {serial}</p>
            </header>

            <div className="center">
              <h2 className="title">Certificate of Achievement</h2>
              <Rule />

              <p className="intro">This is to certify that</p>
              <p className="name">{name}</p>
              <Rule wide />

              <p className="intro">
                achieved the following scores on the simulation of the
              </p>
              <p className="test">{testLabel}</p>

              <div className="scores">
                {score.sections.map((s) => (
                  <div key={s.id} className="row">
                    <span className="label">{s.title}</span>
                    <span className="dots" />
                    <span className="raw">
                      ({s.raw}/{s.total})
                    </span>
                    <span className="value">{s.scaled}</span>
                  </div>
                ))}
                <div className="row total">
                  <span className="label">Level 1 Total Score</span>
                  <span className="dots" />
                  <span className="value big">{score.totalLabel}</span>
                </div>
              </div>
            </div>

            <footer className="foot">
              <div className="auspices">
                <p>Under the auspices of:</p>
                <p className="strong">{issuer}</p>
                <p>At: {place}</p>
                <p>Date: {tanggal}</p>
              </div>
              <Seal />
              <div className="sign">
                <span className="sign-script">{issuer}</span>
                <span className="sign-line" />
                <p className="program">The {issuer} Practice Program</p>
                <p className="sign-role">Authorized Signature</p>
              </div>
            </footer>

            <p className="note">
              Hasil simulasi latihan mandiri tanpa pengawas, diterbitkan oleh{" "}
              {issuer}. Ini <strong>bukan</strong> skor resmi TOEFL ITP® dan
              bukan laporan skor dari ETS. TOEFL dan TOEFL ITP adalah merek
              terdaftar milik Educational Testing Service (ETS), yang tidak
              berafiliasi dengan {issuer} dan tidak mengesahkan dokumen ini.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .cert {
          margin-top: 1.25rem;
          color: #1f1f1f;
          font-family: "EB Garamond", Georgia, serif;
        }
        /* Pita emas berukir */
        .ribbon {
          padding: 22px;
          background-color: #b8952f;
          background-image:
            repeating-linear-gradient(
              68deg,
              rgba(220, 192, 106, 0.9) 0 1px,
              rgba(220, 192, 106, 0) 1px 15px
            ),
            repeating-linear-gradient(
              112deg,
              rgba(138, 111, 30, 0.9) 0 1px,
              rgba(138, 111, 30, 0) 1px 15px
            );
          border-radius: 8px;
          box-shadow: 0 12px 34px rgba(0, 0, 0, 0.14);
        }
        .paper {
          background: #fff;
          border: 1.6px solid #8a6f1e;
          padding: 6px;
        }
        .inner {
          position: relative;
          overflow: hidden;
          border: 0.8px solid #b8952f;
          padding: 2rem 2.5rem 1rem;
          text-align: center;
        }

        /* Isi berada di atas watermark (roset di-inline-style di komponennya). */
        .head,
        .center,
        .foot,
        .note {
          position: relative;
          z-index: 1;
        }

        .head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
          text-align: left;
        }
        .brand {
          font-family: "Cinzel", Georgia, serif;
          font-weight: 700;
          font-size: 1.1rem;
          letter-spacing: 0.12em;
          color: #23235c;
        }
        .mark {
          color: #23235c;
        }
        .brand-sub {
          margin-top: 0.2rem;
          font-size: 0.62rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #6f6f6f;
        }
        .serial {
          font-size: 0.62rem;
          color: #6f6f6f;
          white-space: nowrap;
        }

        .center {
          padding: 1.75rem 0 1.5rem;
        }
        .title {
          font-family: "Cinzel", Georgia, serif;
          font-weight: 700;
          font-size: 1.9rem;
          letter-spacing: 0.09em;
        }
        .intro {
          font-size: 0.85rem;
          font-style: italic;
          color: #6f6f6f;
        }
        .name {
          font-family: "Great Vibes", cursive;
          font-size: 3rem;
          line-height: 1.25;
          color: #23235c;
          margin-top: 0.15rem;
        }
        .test {
          font-family: "Cinzel", Georgia, serif;
          font-weight: 700;
          font-size: 0.95rem;
          letter-spacing: 0.05em;
          color: #23235c;
          margin: 0.35rem 0 1.1rem;
        }

        .scores {
          margin: 0 auto;
          max-width: 27rem;
          text-align: left;
        }
        .row {
          display: flex;
          align-items: baseline;
          gap: 0.4rem;
          padding: 0.2rem 0;
          font-size: 0.9rem;
        }
        .label {
          white-space: nowrap;
        }
        .dots {
          flex: 1;
          border-bottom: 1px solid #d8d8d8;
          transform: translateY(-0.25rem);
        }
        .raw {
          font-size: 0.66rem;
          color: #9a9a9a;
        }
        .value {
          min-width: 4.5rem;
          text-align: right;
          font-weight: 700;
        }
        .total {
          margin-top: 0.4rem;
          padding-top: 0.55rem;
          border-top: 1px solid #b8952f;
        }
        .total .label {
          font-family: "Cinzel", Georgia, serif;
          font-weight: 700;
          font-size: 0.8rem;
          letter-spacing: 0.05em;
        }
        .value.big {
          font-size: 1.15rem;
          color: #23235c;
        }

        .foot {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1rem;
          text-align: left;
          font-size: 0.68rem;
          color: #4a4a4a;
        }
        .strong {
          font-weight: 700;
        }
        .sign {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .sign-script {
          font-family: "Great Vibes", cursive;
          font-size: 1.5rem;
          line-height: 1;
          color: #23235c;
          margin-bottom: -0.1rem;
        }
        .sign-line {
          width: 11rem;
          border-bottom: 1px solid #1f1f1f;
          margin-bottom: 0.3rem;
        }
        .program {
          font-family: "Cinzel", Georgia, serif;
          font-weight: 700;
          font-size: 0.72rem;
          letter-spacing: 0.05em;
          white-space: nowrap;
          color: #1f1f1f;
        }
        .sign-role {
          font-size: 0.55rem;
          font-style: italic;
          color: #6f6f6f;
          margin-top: 0.1rem;
        }

        .note {
          margin: 0.9rem auto 0;
          max-width: 46rem;
          font-size: 0.55rem;
          font-style: italic;
          line-height: 1.5;
          color: #8a8a8a;
        }

        @media print {
          .cert {
            margin: 0;
          }
          .ribbon {
            box-shadow: none;
            border-radius: 0;
          }
        }
      `}</style>
    </div>
  );
}

/** Garis pemisah dengan belah ketupat di tengah. */
function Rule({ wide = false }: { wide?: boolean }) {
  return (
    <div className={wide ? "rule wide" : "rule"}>
      <span className="ln" />
      <span className="dia" />
      <span className="ln" />
      <style jsx>{`
        .rule {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          width: 16rem;
          margin: 0.7rem auto;
        }
        .rule.wide {
          width: 21rem;
        }
        .ln {
          flex: 1;
          height: 1px;
          background: #b8952f;
        }
        .dia {
          width: 7px;
          height: 7px;
          background: #b8952f;
          transform: rotate(45deg);
        }
      `}</style>
    </div>
  );
}

/** Medali emas berpita. */
function Seal() {
  return (
    <svg width="54" height="80" viewBox="0 0 64 92" aria-hidden>
      {/* pita di belakang medali */}
      <path d="M22,42 L16,88 L27,80 L27,42 Z" fill="#8a6f1e" />
      <path d="M42,42 L48,88 L37,80 L37,42 Z" fill="#b8952f" />
      {/* medali (isi putih agar pita tak menembus) */}
      <circle cx="32" cy="30" r="26" fill="#fff" stroke="#b8952f" strokeWidth="1" />
      <circle cx="32" cy="30" r="22" fill="none" stroke="#8a6f1e" strokeWidth="1.6" />
      <circle cx="32" cy="30" r="18" fill="none" stroke="#b8952f" strokeWidth="0.6" />
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={32 + Math.cos(a) * 22}
            y1={30 + Math.sin(a) * 22}
            x2={32 + Math.cos(a) * 26}
            y2={30 + Math.sin(a) * 26}
            stroke="#b8952f"
            strokeWidth="0.9"
          />
        );
      })}
      <path
        d="M32,18 L34.4,26.2 L42.6,26.2 L36.1,31.4 L38.5,39.6 L32,34.4 L25.5,39.6 L27.9,31.4 L21.4,26.2 L29.6,26.2 Z"
        fill="#b8952f"
      />
    </svg>
  );
}

/** Roset emas samar sebagai watermark di belakang isi sertifikat. */
function Watermark() {
  const ticks = Array.from({ length: 60 }).map((_, i) => {
    const a = (i / 60) * Math.PI * 2;
    return (
      <line
        key={i}
        x1={150 + Math.cos(a) * 118}
        y1={150 + Math.sin(a) * 118}
        x2={150 + Math.cos(a) * 150}
        y2={150 + Math.sin(a) * 150}
        stroke="#b8952f"
        strokeWidth="0.6"
      />
    );
  });
  return (
    <svg
      width="300"
      height="300"
      viewBox="0 0 300 300"
      aria-hidden
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        width: "58%",
        height: "auto",
        transform: "translate(-50%, -50%)",
        opacity: 0.05,
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <circle cx="150" cy="150" r="150" fill="none" stroke="#b8952f" strokeWidth="0.7" />
      <circle cx="150" cy="150" r="118" fill="none" stroke="#b8952f" strokeWidth="0.7" />
      {ticks}
      <path
        d="M150,60 L163,105 L208,105 L172,132 L185,177 L150,150 L115,177 L128,132 L92,105 L137,105 Z"
        fill="#b8952f"
      />
    </svg>
  );
}
