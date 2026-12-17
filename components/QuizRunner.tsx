"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import {
  submitQuiz,
  type CertificateData,
} from "@/app/(app)/quiz/[id]/actions";
import { emailCertificate } from "@/app/(app)/quiz/[id]/certificate-actions";
import Certificate from "@/components/Certificate";
import ListeningAudio from "@/components/ListeningAudio";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import { sectionGroups, type QuizSectionMeta } from "@/lib/catalog-public";
import type { AnswerValue, GradeResult, PublicQuestion } from "@/lib/quiz";

const LETTERS = ["A", "B", "C", "D", "E"];
const KKM = 70;
const STORAGE_VERSION = 1;

type ConfirmAction = "next-section" | "submit" | null;

type SavedTestState = {
  version: number;
  questionTotal: number;
  answers: Record<string, AnswerValue>;
  currentSectionIndex: number;
  sectionStarted: boolean;
  completedSections: Record<string, boolean>;
  timeLeft: number | null;
  savedAt: number;
};

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${String(rest).padStart(2, "0")}`;
}

function hasAnswer(value: AnswerValue | undefined) {
  return typeof value === "string" ? value.trim().length > 0 : Array.isArray(value) ? value.length > 0 : value !== undefined;
}

function selectedIndexes(value: AnswerValue | undefined): number[] {
  if (value === undefined || typeof value === "string") return [];
  return Array.isArray(value) ? value : [value];
}

function answerIncludes(value: AnswerValue | null | undefined, index: number) {
  if (value === null || value === undefined) return false;
  return Array.isArray(value) ? value.includes(index) : value === index;
}

export default function QuizRunner({
  quizId,
  questions,
  sections,
}: {
  quizId: string;
  questions: PublicQuestion[];
  sections?: QuizSectionMeta[];
}) {
  const [reviewOnlyWrong, setReviewOnlyWrong] = useState(false);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [result, setResult] = useState<GradeResult | null>(null);
  const [certificate, setCertificate] = useState<CertificateData | null>(null);
  const [emailing, setEmailing] = useState(false);
  const [confirming, setConfirming] = useState<ConfirmAction>(null);
  const [fsWarning, setFsWarning] = useState(false);
  const [pending, startTransition] = useTransition();
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [sectionStarted, setSectionStarted] = useState(false);
  const [completedSections, setCompletedSections] = useState<
    Record<string, boolean>
  >({});
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [storageReady, setStorageReady] = useState(false);
  const toast = useToast();
  const hskAudioFolders: Record<string, string> = { "hsk-1-practice-a": "hsk1", "hsk-2-practice-a": "hsk2", "hsk-3-practice-a": "hsk3" };
  const isHsk = quizId in hskAudioFolders;
  const hskAudioFolder = hskAudioFolders[quizId];
  const arabicFolder = quizId === "arabic-3-practice-b" ? "3b" : /^arabic-([1-5])-practice-a$/.exec(quizId)?.[1];
  const isArabic = Boolean(arabicFolder);
  const japaneseLevel = /^japanese-([1234])-practice-a$/.exec(quizId)?.[1];
  const isJapanese = Boolean(japaneseLevel);
  const koreanLevel = /^korean-([123])-practice-a$/.exec(quizId)?.[1];
  const isKorean = Boolean(koreanLevel);
  const germanLevel = /^german-([12])-practice-a$/.exec(quizId)?.[1];
  const isGerman = Boolean(germanLevel);
  const turkishLevel = /^turkish-([12])-practice-a$/.exec(quizId)?.[1];
  const isTurkish = Boolean(turkishLevel);
  const dutchLevel = /^dutch-([12])-practice-a$/.exec(quizId)?.[1];
  const isDutch = Boolean(dutchLevel);
  const groupedListening = isTurkish || isDutch || isGerman || isKorean || isJapanese || (isArabic && arabicFolder !== "1");
  const hasLanguageReview = isHsk || isArabic || isJapanese || isKorean || isGerman || isDutch || isTurkish;
  const reviewAudioFolder = isTurkish ? `turkish${turkishLevel}` : isDutch ? `dutch${dutchLevel}` : isGerman ? `german${germanLevel}` : isKorean ? `korean${koreanLevel}` : isJapanese ? `japanese${japaneseLevel}` : isArabic ? `arabic${arabicFolder}` : hskAudioFolder;
  const reviewSections = isTurkish ? [
    { id: "tr-listening", label: "Menyimak · Dinleme", tip: "Cocokkan angka dan waktu dengan naskah." },
    { id: "tr-reading", label: "Membaca · Okuma", tip: "Periksa vokal terakhir untuk memilih akhiran." },
    { id: "tr-writing", label: "Menulis · Yazma", tip: "Perhatikan perbedaan ı dan i serta urutan kata." },
  ] : isDutch ? [
    { id: "nl-listening", label: "Menyimak · Luisteren", tip: "Putar ulang dan cocokkan kata kunci, harga, serta jam dengan naskah." },
    { id: "nl-reading", label: "Membaca · Lezen", tip: "Periksa artikel de dan het, bentuk jamak, dan posisi verba." },
    { id: "nl-writing", label: "Menulis · Schrijven", tip: "Periksa ejaan, huruf kapital, dan urutan subjek serta kata kerja." },
  ] : isGerman ? [
    { id: "de-listening", label: "Menyimak · Hören", tip: "Putar ulang dan cocokkan kata kunci, bilangan, serta waktu dengan naskah." },
    { id: "de-reading", label: "Membaca · Lesen", tip: "Perhatikan artikel, subjek, dan posisi kata kerja dalam kalimat." },
    { id: "de-writing", label: "Menulis · Schreiben", tip: "Periksa huruf kapital pada kata benda dan akhiran kata kerja." },
  ] : isKorean ? [
    { id: "ko-listening", label: "Menyimak · 듣기", tip: "Putar kembali rekaman dan cocokkan angka serta kata kunci dengan naskah Hangul." },
    { id: "ko-reading", label: "Membaca · 읽기", tip: "Perhatikan konsonan akhir dan fungsi partikel pada setiap kata." },
    { id: "ko-writing", label: "Menulis · 쓰기", tip: "Periksa blok suku kata, batas kata, dan akhiran kata kerja." },
  ] : isJapanese ? [
    { id: "ja-listening", label: "Menyimak · 聴解", tip: "Dengarkan kembali tanpa melihat romaji, lalu cocokkan dengan naskah." },
    { id: "ja-reading", label: "Membaca · 読解", tip: "Periksa bunyi panjang, kana kecil, dan fungsi partikel dalam kalimat." },
    { id: "ja-writing", label: "Menulis · 書く", tip: "Bandingkan hiragana, katakana, kanji, dan susunan kata dengan kunci." },
  ] : isArabic ? [
    { id: "ar-listening", label: "Listening · الاستماع", tip: "Putar ulang audio, tirukan pengucapan, lalu cocokkan naskah dengan artinya." },
    { id: "ar-reading", label: "Reading · القراءة", tip: "Baca dari kanan ke kiri dan perhatikan rujukan kata ganti dan hubungan antarfrasa." },
    { id: "ar-writing", label: "Writing · الكتابة", tip: "Periksa bentuk huruf dan batas kata. Harakat boleh dihilangkan, tetapi hamzah serta ة/ه tetap dibedakan." },
  ] : [
    { id: "hsk-listening", label: "Listening · 听力", tip: "Dengarkan ulang nomor yang salah, tirukan kalimatnya, lalu periksa pinyin." },
    { id: "hsk-reading", label: "Reading · 阅读", tip: "Baca kalimat tanpa pinyin dahulu, lalu cocokkan arti dan pola kalimatnya." },
    { id: "hsk-writing", label: "Writing · 书写", tip: "Tulis ulang jawaban dengan hanzi dan perhatikan urutan kata." },
  ];
  const storageKey = `englishlab:quiz:${quizId}:toefl-state`;

  const testSections = useMemo(
    () =>
      (sections ?? []).filter((section) =>
        questions.some((q) => q.sectionId === section.id)
      ),
    [questions, sections]
  );
  const groups = useMemo(() => sectionGroups(testSections), [testSections]);
  const isSectionedTest = testSections.length > 0;
  const currentSection = testSections[currentSectionIndex];
  const isLastSection = currentSectionIndex === testSections.length - 1;
  const currentQuestions = isSectionedTest
    ? questions.filter((q) => q.sectionId === currentSection?.id)
    : questions;

  const answered = questions.filter((q) => hasAnswer(answers[q.id])).length;
  const total = questions.length;
  const allAnswered = answered === total;
  const currentAnswered = currentQuestions.filter((q) =>
    hasAnswer(answers[q.id])
  ).length;
  const currentTotal = currentQuestions.length;
  const currentAllAnswered = currentAnswered === currentTotal;
  const canSubmit = isSectionedTest || allAnswered;

  useEffect(() => {
    if (storageReady) return;
    if (!isSectionedTest) {
      setStorageReady(true);
      return;
    }

    if (!isSectionedTest) return;

    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) {
        setStorageReady(true);
        return;
      }

      const saved = JSON.parse(raw) as SavedTestState;
      if (
        saved.version !== STORAGE_VERSION ||
        saved.questionTotal !== questions.length
      ) {
        window.localStorage.removeItem(storageKey);
        setStorageReady(true);
        return;
      }

      const elapsedSeconds = saved.sectionStarted
        ? Math.floor((Date.now() - saved.savedAt) / 1000)
        : 0;

    setAnswers(saved.answers ?? {});
      setCurrentSectionIndex(
        Math.min(saved.currentSectionIndex, Math.max(testSections.length - 1, 0))
      );
      setSectionStarted(saved.sectionStarted);
      setCompletedSections(saved.completedSections ?? {});
      setTimeLeft(
        saved.sectionStarted && saved.timeLeft !== null
          ? Math.max(0, saved.timeLeft - elapsedSeconds)
          : saved.timeLeft
      );
      setStorageReady(true);
      toast.ok("Progres ujian dipulihkan.");
    } catch {
      window.localStorage.removeItem(storageKey);
      setStorageReady(true);
    }
  }, [
    isSectionedTest,
    questions.length,
    storageKey,
    storageReady,
    testSections.length,
    toast,
  ]);

  useEffect(() => {
    if (!isSectionedTest || !storageReady || result) return;

    const payload: SavedTestState = {
      version: STORAGE_VERSION,
      questionTotal: questions.length,
      answers,
      currentSectionIndex,
      sectionStarted,
      completedSections,
      timeLeft,
      savedAt: Date.now(),
    };

    window.localStorage.setItem(storageKey, JSON.stringify(payload));
  }, [
    answers,
    completedSections,
    currentSectionIndex,
    isSectionedTest,
    questions.length,
    result,
    sectionStarted,
    storageReady,
    storageKey,
    timeLeft,
  ]);

  useEffect(() => {
    if (!isSectionedTest || result || !sectionStarted) return;

    const warnBeforeExit = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", warnBeforeExit);
    return () => window.removeEventListener("beforeunload", warnBeforeExit);
  }, [isSectionedTest, result, sectionStarted]);

  useEffect(() => {
    if (!isSectionedTest) return;

    window.dispatchEvent(
      new CustomEvent("englishlab:test-focus", {
        detail: { hidden: sectionStarted && !result },
      })
    );

    return () => {
      window.dispatchEvent(
        new CustomEvent("englishlab:test-focus", {
          detail: { hidden: false },
        })
      );
    };
  }, [isSectionedTest, result, sectionStarted]);

  // Keluar dari layar penuh begitu tes selesai (hasil sudah tampil).
  useEffect(() => {
    if (result) exitFullscreen();
  }, [result]);

  // Peringatkan bila user keluar dari layar penuh (mis. menekan Esc) saat
  // ujian masih berjalan — timer tetap jalan, jadi ini perlu disadari.
  useEffect(() => {
    if (!isSectionedTest) return;

    function onFullscreenChange() {
      if (!document.fullscreenElement && sectionStarted && !result) {
        setFsWarning(true);
      }
    }

    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, [isSectionedTest, sectionStarted, result]);

  useEffect(() => {
    if (!isSectionedTest || !sectionStarted || result || timeLeft === null) {
      return;
    }

    if (timeLeft <= 0) {
      finishSection(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setTimeLeft((value) => (value === null ? null : Math.max(0, value - 1)));
    }, 1000);

    return () => window.clearTimeout(timer);
  });

  async function enterFullscreen() {
    if (typeof document === "undefined" || document.fullscreenElement) return;
    try {
      await document.documentElement.requestFullscreen();
    } catch {
      // Browser menolak/ tidak mendukung fullscreen — tes tetap berjalan normal.
    }
  }

  function exitFullscreen() {
    if (typeof document === "undefined" || !document.fullscreenElement) return;
    try {
      void document.exitFullscreen();
    } catch {
      // abaikan
    }
  }

  function startSection() {
    if (!currentSection) return;
    setSectionStarted(true);
    setTimeLeft(currentSection.durationMinutes * 60);
    window.scrollTo({ top: 0, behavior: "smooth" });
    // Masuk layar penuh agar fokus ujian; dipicu klik tombol (gesture valid).
    void enterFullscreen();
  }

  function jumpToFirstUnanswered() {
    const target = currentQuestions.find((q) => !hasAnswer(answers[q.id]));
    if (!target) return;
    document
      .getElementById(`q-${target.id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function submit() {
    setConfirming(null);
    startTransition(async () => {
      const res = await submitQuiz(quizId, answers);
      if (res.error) {
        toast.err(res.error);
        return;
      }
      if (res.result) {
        if (isSectionedTest) window.localStorage.removeItem(storageKey);
        setResult(res.result);
        setCertificate(res.certificate ?? null);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  async function sendCertificate() {
    if (!certificate || emailing) return;
    setEmailing(true);
    const res = await emailCertificate(certificate.attemptId);
    setEmailing(false);
    if (res.error) {
      toast.err(res.error);
      return;
    }
    setCertificate({ ...certificate, emailedTo: res.to });
    toast.ok(`Sertifikat dikirim ke ${res.to}.`);
  }

  function finishSection(auto = false) {
    if (!currentSection || pending) return;

    setCompletedSections((done) => ({ ...done, [currentSection.id]: true }));
    setConfirming(null);

    if (isLastSection) {
      if (auto) toast.ok("Waktu habis. Jawaban dikumpulkan otomatis.");
      submit();
      return;
    }

    setCurrentSectionIndex((index) => index + 1);
    setSectionStarted(false);
    setTimeLeft(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (auto) toast.ok("Waktu section habis. Lanjut ke section berikutnya.");
  }

  function reset() {
    setResult(null);
    setCertificate(null);
    setAnswers({});
    setConfirming(null);
    setCurrentSectionIndex(0);
    setSectionStarted(false);
    setCompletedSections({});
    setTimeLeft(null);
    setFsWarning(false);
    exitFullscreen();
    if (isSectionedTest) window.localStorage.removeItem(storageKey);
    window.scrollTo({ top: 0 });
  }

  if (result) {
    const pct = Math.round((result.score / Math.max(result.total, 1)) * 100);
    const passed = pct >= KKM;
    const color = passed ? "var(--ok)" : "var(--warn)";

    return (
      <div className="space-y-4">
        <div className="card animate-pop-in p-8 text-center">
          <div
            className="mx-auto grid h-32 w-32 place-items-center rounded-full"
            style={{
              background: `conic-gradient(${color} ${pct * 3.6}deg, var(--bg-soft) 0deg)`,
            }}
            role="img"
            aria-label={`Nilai ${pct} persen`}
          >
            <div
              className="grid h-24 w-24 place-items-center rounded-full"
              style={{ background: "var(--card)" }}
            >
              <span className="text-3xl font-bold" style={{ color }}>
                {pct}%
              </span>
            </div>
          </div>

          <p className="mt-5 text-lg font-bold">
            {passed ? "Kerja bagus!" : "Hampir sampai!"}
          </p>
          <p className="muted mt-1 text-sm">
            {result.score} dari {result.total} soal benar
            {!passed && ` - Target latihan ${KKM}%`}
          </p>

          {result.convertedScore && (
            <div
              className="mx-auto mt-5 max-w-2xl rounded-xl border p-4 text-left"
              style={{
                borderColor: "var(--line)",
                background: "var(--bg-soft)",
              }}
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase text-[var(--muted)]">
                    TOEFL ITP Estimated Score
                  </p>
                  <p className="mt-1 text-2xl font-bold tabular">
                    {result.convertedScore.totalLabel}
                  </p>
                </div>
                <p className="muted max-w-sm text-xs">
                  Skor memakai tabel konversi bawaan paket latihan ini.
                </p>
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {result.convertedScore.sections.map((section) => (
                  <div
                    key={section.id}
                    className="rounded-lg border p-3"
                    style={{
                      borderColor: "var(--line)",
                      background: "var(--card)",
                    }}
                  >
                    <p className="text-xs font-bold">{section.title}</p>
                    <p className="muted mt-1 text-xs">
                      Raw {section.raw}/{section.total}
                    </p>
                    <p className="mt-2 text-lg font-bold tabular">
                      {section.scaled}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="muted mx-auto mt-3 max-w-sm text-sm">
            {passed
              ? "Kamu sudah menguasai materi ini. Lanjutkan ke paket berikutnya."
              : "Baca pembahasan di bawah, lalu ulangi kuisnya."}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button onClick={reset} className="btn btn-primary">
              Ulangi kuis
            </button>
            <Link href="/quiz" className="btn btn-ghost">
              Latihan lain
            </Link>
            <Link href="/riwayat" className="btn btn-ghost">
              Lihat riwayat
            </Link>
          </div>
        </div>

        {/* Sertifikat hanya terbit untuk tes bersection yang punya konversi
            skor — yaitu simulasi TOEFL yang benar dikerjakan sampai selesai. */}
        {certificate && result.convertedScore && (
          <>
            <div className="card flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-semibold">Sertifikat kamu sudah terbit</p>
                <p className="muted mt-0.5 text-sm">
                  {certificate.emailedTo
                    ? `Sudah dikirim ke ${certificate.emailedTo}.`
                    : "Unduh PDF-nya, atau kirim ke emailmu."}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`/api/certificate/${certificate.attemptId}`}
                  download={`Sertifikat-${certificate.serial}.pdf`}
                  className="btn btn-primary"
                >
                  Download PDF
                </a>
                <button
                  onClick={sendCertificate}
                  disabled={emailing}
                  className="btn btn-ghost"
                >
                  {emailing
                    ? "Mengirim…"
                    : certificate.emailedTo
                      ? "Kirim ulang ke email"
                      : "Kirim ke email"}
                </button>
                <button onClick={() => window.print()} className="btn btn-ghost">
                  Cetak
                </button>
              </div>
            </div>

            <div id="cert-print">
              <Certificate
                name={certificate.name}
                serial={certificate.serial}
                issuedAt={certificate.issuedAt}
                testLabel={certificate.testLabel}
                score={result.convertedScore}
              />
            </div>
          </>
        )}

        {hasLanguageReview && <section className="card space-y-4 p-5" aria-label="Ringkasan kemampuan bahasa">
          <h2 className="text-lg font-bold">Peta kemampuanmu</h2>
          <div className="grid gap-4 sm:grid-cols-2">{reviewSections.filter(section => result.review.some(q => q.sectionId === section.id)).map(section => {
            const items = result.review.filter(q => q.sectionId === section.id);
            const right = items.filter(q => q.correct).length;
            return <div key={section.id} className="rounded-xl border p-4" style={{ borderColor: "var(--line)" }}><h3 className="font-semibold">{section.label}</h3><p className="my-2 text-2xl font-bold">{right}/{items.length}</p><progress className="w-full" value={right} max={items.length} aria-label={section.label} /><p className="muted mt-2 text-sm">{section.tip}</p></div>;
          })}</div>
          <p className="muted text-sm">Nilai latihan internal, bukan skor sertifikasi resmi. Jawaban kosong ikut masuk ke daftar perlu diulang.</p>
          <label className="flex items-center gap-2"><input type="checkbox" checked={reviewOnlyWrong} onChange={e => setReviewOnlyWrong(e.target.checked)} />Tampilkan hanya soal salah atau kosong</label>
          {reviewOnlyWrong && result.score === result.total && <p role="status">Semua jawaban benar. Kamu bisa meninjau kembali seluruh soal dengan mematikan filter.</p>}
        </section>}
        <h2 className="pt-2 font-semibold">Pembahasan</h2>

        {result.review.map((q, i) => {
          const correctKeys = q.correctIndexes ?? [q.correctIndex];
          const chosenKeys = selectedIndexes(q.chosen ?? undefined);
          const correct = q.answerType === "text" ? q.correct :
            correctKeys.length === chosenKeys.length &&
            [...correctKeys]
              .sort((a, b) => a - b)
              .every((value, index) => value === [...chosenKeys].sort((a, b) => a - b)[index]);
          if (hasLanguageReview && reviewOnlyWrong && correct) return null;
          return (
            <div
              key={q.id}
              className="card animate-fade-up overflow-hidden p-5"
              style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
            >
              <div className="flex gap-3">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs"
                  style={{
                    background: correct ? "var(--ok-soft)" : "var(--danger-soft)",
                  }}
                  aria-label={correct ? "Benar" : "Salah"}
                >
                  {correct ? "OK" : "X"}
                </span>
                <p className="flex-1 font-medium">
                  {i + 1}. {q.language === "ar" ? q.prompt.split("\n").map((line, index) => <span dir="auto" className="block leading-loose" key={index}>{line}</span>) : q.prompt}
                </p>
              </div>

              {hasLanguageReview && (q.sectionId === "hsk-listening" || q.sectionId === "ar-listening" || q.sectionId === "ja-listening" || q.sectionId === "ko-listening" || q.sectionId === "de-listening" || q.sectionId === "nl-listening" || q.sectionId === "tr-listening") && (<div className="mt-3 space-y-2"><p className="text-sm font-semibold">Dengarkan & tirukan · nomor {i + 1}</p><audio controls preload="none" className="w-full" aria-label={`Ulangi listening nomor ${i + 1}`} src={`/materials/${reviewAudioFolder}/clips/${String(groupedListening ? Math.floor(i / 4) + 1 : i + 1).padStart(2, '0')}.mp3`} /></div>)}

              {q.answerType === "text" && <div className="mt-3 space-y-2 pl-9"><p>Jawabanmu: <span lang={q.language} dir="auto" className="font-medium">{typeof q.chosen === "string" && q.chosen.trim() ? q.chosen : "Belum dijawab"}</span></p><p>Kunci yang diterima: <span lang={q.language} dir="auto" className="font-medium">{q.acceptedAnswers?.join(" / ")}</span></p></div>}
              <ul className="mt-3 space-y-1.5 pl-9">
                {q.options.map((opt, idx) => {
                  const isKey = correctKeys.includes(idx);
                  const isChosen = answerIncludes(q.chosen, idx);
                  return (
                    <li
                      key={idx}
                      className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm"
                      style={{
                        background: isKey
                          ? "var(--ok-soft)"
                          : isChosen
                            ? "var(--danger-soft)"
                            : "transparent",
                        color: isKey
                          ? "var(--ok)"
                          : isChosen
                            ? "var(--danger)"
                            : undefined,
                        fontWeight: isKey || isChosen ? 600 : 400,
                      }}
                    >
                      <span className="w-4 shrink-0">{LETTERS[idx]}.</span>
                      <span dir="auto" className={q.language === "ar" ? "flex-1 text-base leading-loose" : "flex-1"}>{opt}</span>
                      {isKey && <span className="badge">kunci</span>}
                      {isChosen && !isKey && (
                        <span className="badge">jawabanmu</span>
                      )}
                    </li>
                  );
                })}
              </ul>

              <p
                className="muted mt-3 ml-9 whitespace-pre-line rounded-lg px-3 py-2 text-sm leading-relaxed"
                style={{ background: "var(--bg-soft)" }}
              >
                {q.language === "ar" ? q.explanation.split("\n").map((line, index) => <span dir="auto" className="block leading-loose" key={index}>{line || "\u00a0"}</span>) : q.explanation}
              </p>
            </div>
          );
        })}

        <button onClick={reset} className="btn btn-ghost w-full">
          Ulangi kuis ini
        </button>
      </div>
    );
  }

  const sectionProgress =
    currentTotal > 0 ? Math.round((currentAnswered / currentTotal) * 100) : 0;
  const totalProgress = total > 0 ? Math.round((answered / total) * 100) : 0;
  const showQuestions = !isSectionedTest || sectionStarted;

  return (
    <div className="space-y-4">
      {isSectionedTest && currentSection && (
        <div className="card overflow-hidden">
          <div
            className="grid gap-4 border-b p-4 lg:grid-cols-[1fr_auto]"
            style={{ borderColor: "var(--line)" }}
          >
            <div>
              {/* Listening Part A/B/C tampil sebagai satu "Listening" walau
                  dikerjakan di tiga halaman terpisah. */}
              <div className="flex flex-wrap gap-2">
                {groups.map((group, index) => {
                  const active = group.sectionIds.includes(currentSection.id);
                  const done = group.sectionIds.every(
                    (id) => completedSections[id]
                  );
                  return (
                    <span
                      key={group.id}
                      className="badge"
                      style={{
                        background: active
                          ? "var(--brand)"
                          : done
                            ? "var(--ok-soft)"
                            : "var(--bg-soft)",
                        color: active
                          ? "#fff"
                          : done
                            ? "var(--ok)"
                            : "var(--muted)",
                      }}
                    >
                      {index + 1}. {group.title}
                      {active && group.sectionIds.length > 1 && (
                        <span className="ml-1 opacity-80">
                          · Part{" "}
                          {String.fromCharCode(
                            65 + group.sectionIds.indexOf(currentSection.id)
                          )}
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
              <h2 className="mt-3 text-xl font-bold">{currentSection.title}</h2>
              <p className="muted mt-1 max-w-3xl text-sm">
                {currentSection.instructions}
              </p>
            </div>

            <div
              className="rounded-xl border px-4 py-3 text-center tabular"
              style={{
                borderColor: "var(--line)",
                background:
                  timeLeft !== null && timeLeft <= 300
                    ? "var(--danger-soft)"
                    : "var(--bg-soft)",
                color:
                  timeLeft !== null && timeLeft <= 300
                    ? "var(--danger)"
                    : undefined,
              }}
            >
              <p className="text-xs font-bold uppercase">Time</p>
              <p className="text-2xl font-bold">
                {formatTime(timeLeft ?? currentSection.durationMinutes * 60)}
              </p>
              <p className="muted text-xs">
                {currentAnswered}/{currentTotal} answered
              </p>
            </div>
          </div>

          <div className="grid gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="space-y-3">
              <div
                className="h-2 overflow-hidden rounded-full"
                style={{ background: "var(--bg-soft)" }}
                role="progressbar"
                aria-valuenow={sectionProgress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${sectionProgress}%`,
                    background: "var(--brand)",
                  }}
                />
              </div>

              {!sectionStarted ? (
                <div
                  className="rounded-xl border p-5"
                  style={{ borderColor: "var(--line)" }}
                >
                  <p className="font-semibold">Ready for this section?</p>
                  <p className="muted mt-1 text-sm">
                    Setelah dimulai, timer section berjalan. Section yang sudah
                    selesai tidak dibuka kembali.
                  </p>

                  {currentSection.directions && (
                    <div
                      className="mt-4 max-h-72 overflow-y-auto rounded-lg border p-4"
                      style={{
                        borderColor: "var(--line)",
                        background: "var(--bg-soft)",
                      }}
                    >
                      <p className="text-xs font-semibold uppercase tracking-wide">
                        Directions
                      </p>
                      <p className="muted mt-2 whitespace-pre-line text-sm leading-relaxed">
                        {currentSection.directions}
                      </p>
                    </div>
                  )}

                  <button onClick={startSection} className="btn btn-primary mt-4">
                    Start section
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {currentSection.audio && (
                    <ListeningAudio
                      key={currentSection.id}
                      src={currentSection.audio}
                      label={currentSection.shortTitle}
                    />
                  )}
                </div>
              )}
            </div>

            <div
              className="rounded-xl border p-3 text-sm"
              style={{
                borderColor: "var(--line)",
                background: "var(--bg-soft)",
              }}
            >
              <p className="font-semibold">Answer sheet</p>
              <p className="muted mt-1 text-xs">
                Total progress: {answered}/{total} ({totalProgress}%)
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {currentQuestions.map((q, i) => {
                  const done = hasAnswer(answers[q.id]);
                  return (
                    <a
                      key={q.id}
                      href={`#q-${q.id}`}
                      aria-label={`Ke soal ${i + 1}${done ? ", sudah dijawab" : ""}`}
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold transition-colors"
                      style={{
                        background: done ? "var(--brand)" : "var(--card)",
                        color: done ? "#fff" : "var(--muted)",
                        border: `1px solid ${done ? "var(--brand)" : "var(--line)"}`,
                      }}
                    >
                      {i + 1}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {!isSectionedTest && (
        <div className="card sticky top-[4.75rem] z-20 p-3.5 md:top-4">
          <div className="flex items-center gap-3">
            <div
              className="h-2 flex-1 overflow-hidden rounded-full"
              style={{ background: "var(--bg-soft)" }}
              role="progressbar"
              aria-valuenow={answered}
              aria-valuemin={0}
              aria-valuemax={total}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${(answered / total) * 100}%`,
                  background: "var(--brand)",
                }}
              />
            </div>
            <span className="text-xs font-bold whitespace-nowrap">
              {answered}/{total}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {questions.map((q, i) => {
              const done = hasAnswer(answers[q.id]);
              return (
                <a
                  key={q.id}
                  href={`#q-${q.id}`}
                  aria-label={`Ke soal ${i + 1}${done ? ", sudah dijawab" : ""}`}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold transition-colors"
                  style={{
                    background: done ? "var(--brand)" : "var(--bg-soft)",
                    color: done ? "#fff" : "var(--muted)",
                    border: `1px solid ${done ? "var(--brand)" : "var(--line)"}`,
                  }}
                >
                  {i + 1}
                </a>
              );
            })}
          </div>
        </div>
      )}

      {showQuestions &&
        currentQuestions.map((q, i) => (
          <div
            key={q.id}
            id={`q-${q.id}`}
            className="card scroll-mt-56 p-4 sm:p-5 md:scroll-mt-40"
          >
            {q.passageText && (
              <div
                className="mb-4 rounded-xl border p-4"
                style={{
                  borderColor: "var(--line)",
                  background: "var(--bg-soft)",
                }}
              >
                {q.passageTitle && (
                  <h2 className="text-lg font-bold">{q.passageTitle}</h2>
                )}
                {/* Pembagian baris naskah dipertahankan supaya penanda nomor
                    baris (5, 10, ...) tetap di kirinya — soal merujuk "line 6". */}
                <p className="mt-3 max-h-[520px] overflow-y-auto whitespace-pre-line pr-2 text-sm leading-relaxed">
                  {q.passageText}
                </p>
              </div>
            )}

            <p className="whitespace-pre-line font-medium">
              <span className="muted mr-1.5 font-bold">{i + 1}.</span>
              {q.language === "ar" ? q.prompt.split("\n").map((line, index) => <span dir="auto" className="block leading-loose" key={index}>{line}</span>) : q.prompt}
            </p>
            {q.maxSelections && q.maxSelections > 1 && (
              <p className="muted mt-1 text-xs">
                Pilih {q.maxSelections} jawaban. Soal ini bernilai{" "}
                {q.points ?? 1} poin.
              </p>
            )}

            {q.answerType === "text" && <div className="mt-4"><label htmlFor={`writing-${q.id}`} className="label">{q.language === "ar" ? "Jawaban dalam bahasa Arab" : isTurkish ? "Jawaban dalam bahasa Turki" : isDutch ? "Jawaban dalam bahasa Belanda" : isGerman ? "Jawaban dalam bahasa Jerman" : isKorean ? "Jawaban dalam Hangul" : isJapanese ? "Jawaban dalam bahasa Jepang" : "Jawaban dalam hanzi sederhana"}</label><input id={`writing-${q.id}`} lang={q.language ?? "zh"} dir={q.language === "ar" ? "rtl" : "auto"} type="text" autoComplete="off" spellCheck={false} maxLength={200} className="input mt-1 text-lg" value={typeof answers[q.id] === "string" ? String(answers[q.id]) : ""} onChange={e => { const value = e.target.value; setAnswers(previous => ({ ...previous, [q.id]: value })); }} /><p className="muted mt-2 text-xs">{q.language === "ar" ? "Gunakan huruf Arab, dengan atau tanpa harakat. Maksimal 200 karakter." : isTurkish ? "Perhatikan huruf kapital dan ejaan ç, ğ, ı, İ, ö, ş, ü." : isDutch ? "Perhatikan huruf kapital dan spasi antarkata." : isGerman ? "Perhatikan huruf kapital. Untuk ä, ö, ü, ß boleh gunakan ae, oe, ue, ss." : isKorean ? "Ketik Hangul dengan spasi antarkata. Tulis partikel menyatu dengan kata sebelumnya." : isJapanese ? "Gunakan papan ketik Jepang dan ikuti aksara yang diminta. Maksimal 200 karakter." : "Gunakan IME Mandarin. Maksimal 200 karakter. Jangan tulis pinyin sebagai jawaban."}</p></div>}
            <div className="mt-3.5 space-y-2">
              {q.options.map((opt, idx) => {
                const selected = answerIncludes(answers[q.id], idx);
                const maxSelections = q.maxSelections ?? 1;
                const multi = maxSelections > 1;
                return (
                  <label
                    key={idx}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-colors"
                    style={{
                      borderColor: selected ? "var(--brand)" : "var(--line)",
                      background: selected ? "var(--brand-soft)" : "transparent",
                    }}
                  >
                    <input
                      type={multi ? "checkbox" : "radio"}
                      name={q.id}
                      checked={selected}
                      onChange={() => {
                        setAnswers((current) => {
                          if (!multi) return { ...current, [q.id]: idx };

                          const existing = selectedIndexes(current[q.id]);
                          const next = existing.includes(idx)
                            ? existing.filter((value) => value !== idx)
                            : [...existing, idx].slice(0, maxSelections);

                          const updated = { ...current };
                          if (next.length > 0) updated[q.id] = next;
                          else delete updated[q.id];
                          return updated;
                        });
                      }}
                      className="sr-only"
                    />
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold transition-colors"
                      style={{
                        background: selected ? "var(--brand)" : "var(--bg-soft)",
                        color: selected ? "#fff" : "var(--muted)",
                      }}
                      aria-hidden
                    >
                      {LETTERS[idx]}
                    </span>
                    <span dir="auto" className={q.language === "ar" ? "flex-1 text-base leading-loose" : "flex-1"}>{opt}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}

      <div className="card safe-bottom sticky bottom-2 z-20 flex flex-col gap-2.5 p-3.5 sm:flex-row sm:items-center sm:gap-3">
        <p className="muted flex-1 text-sm">
          {isSectionedTest
            ? currentAllAnswered
              ? "Semua soal section ini sudah dijawab."
              : `Section ini masih punya ${currentTotal - currentAnswered} soal kosong.`
            : allAnswered
              ? "Semua soal sudah dijawab."
              : `Masih ada ${total - answered} soal yang belum dijawab.`}
        </p>
        <div className="flex gap-2">
          {(isSectionedTest ? !currentAllAnswered : !allAnswered) &&
            showQuestions && (
              <button
                onClick={jumpToFirstUnanswered}
                className="btn btn-ghost flex-1 sm:flex-none"
              >
                Ke soal kosong
              </button>
            )}

          {isSectionedTest && !isLastSection ? (
            <button
              onClick={() => setConfirming("next-section")}
              disabled={!sectionStarted || pending}
              className="btn btn-primary flex-1 sm:flex-none"
            >
              Next section
            </button>
          ) : (
            <button
              onClick={() => setConfirming("submit")}
              disabled={!canSubmit || (isSectionedTest && !sectionStarted) || pending}
              className="btn btn-primary flex-1 sm:flex-none"
            >
              {pending && <span className="spinner" />}
              {pending ? "Menilai..." : "Kumpulkan"}
            </button>
          )}
        </div>
      </div>

      {confirming === "submit" && (
        <ConfirmDialog
          title="Kumpulkan jawaban?"
          body={
            <p>
              Kamu menjawab <strong>{answered}</strong> dari{" "}
              <strong>{total}</strong> soal. Setelah dikumpulkan, nilai akan
              tersimpan di riwayat dan pembahasan akan ditampilkan.
            </p>
          }
          confirmLabel="Ya, kumpulkan"
          pending={pending}
          onConfirm={submit}
          onCancel={() => setConfirming(null)}
        />
      )}

      {confirming === "next-section" && currentSection && (
        <ConfirmDialog
          title="Lanjut ke section berikutnya?"
          body={
            <p>
              Kamu menjawab <strong>{currentAnswered}</strong> dari{" "}
              <strong>{currentTotal}</strong> soal di {currentSection.shortTitle}.
              Setelah lanjut, section ini ditutup.
            </p>
          }
          confirmLabel="Ya, lanjut"
          pending={pending}
          onConfirm={() => finishSection(false)}
          onCancel={() => setConfirming(null)}
        />
      )}

      {fsWarning && (
        <ConfirmDialog
          title="Keluar dari layar penuh"
          danger
          body={
            <p>
              Kamu keluar dari mode layar penuh, tetapi{" "}
              <strong>ujian masih berjalan dan timer tetap menghitung</strong>.
              Kembali ke layar penuh agar tetap fokus, atau lanjutkan tanpa
              layar penuh.
            </p>
          }
          confirmLabel="Kembali ke layar penuh"
          onConfirm={() => {
            setFsWarning(false);
            void enterFullscreen();
          }}
          onCancel={() => setFsWarning(false)}
        />
      )}
    </div>
  );
}
