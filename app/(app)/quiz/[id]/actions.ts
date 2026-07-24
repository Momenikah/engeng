"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { countAttempts, recordAttempt } from "@/lib/attempts";
import { toeflTestLabel } from "@/lib/catalog";
import { certificateSerial } from "@/lib/certificate";
import { mailerReady } from "@/lib/mailer";
import { grade, type AnswerValue, type GradeResult } from "@/lib/quiz";
import { emailCertificate } from "./certificate-actions";

/** Data sertifikat — hanya dibuat server, dari attempt yang benar tersimpan. */
export type CertificateData = {
  attemptId: string;
  serial: string;
  issuedAt: string;
  name: string;
  /** Label tes resmi untuk dicetak di sertifikat (mis. "…Practice Test 2"). */
  testLabel: string;
  /** Terisi bila sertifikat berhasil dikirim otomatis ke email. */
  emailedTo?: string;
};

export type SubmitResult = {
  result?: GradeResult;
  certificate?: CertificateData;
  attemptsUsed?: number;
  error?: string;
};

/**
 * Penilaian dijalankan di server: kunci jawaban ada di lib/catalog.ts dan
 * baru dikirim ke browser bersama pembahasan, setelah jawaban dikumpulkan.
 */
export async function submitQuiz(
  quizId: string,
  answers: Record<string, AnswerValue>
): Promise<SubmitResult> {
  const me = await getCurrentUser();
  if (!me) return { error: "Sesi habis, silakan login ulang." };
  if (me.status === "suspended") {
    return { error: "Akun kamu dinonaktifkan. Hubungi admin." };
  }

  const result = grade(quizId, answers);
  if (!result) return { error: "Paket soal tidak ditemukan." };

  let attempt;
  try {
    attempt = await recordAttempt(me.id, quizId, result.score, result.total, answers);
  } catch (e) {
    return {
      error: `Gagal menyimpan nilai: ${e instanceof Error ? e.message : "kesalahan database"}`,
    };
  }

  revalidatePath("/riwayat");
  revalidatePath("/");

  const certificate: CertificateData = {
    attemptId: attempt.id,
    serial: certificateSerial(attempt.id, attempt.createdAt),
    issuedAt: attempt.createdAt.toISOString(),
    name: me.fullName,
    testLabel: toeflTestLabel(quizId),
  };

  // Kirim otomatis ke email peserta. Kegagalan kirim tidak boleh menggagalkan
  // hasil tes — tombol "Kirim ulang" tetap tersedia di halaman hasil.
  if (result.convertedScore && mailerReady()) {
    const kirim = await emailCertificate(attempt.id);
    if (kirim.ok) certificate.emailedTo = kirim.to;
  }

  return {
    result,
    certificate,
    attemptsUsed: await countAttempts(me.id, quizId),
  };
}
