import Link from "next/link";
import { notFound } from "next/navigation";
import CollapsibleExamHeader from "@/components/CollapsibleExamHeader";
import QuizRunner from "@/components/QuizRunner";
import { countAttempts } from "@/lib/attempts";
import { requireUser } from "@/lib/auth";
import {
  getQuiz,
  LEVEL_COLOR,
  LEVEL_LABEL,
  sectionGroups,
} from "@/lib/catalog";
import { publicQuestions } from "@/lib/quiz";

const TOEFL_TEST_2_ID = "toefl-practice-2";

export default async function ToeflTest2() {
  const quiz = getQuiz(TOEFL_TEST_2_ID);
  if (!quiz) notFound();

  const me = await requireUser();
  const attemptsUsed = await countAttempts(me.id, TOEFL_TEST_2_ID);

  const color = LEVEL_COLOR[quiz.level];

  return (
    <div className="space-y-5">
      <CollapsibleExamHeader>
      <header className="space-y-3">
        <Link
          href="/quiz"
          className="muted text-sm transition-colors hover:text-[var(--text)]"
        >
          Kembali ke semua latihan
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <h1 className="page-title">{quiz.title}</h1>
          <span className="badge" style={{ background: `${color}1a`, color }}>
            {LEVEL_LABEL[quiz.level]}
          </span>
          <span className="badge">TOEFL ITP Simulation</span>
          <span className="badge">Percobaan ke-{attemptsUsed + 1}</span>
        </div>

        <p className="muted max-w-3xl text-sm">
          {quiz.description}. Sectioned test dengan timer, audio Listening per
          part, autosave, dan penilaian raw score.
        </p>

        {/* Tiga section seperti tes aslinya. Listening dikerjakan per Part
            A/B/C di halaman terpisah, tapi di sini tetap satu kartu. */}
        {quiz.sections && (
          <div className="grid gap-2 sm:grid-cols-3">
            {sectionGroups(quiz.sections).map((group) => (
              <div
                key={group.id}
                className="rounded-xl border p-3"
                style={{
                  borderColor: "var(--line)",
                  background: "var(--card)",
                }}
              >
                <p className="text-sm font-semibold">{group.title}</p>
                <p className="muted mt-1 text-xs">
                  {group.questionCount} soal - {group.durationMinutes} menit
                  {group.sectionIds.length > 1 &&
                    ` - ${group.sectionIds.length} part`}
                </p>
              </div>
            ))}
          </div>
        )}
      </header>
      </CollapsibleExamHeader>

      <QuizRunner
        quizId={quiz.id}
        questions={publicQuestions(quiz)}
        sections={quiz.sections}
      />
    </div>
  );
}
