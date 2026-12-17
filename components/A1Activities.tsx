"use client";

import { checkMandarin } from "@/lib/mandarin-practice";
import ArabicKeyboard from "./ArabicKeyboard";
import { normalizeArabicDictation } from "@/lib/arabic-practice";
import { useRef, useState } from "react";

export function WordCards({
  words,
  lang = "en",
}: {
  words: string[][];
  lang?: "zh" | "en" | "ar";
}) {
  const latin = lang === "ar" ? "ar-Latn" : "zh-Latn";
  const name = lang === "ar" ? "Arab" : lang === "zh" ? "Mandarin" : "Inggris";
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [list, setList] = useState(false);
  const word = words[index];
  function move(step: number) {
    setShow(false);
    setIndex((index + step + words.length) % words.length);
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 justify-between items-center">
        <h2 className="text-xl font-bold">Kosakata · {words.length} kartu</h2>
        <button className="btn btn-ghost btn-sm" onClick={() => setList(!list)}>
          {list ? "Latihan kartu" : "Lihat daftar"}
        </button>
      </div>
      {list ? (
        <dl className="grid gap-3 sm:grid-cols-2">
          {words.map(([a, b, pinyin]) => (
            <div key={a}>
              <dt dir="auto" lang={lang} className="font-bold">
                {a}
              </dt>
              {pinyin && <dd lang={latin}>{pinyin}</dd>}
              <dd className="muted">{b}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <>
          <button
            className="w-full rounded-2xl bg-[var(--brand-soft)] p-5 cursor-pointer"
            aria-expanded={show}
            onClick={() => setShow(!show)}
          >
            <span className="text-sm">
              {reverse ? `Indonesia → ${name}` : `${name} → Indonesia`}
            </span>
            <strong
              className="my-3 block text-2xl"
              dir="auto"
              lang={reverse ? "id" : lang}
            >
              {word[reverse ? 1 : 0]}
            </strong>
            {word[2] && !reverse && (
              <span lang={latin} className="mb-2 block">
                {word[2]}
              </span>
            )}
            <span
              aria-live="polite"
              lang={show && !reverse ? "id" : show ? lang : "id"}
            >
              {show ? word[reverse ? 0 : 1] : "Ketuk untuk melihat arti"}
            </span>
            {word[2] && reverse && show && (
              <span lang={latin} className="block">
                {word[2]}
              </span>
            )}
          </button>
          <div className="flex flex-wrap items-center gap-2 justify-between">
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => move(-1)}
              aria-label="Kartu sebelumnya"
            >
              ←
            </button>
            <span aria-live="polite">
              {index + 1} / {words.length}
            </span>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setReverse(!reverse);
                setShow(false);
              }}
            >
              Balik bahasa
            </button>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => move(1)}
              aria-label="Kartu berikutnya"
            >
              →
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[.,?!]/g, "")
    .replaceAll("’", "'")
    .replace(/\bi'm\b/g, "i am")
    .replace(/\blet's\b/g, "let us")
    .trim()
    .replace(/\s+/g, " ");
}

export function Dictation({
  answer,
  arabicLatin,
  src,
  pinyin,
}: {
  answer: string;
  arabicLatin?: string;
  src: string;
  pinyin?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const clean = arabicLatin ? normalizeArabicDictation : normalize;
  const lang = arabicLatin ? "ar" : pinyin ? "zh" : "en";
  const [text, setText] = useState("");
  const [checked, setChecked] = useState(false);
  const [reveal, setReveal] = useState(false);
  const actual = clean(text).split(" ");
  const expected = clean(answer).split(" ");
  const errorAt = expected.findIndex((word, i) => word !== actual[i]);
  const correct = pinyin
    ? checkMandarin(text, answer, pinyin)
    : clean(text) === clean(answer);
  return (
    <form
      className="card space-y-4 p-5 sm:p-7"
      id="dikte"
      onSubmit={(e) => {
        e.preventDefault();
        setChecked(true);
      }}
    >
      <h2 className="text-xl font-bold">Dikte singkat</h2>
      <p>
        {arabicLatin
          ? "Ketik dengan huruf Arab. Harakat dan tanda baca diabaikan. Pertahankan hamzah dan spasi antarkata."
          : pinyin
            ? "Ketik Hanzi sederhana atau pinyin. Spasi dan tanda baca diabaikan. Gunakan tanda nada lengkap atau ketik tanpa tanda nada. Untuk ü, kamu juga bisa mengetik v."
            : "Dengarkan, lalu ketik kalimatnya. Huruf kapital dan tanda baca akhir tidak dinilai."}
      </p>
      <audio
        controls
        preload="none"
        aria-label="Rekaman dikte"
        className="w-full"
        src={src}
      />
      <input
        lang={lang}
        dir={arabicLatin ? "rtl" : undefined}
        ref={input}
        aria-label="Jawaban dikte"
        className="input w-full"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        placeholder="Ketik yang kamu dengar"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setChecked(false);
          setReveal(false);
        }}
      />
      {arabicLatin && (
        <ArabicKeyboard
          field={input}
          onEdit={(value) => {
            setText(value);
            setChecked(false);
            setReveal(false);
          }}
        />
      )}
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-primary" disabled={!clean(text)}>
          Periksa
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => setReveal(!reveal)}
        >
          {reveal ? "Tutup jawaban" : "Lihat jawaban"}
        </button>
      </div>
      <div aria-live="polite">
        {checked && (
          <p>
            {correct
              ? "Tepat! Sekarang tirukan pengucapannya."
              : pinyin
                ? `Dengarkan lagi. Kalimat terdiri dari ${answer.match(/\p{Script=Han}/gu)?.length} Hanzi. Periksa urutan dan bunyinya.`
                : errorAt < 0
                  ? "Ada kata tambahan di akhir kalimat."
                  : `Dengarkan lagi mulai dari kata ke-${errorAt + 1}. Kalimat terdiri dari ${expected.length} kata.`}
          </p>
        )}
        {(reveal || (checked && correct)) && (
          <>
            <strong lang={lang} dir={arabicLatin ? "rtl" : undefined}>
              {answer}
            </strong>
            {arabicLatin && <p lang="ar-Latn">{arabicLatin}</p>}
            {pinyin && <p lang="zh-Latn">{pinyin}</p>}
          </>
        )}
      </div>
    </form>
  );
}

type Check = {
  prompt: string;
  options: string[];
  key: string;
  why: string;
  url: string;
  title: string;
};
export function Review({ checks }: { checks: Check[] }) {
  const [answers, setAnswers] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const q = checks[active];
  const score = answers.filter((answer, i) => answer === checks[i].key).length;
  const missed = checks.filter((item, i) => answers[i] !== item.key);
  if (!q)
    return (
      <section className="card space-y-4 p-6">
        <h2 className="text-xl font-bold">
          Hasil evaluasi · {score}/{checks.length}
        </h2>
        {missed.length === 0 ? (
          <p>
            Semua benar. Coba jelaskan kembali setiap pola dengan contohmu
            sendiri.
          </p>
        ) : (
          <>
            <p>Pelajari kembali bagian berikut.</p>
            {[...new Map(missed.map((item) => [item.url, item])).values()].map(
              (item) => (
                <a className="block underline" key={item.url} href={item.url}>
                  {item.title} →
                </a>
              ),
            )}
          </>
        )}
        <button
          className="btn btn-primary"
          onClick={() => {
            setAnswers([]);
            setActive(0);
          }}
        >
          Ulangi evaluasi
        </button>
      </section>
    );
  return (
    <section className="card space-y-5 p-6">
      <p className="muted">
        Soal {active + 1} dari {checks.length} · {score} benar
      </p>
      <h2 className="text-lg font-bold" aria-live="polite">
        {q.prompt}
      </h2>
      <div className="grid gap-2">
        {q.options.map((option) => (
          <button
            key={option}
            className="rounded-xl border border-[var(--line)] px-4 py-3 text-left enabled:cursor-pointer enabled:hover:bg-[var(--brand-soft)] aria-pressed:bg-[var(--brand-soft)]"
            aria-pressed={answers[active] === option}
            disabled={answers[active] !== undefined}
            onClick={() => setAnswers([...answers, option])}
          >
            {option}
          </button>
        ))}
      </div>
      <div role="status">
        {answers[active] && (
          <p>
            <strong>
              {answers[active] === q.key
                ? "Benar."
                : `Jawaban yang tepat adalah “${q.key}”.`}
            </strong>{" "}
            {q.why}
          </p>
        )}
      </div>
      <button
        className="btn btn-primary"
        disabled={!answers[active]}
        onClick={() => setActive(active + 1)}
      >
        {active === checks.length - 1 ? "Lihat hasil" : "Soal berikutnya"} →
      </button>
    </section>
  );
}
