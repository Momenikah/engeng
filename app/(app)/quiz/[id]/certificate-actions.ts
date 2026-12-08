"use server";

import { getCurrentUser } from "@/lib/auth";
import { certificateForAttempt } from "@/lib/certificate";
import { renderCertificatePdf } from "@/lib/certificatePdf";
import { mailerReady, sendMail } from "@/lib/mailer";

/**
 * Kirim sertifikat ke email pemiliknya sebagai lampiran PDF.
 *
 * Alamat tujuan diambil dari akun user di database — bukan dari kiriman
 * browser — supaya sertifikat tidak bisa dikirim ke alamat sembarangan.
 */
export async function emailCertificate(
  attemptId: string
): Promise<{ ok?: true; to?: string; error?: string }> {
  const me = await getCurrentUser();
  if (!me) return { error: "Sesi habis, silakan login ulang." };
  if (!mailerReady()) {
    return {
      error:
        "Pengiriman email belum dikonfigurasi. Isi SMTP_* di .env.local lebih dulu.",
    };
  }

  const data = await certificateForAttempt(me.id, attemptId);
  if (!data) return { error: "Sertifikat tidak ditemukan." };

  try {
    const pdf = await renderCertificatePdf(data);
    await sendMail({
      to: data.email,
      subject: `Sertifikat simulasi TOEFL ITP — ${data.serial}`,
      text: [
        `Halo ${data.name},`,
        "",
        `Terlampir sertifikat hasil simulasi ${data.testLabel} kamu.`,
        "",
        ...data.score.sections.map((s) => `- ${s.title}: ${s.scaled}`),
        `- Level 1 Total Score: ${data.score.totalLabel}`,
        "",
        `Nomor sertifikat: ${data.serial}`,
        "",
        "Catatan: ini hasil simulasi latihan mandiri yang diterbitkan Podcast Bahasa,",
        "bukan skor resmi TOEFL ITP dari ETS.",
      ].join("\n"),
      attachments: [
        {
          filename: `Sertifikat-${data.serial}.pdf`,
          content: pdf,
          contentType: "application/pdf",
        },
      ],
    });
    return { ok: true, to: data.email };
  } catch (e) {
    return {
      error: `Gagal mengirim email: ${e instanceof Error ? e.message : "kesalahan SMTP"}`,
    };
  }
}
