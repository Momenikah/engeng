import type { Question } from "@/lib/catalog";

/**
 * TOEFL Practice Test 1 — Section 2: Structure and Written Expression.
 *
 * Disalin dari naskah cetak Section 2 (soal 1-40). Kunci jawaban dari
 * Master/toefl/test1/"Kunci Jawaban TOEFL Practice 1.docx".
 *
 * Dua bagian, satu section (sesuai tes aslinya: 40 soal, 25 menit):
 *   - Structure          (1-15)  : lengkapi kalimat rumpang.
 *   - Written Expression (16-40) : pilih bagian bergaris bawah yang salah.
 *
 * CATATAN kunci jawaban: pada docx, huruf "C" beberapa kali ter-OCR jadi "0"
 * (mis. "4.0", "18.0") dan "10" jadi "i0". Pemetaan "0" -> C dipastikan lewat
 * tata bahasa: soal 4 jawabannya "are measured" (C), soal 18 "abrupt" (C).
 *
 * Written Expression ditampilkan sebagai: kalimat utuh + empat pilihan berisi
 * frasa yang digarisbawahi di naskah, urut sesuai kemunculannya (A-D).
 */

const WE_PROMPT = "Written Expression — pilih bagian yang harus diperbaiki.";

export const toeflStructureDirections = `STRUCTURE
Directions: Items in this part are incomplete sentences. Following each of these sentences, there are four words or phrases. You should select the one word or phrase - (A), (B), (C), or (D) - that best completes the sentence. Then fill in the space on your answer sheet that matches the letter of the answer that you have selected.

Example I
Pepsin _______ an enzyme used in digestion.
(A) that
(B) is
(C) of
(D) being
This sentence should properly read "Pepsin is an enzyme used in digestion." You should fill in (B) on your answer sheet.

Example II
_______ large natural lakes are found in the state of South Carolina.
(A) There are no
(B) Not the
(C) It is not
(D) No
This sentence should properly read "No large natural lakes are found in the state of South Carolina." You should fill in (D) on your answer sheet. As soon as you understand the directions, begin work on this part.

WRITTEN EXPRESSION (soal 16-40)
Directions: The items in this part have four underlined words or phrases. You must identify the one underlined expression - (A), (B), (C), or (D) - that must be changed for the sentence to be correct. Then fill in the space on your answer sheet that matches the letter of the answer that you have selected.

Example I
Lenses may to have either concave or convex shapes.
(A) to have  (B) concave  (C) or  (D) shapes
This sentence should read "Lenses may have either concave or convex shapes." You should therefore select answer (A).

Example II
When painting a fresco, an artist is applied paint directly to the damp plaster of a wall.
(A) When  (B) is applied  (C) directly  (D) of a wall
This sentence should read "When painting a fresco, an artist applies paint directly to the damp plaster of a wall." You should therefore select answer (B). As soon as you understand the directions, begin work on this part.`;

export const toeflStructureQuestions: Question[] = [
  // ---------------------------------------------- STRUCTURE (1-15)
  {
    id: "tp1-s-1",
    sectionId: "structure",
    prompt:
      "_______ dancer Isadora Duncan played a major role in the revolution in dance that took place in the early twentieth century.",
    options: ["Because the", "The", "She was a", "Being a"],
    correctIndex: 1,
    points: 1,
    explanation: 'Kunci jawaban: B. "The dancer Isadora Duncan played a major role..."',
  },
  {
    id: "tp1-s-2",
    sectionId: "structure",
    prompt:
      "Water pressure _______ cracks open small rocks but also breaks great slabs of stone from the faces of cliffs.",
    options: ["either", "not only", "and so", "moreover"],
    correctIndex: 1,
    points: 1,
    explanation: 'Kunci jawaban: B. Pasangan korelatif "not only ... but also".',
  },
  {
    id: "tp1-s-3",
    sectionId: "structure",
    prompt: "_______ types of guitars: acoustic and electric.",
    options: [
      "Basically, there are two",
      "Two of the basic",
      "Basically, two",
      "They are two basic",
    ],
    correctIndex: 0,
    points: 1,
    explanation:
      'Kunci jawaban: A. Kalimat butuh subjek + kata kerja: "there are two types of guitars".',
  },
  {
    id: "tp1-s-4",
    sectionId: "structure",
    prompt: "Both longitude and latitude _______ in degrees, minutes, and seconds.",
    options: ["measuring", "measured", "are measured", "being measured"],
    correctIndex: 2,
    points: 1,
    explanation:
      'Kunci jawaban: C. Kalimat butuh kata kerja utuh berbentuk pasif: "are measured".',
  },
  {
    id: "tp1-s-5",
    sectionId: "structure",
    prompt: "New words are constantly being invented _______ new objects and concepts.",
    options: ["to describe", "a description of", "they describe", "describe"],
    correctIndex: 0,
    points: 1,
    explanation: 'Kunci jawaban: A. Infinitif tujuan: "to describe new objects".',
  },
  {
    id: "tp1-s-6",
    sectionId: "structure",
    prompt: "Modern saw blades are coated with a special _______ plastic.",
    options: [
      "reduction of friction",
      "reduced-friction",
      "friction is reduced",
      "friction-reducing",
    ],
    correctIndex: 3,
    points: 1,
    explanation:
      'Kunci jawaban: D. Bentuk kata sifat majemuk sebelum benda: "friction-reducing plastic".',
  },
  {
    id: "tp1-s-7",
    sectionId: "structure",
    prompt: "Bricks baked in a kiln are much harder _______ that are dried in the sun.",
    options: ["those", "than do those", "than those", "ones"],
    correctIndex: 2,
    points: 1,
    explanation: 'Kunci jawaban: C. Perbandingan: "harder than those that are dried".',
  },
  {
    id: "tp1-s-8",
    sectionId: "structure",
    prompt: "Exactly _______ humans domesticated animals is not known.",
    options: ["how", "by means of", "if", "by which"],
    correctIndex: 0,
    points: 1,
    explanation: 'Kunci jawaban: A. Klausa nomina sebagai subjek: "Exactly how humans...".',
  },
  {
    id: "tp1-s-9",
    sectionId: "structure",
    prompt:
      "Jerome Kern's most famous work is Showboat, _______ most enduring musical comedies.",
    options: [
      "it is one of the finest",
      "of the finest one",
      "the finest one",
      "one of the finest",
    ],
    correctIndex: 3,
    points: 1,
    explanation: 'Kunci jawaban: D. Aposisi: "Showboat, one of the finest...".',
  },
  {
    id: "tp1-s-10",
    sectionId: "structure",
    prompt:
      "_______ snowfield on a mountain slope reaches a depth of about 100 feet, it begins to move slowly forward under its own weight.",
    options: ["Whenever a", "A", "That a", "Should a"],
    correctIndex: 0,
    points: 1,
    explanation: 'Kunci jawaban: A. Butuh konjungsi anak kalimat: "Whenever a snowfield...".',
  },
  {
    id: "tp1-s-11",
    sectionId: "structure",
    prompt:
      "Most comets have two kinds of tails, one made up of dust, _______ made up of electrically charged particles called plasma.",
    options: ["one another", "the other", "other ones", "each other"],
    correctIndex: 1,
    points: 1,
    explanation: 'Kunci jawaban: B. Dua benda: "one ... the other".',
  },
  {
    id: "tp1-s-12",
    sectionId: "structure",
    prompt:
      "By 1820, there were over sixty steamboats on the Mississippi River, _______ were quite luxurious.",
    options: ["many of them", "which many", "many of which", "many that"],
    correctIndex: 2,
    points: 1,
    explanation: 'Kunci jawaban: C. Klausa relatif: "many of which were quite luxurious".',
  },
  {
    id: "tp1-s-13",
    sectionId: "structure",
    prompt:
      "_______ in 1772, Maryland's state capitol is still in use and is one of the most attractive public buildings in the United States.",
    options: ["It was built", "Built", "To build it", "Building"],
    correctIndex: 1,
    points: 1,
    explanation: 'Kunci jawaban: B. Frasa partisip: "Built in 1772, ...".',
  },
  {
    id: "tp1-s-14",
    sectionId: "structure",
    prompt:
      "Four miles off the southeastern coast of Massachusetts _______, a popular summer resort.",
    options: [
      "lies the island of Martha's Vineyard",
      "the island of Martha's Vineyard lies there",
      "does lie the island of Martha's Vineyard",
      "where the island of Martha's Vineyard lies",
    ],
    correctIndex: 0,
    points: 1,
    explanation:
      'Kunci jawaban: A. Inversi setelah keterangan tempat: "... lies the island of Martha\'s Vineyard".',
  },
  {
    id: "tp1-s-15",
    sectionId: "structure",
    prompt:
      "Copperplate, a highly ornate form of handwriting, is _______ longer in common use.",
    options: ["not", "none", "never", "no"],
    correctIndex: 3,
    points: 1,
    explanation: 'Kunci jawaban: D. Ungkapan baku: "is no longer in common use".',
  },

  // ---------------------------------------- WRITTEN EXPRESSION (16-40)
  {
    id: "tp1-s-16",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nIn an essay writing in 1779, Judith Sargeant Murray promoted the cause of women's education.`,
    options: ["In an essay", "writing", "the cause of", "women's education"],
    correctIndex: 1,
    points: 1,
    explanation: 'Kunci jawaban: B. Seharusnya "written" (esai yang ditulis), bukan "writing".',
  },
  {
    id: "tp1-s-17",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nA metallic object that is in contact with a magnet becomes a magnet themselves.`,
    options: ["that", "in contact with", "becomes", "themselves"],
    correctIndex: 3,
    points: 1,
    explanation: 'Kunci jawaban: D. Subjeknya tunggal, jadi "itself", bukan "themselves".',
  },
  {
    id: "tp1-s-18",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nThe change from summer to winter occurs very abrupt in the tundra regions of North America.`,
    options: ["from", "occurs", "abrupt", "regions"],
    correctIndex: 2,
    points: 1,
    explanation: 'Kunci jawaban: C. Menerangkan kata kerja, jadi "abruptly".',
  },
  {
    id: "tp1-s-19",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nIn outer space, spacecraft can be maneuvered by means small steering rockets.`,
    options: ["In outer space", "can be", "by means", "steering"],
    correctIndex: 2,
    points: 1,
    explanation: 'Kunci jawaban: C. Ungkapan lengkapnya "by means of".',
  },
  {
    id: "tp1-s-20",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nEchoes occur when sound waves strike a smooth surface and bounces backwards.`,
    options: ["when", "smooth", "and", "bounces"],
    correctIndex: 3,
    points: 1,
    explanation: 'Kunci jawaban: D. Subjeknya "sound waves" (jamak), jadi "bounce".',
  },
  {
    id: "tp1-s-21",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nA good carpentry must possess a wide variety of skills.`,
    options: ["carpentry", "possess", "variety", "skills"],
    correctIndex: 0,
    points: 1,
    explanation:
      'Kunci jawaban: A. Yang memiliki keahlian adalah orangnya: "carpenter", bukan "carpentry".',
  },
  {
    id: "tp1-s-22",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nGrover Cleveland was the only American president which served two nonconsecutive terms.`,
    options: ["the only", "which", "served", "terms"],
    correctIndex: 1,
    points: 1,
    explanation: 'Kunci jawaban: B. Untuk orang dipakai "who", bukan "which".',
  },
  {
    id: "tp1-s-23",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nThe American soprano Mary Gardner, who had one of the greatest operatic voices of her era, retired at the height of the career.`,
    options: ["who had", "the greatest", "the height", "the career"],
    correctIndex: 3,
    points: 1,
    explanation: 'Kunci jawaban: D. Seharusnya "her career".',
  },
  {
    id: "tp1-s-24",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nOn nights when is the sky clear and the air calm, the Earth's surface rapidly radiates heat into the atmosphere.`,
    options: ["is the sky clear", "calm", "rapidly radiates", "into"],
    correctIndex: 0,
    points: 1,
    explanation:
      'Kunci jawaban: A. Anak kalimat tidak diinversi: "when the sky is clear".',
  },
  {
    id: "tp1-s-25",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nDreams are commonly made up of both visual or verbal images.`,
    options: ["commonly", "made up of", "or", "images"],
    correctIndex: 2,
    points: 1,
    explanation: 'Kunci jawaban: C. Pasangannya "both ... and", bukan "both ... or".',
  },
  {
    id: "tp1-s-26",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nThe trap-door spider makes a hole in the ground, lines it with silk, and closing it with a hinged door.`,
    options: ["makes", "with silk", "closing", "hinged door"],
    correctIndex: 2,
    points: 1,
    explanation:
      'Kunci jawaban: C. Harus sejajar dengan "makes" dan "lines", jadi "closes".',
  },
  {
    id: "tp1-s-27",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nSleepiness is one symptom of hypothermia, the extreme lost of body heat.`,
    options: ["one", "symptom", "extreme", "lost"],
    correctIndex: 3,
    points: 1,
    explanation: 'Kunci jawaban: D. Butuh kata benda: "loss", bukan "lost".',
  },
  {
    id: "tp1-s-28",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nThe flute is the only woodwind instrument that is not done of wood.`,
    options: ["The flute", "only", "done", "wood"],
    correctIndex: 2,
    points: 1,
    explanation: 'Kunci jawaban: C. Ungkapannya "made of wood", bukan "done of wood".',
  },
  {
    id: "tp1-s-29",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nF. Scott Fitzgerald's novel The Great Gatsby is about the pursuit of wealthy, status, and love in the 1920s.`,
    options: ["about", "the pursuit", "wealthy", "love"],
    correctIndex: 2,
    points: 1,
    explanation:
      'Kunci jawaban: C. Sejajar dengan "status" dan "love", jadi kata benda: "wealth".',
  },
  {
    id: "tp1-s-30",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nWhenever there are red, orange, or brown coloring in sandstone, iron ore is probably present.`,
    options: ["Whenever", "there are", "probably", "present"],
    correctIndex: 1,
    points: 1,
    explanation: 'Kunci jawaban: B. Subjeknya "coloring" (tunggal), jadi "there is".',
  },
  {
    id: "tp1-s-31",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nFeathers keep birds warm and dry also enable them to fly.`,
    options: ["warm", "also", "them", "to fly"],
    correctIndex: 1,
    points: 1,
    explanation: 'Kunci jawaban: B. Butuh penghubung: "and also enable them to fly".',
  },
  {
    id: "tp1-s-32",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nSome species of penicillin mold are used to ripe cheeses.`,
    options: ["Some", "are used", "ripe", "cheeses"],
    correctIndex: 2,
    points: 1,
    explanation: 'Kunci jawaban: C. Butuh kata kerja: "to ripen", bukan "to ripe".',
  },
  {
    id: "tp1-s-33",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nIn about 1920, experimental psychologists have devoted more research to learning than to any other topic.`,
    options: ["In", "psychologists", "to learning", "any other"],
    correctIndex: 0,
    points: 1,
    explanation:
      'Kunci jawaban: A. Present perfect menuntut "Since about 1920", bukan "In about 1920".',
  },
  {
    id: "tp1-s-34",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nNatural asphalt lakes are find in many parts of the world.`,
    options: ["lakes", "find", "many parts", "of the"],
    correctIndex: 1,
    points: 1,
    explanation: 'Kunci jawaban: B. Bentuk pasif: "are found".',
  },
  {
    id: "tp1-s-35",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nAll living creatures pass on inherited traits from one generation to other.`,
    options: ["living", "pass on", "from", "other"],
    correctIndex: 3,
    points: 1,
    explanation: 'Kunci jawaban: D. Ungkapannya "from one generation to another".',
  },
  {
    id: "tp1-s-36",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nMany of the events that led up to the American Revolution took placed in Massachusetts.`,
    options: ["events", "led up to", "took placed", "in"],
    correctIndex: 2,
    points: 1,
    explanation: 'Kunci jawaban: C. Ungkapannya "took place".',
  },
  {
    id: "tp1-s-37",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nMass production is the manufacture of machineries and other articles in standard sizes and large numbers.`,
    options: ["manufacture", "machineries", "standard", "numbers"],
    correctIndex: 1,
    points: 1,
    explanation:
      'Kunci jawaban: B. "machinery" adalah kata benda tak terhitung, tanpa -s.',
  },
  {
    id: "tp1-s-38",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nNot much people realize that apples have been cultivated for over 3,000 years.`,
    options: ["Not much", "realize", "have been cultivated", "over"],
    correctIndex: 0,
    points: 1,
    explanation: 'Kunci jawaban: A. "people" terhitung, jadi "Not many".',
  },
  {
    id: "tp1-s-39",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nThe destructive force of running water depends entirely almost on the velocity of its flow.`,
    options: ["destructive", "running", "entirely almost", "of its flow"],
    correctIndex: 2,
    points: 1,
    explanation: 'Kunci jawaban: C. Urutannya "almost entirely".',
  },
  {
    id: "tp1-s-40",
    sectionId: "structure",
    prompt: `${WE_PROMPT}\n\nThe eastern bluebird is considered the most attractive bird native of North America by many bird-watchers.`,
    options: ["is considered", "most attractive", "native of", "by many"],
    correctIndex: 2,
    points: 1,
    explanation: 'Kunci jawaban: C. Ungkapannya "native to".',
  },
];
