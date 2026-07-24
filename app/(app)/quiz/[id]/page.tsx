import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getQuiz, LEVEL_COLOR, LEVEL_LABEL, QUIZZES } from "@/lib/catalog";
import { publicQuestions } from "@/lib/quiz";
import QuizRunner from "@/components/QuizRunner";

export function generateStaticParams() {
  return QUIZZES.map((q) => ({ id: q.id }));
}

export default async function QuizPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id === "toefl-practice-1") {
    redirect("/quiz/test/toefl/toefltest1");
  }

  const quiz = getQuiz(id);
  if (!quiz) notFound();

  const color = LEVEL_COLOR[quiz.level];

  return (
    <div className="space-y-5">
      <header>
        <Link
          href="/quiz"
          className="muted text-sm transition-colors hover:text-[var(--text)]"
        >
          ← Semua latihan
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <h1 className="page-title">{quiz.title}</h1>
          <span className="badge" style={{ background: `${color}1a`, color }}>
            {LEVEL_LABEL[quiz.level]}
          </span>
        </div>
        <p className="muted text-sm">
          {quiz.description} · {quiz.questions.length} soal
        </p>
      </header>

      {/* Hanya soal + pilihan yang dikirim ke browser. */}
      <QuizRunner
        quizId={quiz.id}
        questions={publicQuestions(quiz)}
        sections={quiz.sections}
      />
    </div>
  );
}
