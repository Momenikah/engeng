import arabicLevel3 from "@/lib/arabic-level3.json";
import arabicLevel2 from "@/lib/arabic-level2.json";
import arabicLevel1 from "@/lib/arabic-level1.json";
import ArabicGuide from "@/components/ArabicGuide";
import speakingTasks from "@/lib/mandarin-speaking.json";
import hskAdvanced from "@/lib/mandarin-hsk7-9.json";
import hsk6 from "@/lib/mandarin-hsk6.json";
import hsk5 from "@/lib/mandarin-hsk5.json";
import hsk4 from "@/lib/mandarin-hsk4.json";
import hsk3 from "@/lib/mandarin-hsk3.json";
import hsk2 from "@/lib/mandarin-hsk2.json";
import hsk1 from "@/lib/mandarin-hsk1.json";
import c2 from "@/lib/english-c2.json";
import c1 from "@/lib/english-c1.json";
import b2 from "@/lib/english-b2.json";
import b1 from "@/lib/english-b1.json";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getStudied } from "@/lib/materials";
import LanguageGrid from "@/components/LanguageGrid";
import { WordCards, Dictation, Review } from "@/components/A1Activities";
import LessonPractice from "@/components/LessonPractice";
import a2 from "@/lib/english-a2.json";
import a1 from "@/lib/english-a1.json";
import {
  getQuiz,
  isLanguageCode,
  LANGUAGE_LABEL,
  LANGUAGES,
  materialsByLanguage,
  type LanguageCode,
} from "@/lib/catalog";

const englishLevels = [
  ["A1", "Pemula", "Berkenalan, berbelanja, dan membuat janji sederhana."],
  ["A2", "Dasar", "Bercerita tentang pengalaman dan kebutuhan sehari-hari."],
  ["B1", "Menengah", "Menjelaskan rencana dan menyampaikan pendapat."],
  ["B2", "Menengah atas", "Membahas isu aktual dan membandingkan argumen."],
  ["C1", "Mahir", "Menggunakan bahasa untuk studi dan pekerjaan profesional."],
  [
    "C2",
    "Sangat mahir",
    "Menangkap nuansa makna dan menyampaikan gagasan secara tepat.",
  ],
];
const b1Groups = [
  "Perubahan dan cerita masa lalu",
  "Pendapat, perbandingan, dan pengandaian",
  "Komunikasi dan layanan",
  "Kesimpulan, aturan, dan kegiatan warga",
  "Pemecahan masalah dan usulan",
];
const a1Groups = [
  "Identitas dan keluarga",
  "Rumah dan rutinitas",
  "Hobi dan belanja",
  "Aktivitas di luar rumah",
  "Pengalaman dan rencana",
];

const a2Groups = [
  "Kebiasaan dan perbandingan",
  "Kejadian lampau dan pengalaman",
  "Rencana dan kesepakatan",
  "Belanja, aturan, dan saran",
  "Deskripsi dan komunikasi praktis",
];

const englishCourses = [
  {
    code: "A1",
    units: a1,
    groups: a1Groups,
    intro: "Belajar memahami percakapan singkat dan menulis pesan sederhana.",
  },
  {
    code: "A2",
    units: a2,
    groups: a2Groups,
    intro:
      "Belajar menceritakan pengalaman, membandingkan pilihan, dan menyusun rencana bersama.",
  },
  {
    code: "B1",
    units: b1,
    groups: b1Groups,
    intro:
      "Belajar menyampaikan pendapat dengan bukti, menangani masalah layanan, dan menulis usulan 100–130 kata.",
  },
  {
    code: "B2",
    units: b2,
    groups: [
      "Narasi, dugaan, dan keputusan masa lalu",
      "Menilai klaim dan membaca data",
      "Negosiasi dan komunikasi profesional",
      "Struktur kalimat dan perbandingan argumen",
      "Ulasan, sintesis, dan rekomendasi",
    ],
    intro:
      "Belajar menilai bukti, menegosiasikan kesepakatan, dan menulis rekomendasi 150–190 kata.",
  },
  {
    code: "C1",
    units: c1,
    groups: [
      "Makna tersirat, nada, dan penilaian kritis",
      "Inversi, pengandaian, dan kohesi teks",
      "Pengukuran, sintesis, dan independensi sumber",
      "Negosiasi dan ketepatan bahasa profesional",
      "Kritik, adaptasi bahasa, dan memo keputusan",
    ],
    intro:
      "Belajar membaca maksud tersirat, menguji bukti dari beberapa sumber, dan mempertahankan rekomendasi dalam memo 220–260 kata.",
  },
  {
    code: "C2",
    units: c2,
    groups: [
      "Ironi, praanggapan, dan suara narator",
      "Penekanan, pengandaian, dan cakupan negasi",
      "Inferensi, kausalitas, dan kredibilitas sumber",
      "Negosiasi, moderasi, dan ragam bahasa",
      "Kritik sastra, penerjemahan, dan pembelaan argumen",
    ],
    intro:
      "Tafsirkan makna tersirat, uji penjelasan yang bersaing, dan pertahankan rekomendasi dalam memo 280–320 kata serta presentasi empat menit.",
  },
];

export default async function MaterialsPage({
  searchParams,
}: {
  searchParams: Promise<{
    lang?: string;
    level?: string;
    lesson?: string;
    review?: string;
  }>;
}) {
  const { lang, level, lesson, review } = await searchParams;
  const me = await requireUser();
  if (!lang || !isLanguageCode(lang)) {
    const counts = Object.fromEntries(
      LANGUAGES.map((l) => [l.code, materialsByLanguage(l.code).length]),
    ) as Record<LanguageCode, number>;
    return (
      <div className="space-y-6">
        <header>
          <h1 className="page-title">Materi</h1>
          <p className="muted">
            Pilih bahasa untuk melihat level dan pelajaran.
          </p>
        </header>
        <LanguageGrid
          basePath="/materials"
          counts={counts}
          itemLabel="pelajaran"
        />
      </div>
    );
  }
  const back = (
    <Link className="muted text-sm" href="/materials">
      ← Semua bahasa
    </Link>
  );
  if (lang !== "en" && lang !== "zh" && lang !== "ar")
    return (
      <div className="space-y-5">
        {back}
        <h1 className="page-title">Materi {LANGUAGE_LABEL[lang]}</h1>
        <div className="card space-y-4 p-6">
          <p>Materi untuk bahasa ini belum tersedia.</p>
          <Link className="btn btn-ghost" href={`/quiz?lang=${lang}`}>
            Lihat latihan soal
          </Link>
        </div>
      </div>
    );
  const studied = await getStudied(me.id);
  const ar = lang === "ar";
  const zh = lang === "zh";
  const label = LANGUAGE_LABEL[lang];
  const home = `/materials?lang=${lang}`;
  const levelUrl = (code: string) => home + "&level=" + code;
  const levels = ar
    ? [
        [
          "Level1",
          "Pemula",
          "Kenali huruf dan harakat, lalu berlatih memperkenalkan diri, berbelanja, serta membuat janji.",
        ],
        [
          "Level2",
          "Dasar lanjutan",
          "Ceritakan pengalaman, bandingkan pilihan perjalanan, dan buat rencana bersyarat.",
        ],
        [
          "Level3",
          "Menengah",
          "Tafsirkan pengumuman, telusuri rujukan kata ganti, dan gunakan data untuk mendukung usulan.",
        ],
      ]
    : zh
      ? [
          [
            "HSK1",
            "Pemula",
            "Pelajari bunyi, Hanzi, dan percakapan sehari-hari dengan pinyin bernada.",
          ],
          [
            "HSK2",
            "Pemula lanjutan",
            "Ceritakan pengalaman, bandingkan pilihan, dan susun rencana bersama.",
          ],
          [
            "HSK3",
            "Menengah awal",
            "Ceritakan perubahan, jelaskan syarat, dan tulis pengumuman kegiatan.",
          ],
          [
            "HSK4",
            "Menengah",
            "Uji asumsi, bandingkan pilihan, dan susun rekomendasi dari hasil survei.",
          ],
          [
            "HSK5",
            "Menengah atas",
            "Telaah berita, nilai kekuatan bukti, dan tulis rekomendasi untuk pembaca tertentu.",
          ],
          [
            "HSK6",
            "Lanjutan",
            "Telusuri sumber, baca makna tersirat, dan pisahkan ringkasan dari ulasan kritis.",
          ],
          [
            "HSK7-9",
            "Mahir",
            "Padukan beberapa sumber, terjemahkan negosiasi, dan pertahankan argumen secara lisan.",
          ],
        ]
      : englishLevels;
  const arabicCourses = [
    {
      code: "Level1",
      units: arabicLevel1,
      groups: [
        "Salam, nama, dan kabar",
        "Kelas, keluarga, dan kepemilikan",
        "Lokasi, angka, dan waktu",
        "Rutinitas, makanan, dan belanja",
        "Arah, hobi, dan membuat janji",
      ],
      intro:
        "Pelajari bahasa Arab baku dengan harakat, panduan Latin, dan terjemahan Indonesia. Di akhir level, tulis dan bacakan undangan 25–40 kata.",
    },
    {
      code: "Level2",
      units: arabicLevel2,
      groups: [
        "Pengalaman dan kejadian lampau",
        "Transportasi dan rencana perjalanan",
        "Kesehatan dan kegiatan di rumah",
        "Belajar dan berkomunikasi",
        "Rencana bersyarat dan proyek akhir",
      ],
      intro:
        "Latih bahasa Arab baku lewat dialog, dikte, dan bacaan berharakat. Pada proyek akhir, tulis pesan 40–60 kata dan sampaikan secara lisan.",
    },
    {
      code: "Level3",
      units: arabicLevel3,
      groups: [
        "Pengumuman dan urutan kejadian",
        "Belanja, pengiriman, dan layanan pelanggan",
        "Syarat dan strategi belajar",
        "Perbandingan dan penafsiran data",
        "Penyuntingan dan usulan resmi",
      ],
      intro:
        "Pahami bentuk pasif, kalimat bersyarat, dan rujukan kata ganti melalui dialog dan bacaan. Pada proyek akhir, tulis usulan 60–80 kata berdasarkan survei dan presentasikan dalam dua menit.",
    },
  ];
  const courses = ar
    ? arabicCourses
    : zh
      ? [
          {
            code: "HSK1",
            units: hsk1,
            groups: [
              "Nada dan perkenalan",
              "Waktu, rutinitas, dan belajar",
              "Makanan dan belanja",
              "Lokasi, perjalanan, dan cuaca",
              "Kegiatan dan rencana bersama",
            ],
            intro:
              "Latihan pemula pendamping HSK 1 dengan Hanzi sederhana, pinyin bernada, dan terjemahan Indonesia. Beberapa kosakata tambahan digunakan untuk percakapan sehari-hari.",
          },
          {
            code: "HSK2",
            units: hsk2,
            groups: [
              "Pengalaman dan kebiasaan",
              "Perbandingan dan pilihan",
              "Perjalanan, waktu, dan alasan",
              "Hasil tindakan dan keterampilan",
              "Kemampuan dan rencana bersama",
            ],
            intro:
              "Latihan pendamping HSK 2 dengan Hanzi, pinyin bernada, dan terjemahan Indonesia. Kosakata tambahan membantu kamu berlatih dalam situasi sehari-hari.",
          },
          {
            code: "HSK3",
            units: hsk3,
            groups: [
              "Perubahan dan kebiasaan",
              "Tindakan, arah, dan hasil",
              "Waktu, dugaan, dan kejadian",
              "Memilih dan menyatakan syarat",
              "Pendapat, pencapaian, dan pengumuman",
            ],
            intro:
              "Latihan pendamping HSK 3 dengan dialog, bacaan, dan tugas menulis. Pelajari pola kalimat melalui situasi sehari-hari, termasuk beberapa kosakata tambahan.",
          },
          {
            code: "HSK4",
            units: hsk4,
            groups: [
              "Sumber informasi dan sudut pandang",
              "Keputusan, syarat, dan pengecualian",
              "Alternatif dan konsekuensi pilihan",
              "Perubahan, sebab, dan pencegahan",
              "Penekanan, perbandingan, dan laporan",
            ],
            intro:
              "Latihan pendamping HSK 4 dengan dialog dan bacaan tentang studi, pekerjaan, dan kehidupan sehari-hari. Gunakan data survei untuk menulis laporan akhir sepanjang 120–160 Hanzi.",
          },
          {
            code: "HSK5",
            units: hsk5,
            groups: [
              "Sumber berita dan batas kesimpulan",
              "Harapan, kenyataan, dan penilaian",
              "Proses, dampak, dan bukti",
              "Peluang, risiko, dan pilihan",
              "Penafsiran, proposal, dan evaluasi",
            ],
            intro:
              "Latihan pendamping HSK 5 dengan dialog, bacaan, dan tugas menulis tentang kehidupan masyarakat dan dunia kerja. Di akhir kursus, tulis memo 160–220 Hanzi untuk menilai uji coba berbagi sepeda di sekolah.",
          },
          {
            code: "HSK6",
            units: hsk6,
            groups: [
              "Verifikasi sumber dan batas klaim",
              "Pengandaian dan penalaran sebab akibat",
              "Detail naratif dan perubahan sudut pandang",
              "Ringkasan dan ketepatan penafsiran",
              "Evaluasi kebijakan dan ulasan kritis",
            ],
            intro:
              "Latihan pendamping HSK 6 dengan laporan, cerita pendek, dan perdebatan kebijakan. Proyek akhir memadukan ringkasan netral 90–120 Hanzi dan ulasan pribadi 100–140 Hanzi.",
          },
          {
            code: "HSK7-9",
            units: hskAdvanced,
            groups: [
              "Menilai arsip, angka, dan bukti",
              "Makna tersirat dan penerjemahan",
              "Sudut pandang dan alur sastra",
              "Ringkasan dan sintesis sumber",
              "Debat, negosiasi, dan presentasi",
            ],
            intro:
              "Paket gabungan HSK 7–9 untuk latihan mandiri. Bandingkan keterangan dari dialog dan bacaan, lalu uji argumenmu lewat tugas lisan. Pada proyek akhir, tulis sintesis 120–160 Hanzi dan rekomendasi 130–180 Hanzi.",
          },
        ]
      : englishCourses;
  const materials = materialsByLanguage(lang);
  function levelProgress(code: string) {
    const lessons = materials.filter((m) => m.folder === `${label} ${code}`);
    const completed = lessons.filter((m) => studied[m.id]).length;
    return (
      <div className="space-y-2">
        <p className="text-sm">
          {completed} dari {lessons.length} pelajaran selesai
        </p>
        <progress
          className="block h-2 w-full accent-teal-600"
          value={completed}
          max={lessons.length}
          aria-label={`Progres ${label} ${code}`}
        />
      </div>
    );
  }
  const selected = courses.find((item) => item.code === level);
  if (!selected)
    return (
      <div className="space-y-6">
        {back}
        <header>
          <h1 className="page-title">Materi {ar ? "Bahasa Arab" : label}</h1>
          <p className="muted">
            {zh
              ? "Pilih level HSK, lalu uji pemahamanmu melalui evaluasi bab dan evaluasi akhir."
              : ar
                ? "Pilih level belajar, lalu lanjutkan ke latihan ujian bahasa Arab."
                : "Pilih level belajar dari A1 hingga C2."}
          </p>
        </header>
        <div className="grid gap-4 md:grid-cols-2">
          {levels.map(([code, name, description]) => {
            const ready = courses.some((item) => item.code === code);
            const content = (
              <>
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-[var(--brand-soft)] px-3 py-2 text-xl font-black">
                    {ar ? code.replace("Level", "Level ") : code}
                  </span>
                  <h2 className="text-lg font-bold">{name}</h2>
                </div>
                <p className="muted text-sm">{description}</p>
                {ready ? (
                  <>
                    {levelProgress(code)}
                    <strong>Lihat pelajaran →</strong>
                  </>
                ) : (
                  <span className="muted text-sm">Belum tersedia</span>
                )}
              </>
            );
            return ready ? (
              <Link
                href={levelUrl(code)}
                key={code}
                className="card card-hover grid gap-4 border-2 border-[var(--brand)] p-6"
              >
                {content}
              </Link>
            ) : (
              <section key={code} className="card grid content-start gap-4 p-6">
                {content}
              </section>
            );
          })}
        </div>
      </div>
    );
  const levelTitle = ar
    ? selected.code.replace("Level", "Level ")
    : selected.code;
  const courseTitle = `${ar ? "Bahasa Arab" : label} ${levelTitle}`;
  const { units, groups } = selected;
  const practice = ar
    ? getQuiz(`arabic-${selected.code.slice(5)}-practice-a`)
    : zh
      ? getQuiz(`hsk-${selected.code.slice(3)}-practice-a`)
      : undefined;
  const practiceB =
    ar && selected.code === "Level3"
      ? getQuiz("arabic-3-practice-b")
      : undefined;
  const folder = `${lang}-${selected.code.toLowerCase()}`;
  const course = levelUrl(selected.code);
  const list = materials.filter((m) => m.folder === `${label} ${level}`);
  const count = list.filter((m) => studied[m.id]).length;
  const next = list.find((m) => !studied[m.id]);
  const chapter = groups.findIndex((_, i) => String(i + 1) === review);
  if (chapter >= 0 || review === "all") {
    const start = chapter < 0 ? 0 : chapter * 4;
    const subset = units.slice(start, chapter < 0 ? units.length : start + 4);
    const checks = subset.flatMap((u, i) => {
      const title = u.title,
        url = list[start + i].url;
      if (chapter < 0) return [{ ...u.finalCheck, title, url }];
      const [word, key] = u.vocab[4 + i];
      const options = subset.map((x) => x.vocab[4 + i][1]);
      const shift = (start / 4 + i * 2 + 1) % 4;
      options.push(...options.splice(0, shift));
      const vocab = {
        title,
        url,
        prompt: `Apa arti “${word}” dalam pelajaran ini?`,
        key,
        options,
        why: `“${word}” berarti ${key}.`,
      };
      const grammar = { ...u.review, title, url };
      return [grammar, vocab];
    });
    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <Link href={course} className="muted text-sm">
          ← Kembali ke {courseTitle}
        </Link>
        <h1 className="page-title">
          {chapter < 0
            ? `Evaluasi akhir ${level}`
            : `Evaluasi bab ${chapter + 1} · ${groups[chapter]}`}
        </h1>
        <p>
          Jawab {checks.length} soal untuk melihat topik yang perlu ditinjau.
          Hasil latihan ini tidak disimpan sebagai nilai ujian.
        </p>
        <Review key={selected.code + review} checks={checks} />
      </div>
    );
  }
  const index = list.findIndex((_, i) => String(i + 1) === lesson);
  const unit: (typeof a1)[number] & {
    pinyin?: (typeof hsk1)[number]["pinyin"];
  } = units[index];
  const py = unit?.pinyin;
  const arabicUnit = ar
    ? arabicCourses.find((item) => item.code === level)?.units[index]
    : undefined;
  const speaking = arabicUnit
    ? arabicUnit.speaking
    : unit && Object.hasOwn(speakingTasks, unit.id)
      ? speakingTasks[unit.id as keyof typeof speakingTasks]
      : undefined;
  const hasSpeaking = ar || selected.code === "HSK7-9";
  if (!unit)
    return (
      <div className="space-y-6">
        <Link href={home} className="muted text-sm">
          ← Semua level {label}
        </Link>
        <header className="card space-y-4 p-6">
          <h1 className="page-title">
            {courseTitle} · {levels.find(([code]) => code === level)?.[1]}
          </h1>
          <p>
            {selected.intro} Setiap pelajaran dilengkapi{" "}
            {hasSpeaking ? "empat" : "tiga"} rekaman, 15 kartu kosakata, dan
            latihan menulis.
          </p>
          <div className="flex flex-wrap gap-2 text-sm">
            {[
              "5 bab",
              "20 pelajaran",
              ...(hasSpeaking
                ? ["80 audio", "20 latihan lisan"]
                : ["60 audio"]),
              `${units.reduce((total, unit) => total + unit.vocab.length, 0)} kartu kosakata`,
            ].map((t) => (
              <span
                className="rounded-lg bg-[var(--brand-soft)] px-3 py-1"
                key={t}
              >
                {t}
              </span>
            ))}
          </div>
          {ar && <ArabicGuide />}
          {zh && (
            <details className="rounded-xl bg-[var(--brand-soft)] p-4">
              <summary className="cursor-pointer font-semibold">
                Panduan nada dan pinyin
              </summary>
              <p className="mt-2">
                Nada 1 mā datar tinggi · 2 má naik · 3 mǎ rendah lalu naik · 4
                mà turun · ma netral. Dengarkan dulu, lalu bandingkan dengan
                transkrip. Pinyin membantu membaca Hanzi, bukan terjemahan.
              </p>
              <p className="mt-2">
                Saat dua nada ketiga berurutan, yang pertama terdengar seperti
                nada kedua. Contohnya nǐ hǎo terdengar seperti ní hǎo. Perubahan
                bunyi 一 dan 不 ditampilkan dalam contoh kalimat.
              </p>
            </details>
          )}
          {levelProgress(selected.code)}
          <Link className="btn btn-primary" href={(next ?? list[0]).url}>
            {!next
              ? "Pelajari kembali"
              : count
                ? "Lanjutkan belajar"
                : "Mulai belajar"}{" "}
            →
          </Link>
        </header>
        {groups.map((name, g) => (
          <section key={name} className="space-y-3">
            <h2 className="text-lg font-bold">
              {g + 1}. {name}
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {list.slice(g * 4, g * 4 + 4).map((m, i) => (
                <Link
                  key={m.id}
                  href={m.url}
                  className="card card-hover flex items-start gap-3 p-5"
                >
                  <span className="rounded-lg bg-[var(--brand-soft)] p-2 text-sm font-bold">
                    {String(g * 4 + i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-semibold">{m.title}</h3>
                    <p className="muted mt-1 text-sm">{m.description}</p>
                    {studied[m.id] && (
                      <p className="mt-2 text-sm font-semibold">✓ Selesai</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
            <Link
              className="btn btn-ghost"
              href={course + "&review=" + (g + 1)}
            >
              Evaluasi bab {g + 1} · 8 soal →
            </Link>
          </section>
        ))}
        <section className="card space-y-3 p-6">
          <h2 className="text-xl font-bold">Evaluasi akhir {levelTitle}</h2>
          <p>
            Uji kembali 20 topik dari kelima bab dan lihat pelajaran yang perlu
            diulang.
          </p>
          <Link className="btn btn-primary" href={course + "&review=all"}>
            Mulai evaluasi →
          </Link>
          {practice && (
            <div className="flex flex-wrap gap-2">
              <Link href={`/quiz/${practice.id}`} className="btn btn-ghost">
                {ar
                  ? practice.title
                  : `Ujian HSK ${selected.code.slice(3)} · Latihan Lengkap A`}{" "}
                →
              </Link>
              {practiceB && (
                <Link href={`/quiz/${practiceB.id}`} className="btn btn-ghost">
                  {practiceB.title} →
                </Link>
              )}
            </div>
          )}
        </section>
      </div>
    );
  return (
    <article className="mx-auto max-w-3xl space-y-5 pb-8" key={unit.id}>
      <Link className="muted text-sm" href={course}>
        ← {courseTitle} · Daftar pelajaran
      </Link>
      <header className="space-y-2">
        <p className="muted text-sm">
          Pelajaran {index + 1} dari {list.length} ·{" "}
          {groups[Math.floor(index / 4)]}
        </p>
        <h1 className="page-title">{unit.title}</h1>
        <p>{unit.goal}</p>
        <nav aria-label="Isi pelajaran" className="flex flex-wrap gap-2 pt-2">
          {[
            "Simak",
            "Kosakata",
            "Bacaan",
            "Dikte",
            "Latihan",
            "Tulis",
            ...(speaking ? ["Lisan"] : []),
          ].map((label) => (
            <a
              className="rounded-lg bg-[var(--brand-soft)] px-3 py-2 text-sm"
              key={label}
              href={"#" + label.toLowerCase()}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      {ar && <ArabicGuide />}
      <section className="card space-y-4 p-5 sm:p-7">
        <h2 id="simak" className="text-xl font-bold">
          Dengarkan dan tirukan
        </h2>
        <p className="muted text-sm">
          Putar sekali tanpa teks. Putar lagi dan tirukan satu kalimat setiap
          kali.
        </p>
        <audio
          key={unit.id}
          controls
          preload="metadata"
          aria-label={unit.title}
          className="w-full"
          src={`/materials/${folder}/${index + 1}.mp3`}
        />
        <details>
          <summary className="cursor-pointer font-semibold">
            Baca transkrip
          </summary>{" "}
          <p
            lang={lang}
            dir={ar ? "rtl" : undefined}
            className="rounded-xl bg-[var(--brand-soft)] p-4 text-lg leading-relaxed"
          >
            {unit.text}
          </p>
          {arabicUnit && (
            <p lang="ar-Latn" className="mt-2">
              {arabicUnit.latinText}
            </p>
          )}
          {py && (
            <p className="mt-2 leading-relaxed" lang="zh-Latn">
              {py.text}
            </p>
          )}
        </details>{" "}
        <details>
          <summary className="cursor-pointer font-semibold">
            Lihat terjemahan
          </summary>
          <p className="mt-2">{unit.meaning}</p>
        </details>
      </section>
      <section className="card space-y-4 p-5 sm:p-7">
        <div id="kosakata">
          <WordCards words={unit.vocab} lang={lang} />
        </div>{" "}
        <h2 className="border-t border-[var(--line)] pt-4 text-xl font-bold">
          {unit.rule}
        </h2>
        <p className="leading-relaxed">{unit.note}</p>
        <div className="rounded-xl bg-[var(--brand-soft)] p-4">
          <strong dir="auto" lang={lang}>
            {unit.example}
          </strong>
          {py && <p lang="zh-Latn">{py.example}</p>}
          <p>{unit.exampleMeaning}</p>
        </div>
        <details className="space-y-2">
          <summary className="cursor-pointer font-semibold">
            Temukan kesalahan · <span lang={lang}>{unit.wrong}</span>
          </summary>
          <p>
            Perbaikan: <strong lang={lang}>{unit.fixed}</strong>
          </p>
          {py && <p lang="zh-Latn">{py.fixed}</p>}
          <p>{unit.tip}</p>
        </details>
      </section>
      <section className="card space-y-4 p-5 sm:p-7" id="bacaan">
        <h2 className="text-xl font-bold">Baca dan pahami</h2>
        <p
          lang={lang}
          dir={ar ? "rtl" : undefined}
          className="text-lg leading-relaxed"
        >
          {unit.reading}
        </p>
        {py && (
          <details>
            <summary className="cursor-pointer font-semibold">
              Lihat pinyin
            </summary>
            <p className="mt-2 leading-relaxed" lang="zh-Latn">
              {py.reading}
            </p>
          </details>
        )}
        <audio
          controls
          preload="none"
          aria-label="Audio bacaan"
          className="w-full"
          src={`/materials/${folder}/reading/${index + 1}.mp3`}
        />
        <details>
          <summary className="cursor-pointer font-semibold">
            Terjemahan bacaan
          </summary>
          <p className="mt-3">{unit.translation}</p>
        </details>
      </section>
      <Dictation
        key={"d" + unit.id}
        arabicLatin={arabicUnit?.latinDictation}
        answer={unit.dictation}
        pinyin={py?.dictation}
        src={`/materials/${folder}/dictation/${index + 1}.mp3`}
      />
      <LessonPractice
        arabic={ar}
        speaking={speaking}
        pinyin={py?.model}
        unit={unit}
        done={!!studied[unit.id]}
        key={unit.id}
      />
      <nav className="flex flex-wrap justify-between gap-3 border-t border-[var(--line)] pt-5">
        <Link className="btn btn-ghost" href={list[index - 1]?.url ?? course}>
          ← {index ? "Sebelumnya" : "Daftar pelajaran"}
        </Link>
        <Link className="btn btn-ghost" href={list[index + 1]?.url ?? course}>
          {list[index + 1] ? "Selanjutnya" : `Kembali ke ${level}`} →
        </Link>
      </nav>
    </article>
  );
}
