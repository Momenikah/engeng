"use client";

import ArabicKeyboard from "./ArabicKeyboard";
import { useRef, useState, useTransition } from "react";
import SpeakingPractice, { type SpeakingTask } from "./SpeakingPractice";
import { finishLesson } from "@/app/(app)/materials/actions";
import type units from "@/lib/english-a1.json";

export default function LessonPractice({
  unit,
  arabic,
  done,
  pinyin,
  speaking,
}: {
  unit: (typeof units)[number];
  arabic?: boolean;
  done: boolean;
  pinyin?: string;
  speaking?: SpeakingTask;
}) {
  const field = useRef<HTMLTextAreaElement>(null);
  const [writing, setWriting] = useState("");
  const splitTask = pinyin && unit.model.includes("\n\n");
  const paragraphs = writing.trim().split(/\n\s*\n/);
  const words = arabic
    ? (writing.match(/[\p{Script=Arabic}\p{M}]+/gu) ?? []).filter((word) =>
        /[ء-غف-ي]/u.test(word),
      ).length
    : pinyin
      ? (writing.match(/\p{Script=Han}/gu) ?? []).length
      : writing.trim().split(/\s+/).filter(Boolean).length;
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [pending, start] = useTransition();
  const [error, setError] = useState(false);
  const [saved, setSaved] = useState(false);
  const correct = unit.questions.filter((q, i) => answers[i] === q.key).length;
  const complete = Object.keys(answers).length === unit.questions.length;

  return (
    <>
      <section id="latihan" className="card space-y-5 p-5 sm:p-7">
        <h2 className="text-xl font-bold">Cek pemahaman</h2>
        {unit.questions.map((q, i) => (
          <fieldset key={i} className="space-y-2">
            <legend className="mb-2 font-semibold">
              <span className="muted block text-xs">
                {i === 0
                  ? "Rekaman pembuka"
                  : i < 3
                    ? "Bahasa dan pemahaman"
                    : "Bacaan"}
              </span>
              {i + 1}. {q.prompt}
            </legend>
            <div className="flex flex-wrap gap-2">
              {q.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  disabled={!!answers[i]}
                  aria-pressed={answers[i] === option}
                  className="rounded-xl border px-4 py-2 text-sm enabled:cursor-pointer enabled:hover:bg-[var(--brand-soft)]"
                  style={{
                    borderColor:
                      answers[i] === option ? "var(--brand)" : "var(--line)",
                    background:
                      answers[i] === option ? "var(--brand-soft)" : undefined,
                  }}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [i]: option }))
                  }
                >
                  {option}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="text-sm">
              {answers[i] && (
                <>
                  <strong>
                    {answers[i] === q.key
                      ? "Benar."
                      : `Jawaban yang tepat adalah “${q.key}”.`}
                  </strong>{" "}
                  {q.why}
                </>
              )}
            </div>
          </fieldset>
        ))}
        {complete && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong>
              {correct} dari {unit.questions.length} benar
            </strong>
            {correct < unit.questions.length && (
              <button
                className="btn btn-ghost"
                onClick={() =>
                  setAnswers(
                    Object.fromEntries(
                      Object.entries(answers).filter(
                        ([i, a]) => unit.questions[Number(i)].key === a,
                      ),
                    ),
                  )
                }
              >
                Ulangi yang salah
              </button>
            )}
            <button className="btn btn-ghost" onClick={() => setAnswers({})}>
              Ulangi latihan
            </button>
          </div>
        )}
      </section>
      <section id="tulis" className="card space-y-4 p-5 sm:p-7">
        <h2 className="text-xl font-bold">Tulis dan ucapkan</h2>
        <p>{unit.task}</p>
        {splitTask && (
          <p className="muted text-sm">
            Pisahkan paragraf dengan satu baris kosong.
          </p>
        )}
        <textarea
          ref={field}
          aria-label="Jawaban latihan mandiri"
          lang={arabic ? "ar" : pinyin ? "zh" : "en"}
          dir={arabic ? "rtl" : undefined}
          rows={splitTask ? 8 : 4}
          value={writing}
          onChange={(e) => setWriting(e.target.value)}
          className="w-full rounded-xl border border-[var(--line)] bg-transparent p-3"
          placeholder="Tulis di sini, lalu bacakan dengan lantang."
        />
        {arabic && <ArabicKeyboard field={field} onEdit={setWriting} />}
        <p className="muted text-sm">
          {splitTask && (
            <span className="block">
              {Array.from(
                { length: Math.max(2, paragraphs.length) },
                (_, i) => {
                  const count =
                    paragraphs[i]?.match(/\p{Script=Han}/gu)?.length ?? 0;
                  return `Paragraf ${i + 1} · ${count} Hanzi`;
                },
              ).join(" / ")}
            </span>
          )}
          {words} {pinyin ? "Hanzi" : "kata"} · Catatan latihan ini tidak
          disimpan. Bandingkan jawabanmu dengan contoh.
        </p>
        {speaking && (
          <div
            id="contoh-jawaban"
            className="space-y-2 border-t border-[var(--line)] pt-4"
          >
            <h3 className="font-semibold">Dengarkan contoh jawaban</h3>
            <audio
              controls
              preload="none"
              className="w-full"
              src={speaking.audio}
              aria-label="Audio contoh jawaban"
            />
            <p className="muted text-sm">
              Coba tirukan satu kalimat, lalu buka teks untuk mengecek pilihan
              kata.
            </p>
          </div>
        )}
        <details>
          <summary className="cursor-pointer font-semibold">
            Contoh jawaban
          </summary>
          <p
            lang={arabic ? "ar" : pinyin ? "zh" : "en"}
            dir={arabic ? "rtl" : undefined}
            className="mt-3 whitespace-pre-line"
          >
            {unit.model}
          </p>
          {pinyin && (
            <p lang="zh-Latn" className="whitespace-pre-line">
              {pinyin}
            </p>
          )}
        </details>
      </section>
      {speaking && <SpeakingPractice task={speaking} />}
      <div role="status">
        {done || saved ? (
          <p className="font-semibold">✓ Pelajaran selesai</p>
        ) : (
          <button
            className="btn btn-primary"
            disabled={pending}
            onClick={() =>
              start(async () => {
                setError(false);
                try {
                  if (await finishLesson(unit.id)) setSaved(true);
                  else setError(true);
                } catch {
                  setError(true);
                }
              })
            }
          >
            {pending ? "Menyimpan…" : "Tandai selesai"}
          </button>
        )}
        {error && (
          <p>
            Progres belum tersimpan. Periksa koneksi dan sesi login, lalu coba
            lagi.
          </p>
        )}
      </div>
    </>
  );
}
