import "server-only";
import { query } from "@/lib/db";
import type { AnswerValue } from "@/lib/quiz";

export type AttemptRow = {
  id: string;
  quiz_id: string;
  score: number;
  total: number;
  created_at: Date;
};

export function listAttempts(userId: string, limit?: number) {
  return query<AttemptRow>(
    `select id, quiz_id, score, total, created_at
       from attempts
      where user_id = $1
      order by created_at desc
      ${limit ? "limit " + Number(limit) : ""}`,
    [userId]
  );
}

export async function countAttempts(
  userId: string,
  quizId: string
): Promise<number> {
  const rows = await query<{ n: number }>(
    `select count(*)::int as n from attempts where user_id = $1 and quiz_id = $2`,
    [userId, quizId]
  );
  return rows[0]?.n ?? 0;
}

/** Nilai terbaik (persen) per paket soal, untuk badge di daftar kuis. */
export async function bestScores(userId: string): Promise<Map<string, number>> {
  const rows = await query<{ quiz_id: string; best: string }>(
    `select quiz_id,
            max(score::numeric / nullif(total, 0))::text as best
       from attempts
      where user_id = $1
      group by quiz_id`,
    [userId]
  );

  return new Map(
    rows.map((r) => [r.quiz_id, Math.round(Number(r.best) * 100)])
  );
}

/**
 * Menyimpan attempt dan mengembalikan id-nya (dipakai sebagai nomor
 * sertifikat). Percobaan tidak dibatasi — user boleh mengulang sepuasnya.
 */
export async function recordAttempt(
  userId: string,
  quizId: string,
  score: number,
  total: number,
  answers: Record<string, AnswerValue>
): Promise<{ id: string; createdAt: Date }> {
  const rows = await query<{ id: string; created_at: Date }>(
    `insert into attempts (user_id, quiz_id, score, total, answers)
     values ($1, $2, $3, $4, $5)
     returning id, created_at`,
    [userId, quizId, score, total, JSON.stringify(answers)]
  );
  return { id: String(rows[0].id), createdAt: rows[0].created_at };
}
