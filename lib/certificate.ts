import "server-only";
import { toeflTestLabel } from "@/lib/catalog";
import { queryOne } from "@/lib/db";
import { grade, type AnswerValue } from "@/lib/quiz";
import type { CertificateInput } from "@/lib/certificatePdf";

/**
 * Nomor sertifikat mengacu ke attempt di database, jadi bisa ditelusuri
 * kembali ke pengerjaan yang mana.
 */
export function certificateSerial(attemptId: string, at: Date): string {
  const tanggal = [
    at.getFullYear(),
    String(at.getMonth() + 1).padStart(2, "0"),
    String(at.getDate()).padStart(2, "0"),
  ].join("");
  const ekor = attemptId.replace(/-/g, "").slice(-6).toUpperCase();
  return `EL-TP1-${tanggal}-${ekor}`;
}

type Row = {
  id: string;
  quiz_id: string;
  answers: Record<string, AnswerValue>;
  created_at: Date;
  full_name: string;
  email: string;
};

/**
 * Susun ulang sertifikat dari attempt yang tersimpan — skornya dihitung ulang
 * dari jawaban di database, bukan dari kiriman browser. Mengembalikan null
 * bila attempt bukan milik user itu, atau paket soalnya tanpa konversi skor.
 */
export async function certificateForAttempt(
  userId: string,
  attemptId: string
): Promise<(CertificateInput & { email: string; quizId: string }) | null> {
  if (!/^[0-9a-f-]{36}$/i.test(attemptId)) return null;

  const row = await queryOne<Row>(
    `select a.id, a.quiz_id, a.answers, a.created_at, u.full_name, u.email
       from attempts a
       join users u on u.id = a.user_id
      where a.id = $1 and a.user_id = $2`,
    [attemptId, userId]
  );
  if (!row) return null;

  const result = grade(row.quiz_id, row.answers ?? {});
  if (!result?.convertedScore) return null;

  return {
    name: row.full_name,
    email: row.email,
    quizId: row.quiz_id,
    testLabel: toeflTestLabel(row.quiz_id),
    serial: certificateSerial(String(row.id), row.created_at),
    issuedAt: row.created_at.toISOString(),
    score: result.convertedScore,
  };
}
