import { getQuiz, type Quiz, type ScoreConversion } from "@/lib/catalog";

export type AnswerValue = number | number[];

/** Soal versi aman: tanpa correctIndex, correctIndexes, dan explanation. */
export type PublicQuestion = {
  id: string;
  sectionId?: string;
  passageTitle?: string;
  passageText?: string;
  audio?: string;
  prompt: string;
  options: string[];
  maxSelections?: number;
  points?: number;
};

export function publicQuestions(quiz: Quiz): PublicQuestion[] {
  return quiz.questions.map(
    ({
      id,
      sectionId,
      passageTitle,
      passageText,
      audio,
      prompt,
      options,
      maxSelections,
      points,
    }) => ({
      id,
      sectionId,
      passageTitle,
      passageText,
      audio,
      prompt,
      options,
      maxSelections,
      points,
    })
  );
}

export type ReviewItem = PublicQuestion & {
  correctIndex: number;
  correctIndexes?: number[];
  explanation: string;
  chosen: AnswerValue | null;
};

export type GradeResult = {
  score: number;
  total: number;
  convertedScore?: ConvertedScoreResult;
  review: ReviewItem[];
};

export type ConvertedSectionScore = {
  id: string;
  title: string;
  raw: number;
  total: number;
  scaled: string;
  lower: number;
  upper: number;
};

export type ConvertedScoreResult = {
  kind: "toefl-itp";
  sections: ConvertedSectionScore[];
  totalLower: number;
  totalUpper: number;
  totalLabel: string;
};

function normalizeAnswer(value: AnswerValue | null): number[] {
  if (value === null) return [];
  return Array.isArray(value) ? [...value].sort((a, b) => a - b) : [value];
}

function isCorrect(correct: number[], chosen: AnswerValue | null): boolean {
  const normalizedCorrect = [...correct].sort((a, b) => a - b);
  const normalizedChosen = normalizeAnswer(chosen);
  return (
    normalizedCorrect.length === normalizedChosen.length &&
    normalizedCorrect.every((value, index) => value === normalizedChosen[index])
  );
}

function convertScore(
  quiz: Quiz,
  conversion: ScoreConversion,
  answers: Record<string, AnswerValue>
): ConvertedScoreResult {
  const sections = conversion.sections.map((section) => {
    const memberIds = section.questionSectionIds ?? [section.id];
    const sectionQuestions = quiz.questions.filter(
      (q) => q.sectionId && memberIds.includes(q.sectionId)
    );
    const raw = sectionQuestions.reduce((sum, q) => {
      const chosen = q.id in answers ? answers[q.id] : null;
      return (
        sum + (isCorrect(q.correctIndexes ?? [q.correctIndex], chosen) ? 1 : 0)
      );
    }, 0);
    const range =
      section.ranges.find((r) => raw >= r.rawMin && raw <= r.rawMax) ??
      section.ranges[0];

    return {
      id: section.id,
      title: section.title,
      raw,
      total: section.total,
      scaled: range.label,
      lower: range.lower,
      upper: range.upper,
    };
  });

  const totalLower = Math.round(
    (sections.reduce((sum, section) => sum + section.lower, 0) * 10) / 3
  );
  const totalUpper = Math.round(
    (sections.reduce((sum, section) => sum + section.upper, 0) * 10) / 3
  );

  return {
    kind: conversion.kind,
    sections,
    totalLower,
    totalUpper,
    totalLabel:
      totalLower === totalUpper
        ? `${totalLower}`
        : `${totalLower} - ${totalUpper}`,
  };
}

/** Dipanggil hanya dari server action, setelah user mengumpulkan jawaban. */
export function grade(
  quizId: string,
  answers: Record<string, AnswerValue>
): GradeResult | null {
  const quiz = getQuiz(quizId);
  if (!quiz) return null;

  let score = 0;
  let total = 0;
  const review: ReviewItem[] = quiz.questions.map((q) => {
    const chosen = q.id in answers ? answers[q.id] : null;
    const points = q.points ?? 1;
    total += points;
    if (isCorrect(q.correctIndexes ?? [q.correctIndex], chosen))
      score += points;

    return {
      id: q.id,
      sectionId: q.sectionId,
      passageTitle: q.passageTitle,
      passageText: q.passageText,
      audio: q.audio,
      prompt: q.prompt,
      options: q.options,
      maxSelections: q.maxSelections,
      points: q.points,
      correctIndex: q.correctIndex,
      correctIndexes: q.correctIndexes,
      explanation: q.explanation,
      chosen,
    };
  });

  return {
    score,
    total,
    convertedScore: quiz.scoreConversion
      ? convertScore(quiz, quiz.scoreConversion, answers)
      : undefined,
    review,
  };
}
