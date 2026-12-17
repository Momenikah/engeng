const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const units = require("../lib/mandarin-hsk3.json");

test("Mandarin HSK 3 has twenty ordered lessons, each with its own recording", () => {
  assert.equal(units.length, 20);
  const recordings = new Set();
  units.forEach((lesson, i) => {
    assert.equal(lesson.id, "zh-hsk3-" + (i + 1));
    for (const field of [
      "title",
      "goal",
      "rule",
      "note",
      "text",
      "meaning",
      "task",
      "model",
      "reading",
      "translation",
      "dictation",
      "wrong",
      "fixed",
      "tip",
      "example",
      "exampleMeaning",
    ]) {
      assert.ok(lesson[field].trim());
    }
    assert.equal(lesson.vocab.length, 15);
    assert.equal(
      new Set(lesson.vocab.map(([word]) => word.trim().toLowerCase())).size,
      15,
    );
    for (const pair of lesson.vocab)
      assert.equal(pair.filter(Boolean).length, 3);
    const audio = fs.readFileSync(
      "public/materials/zh-hsk3/" + (i + 1) + ".mp3",
    );
    assert.ok(audio.length > 10000);
    recordings.add(
      require("node:crypto").createHash("sha256").update(audio).digest("hex"),
    );
  });
  assert.equal(recordings.size, 20);
});

test("HSK 3 course checks have distinct prompts, unambiguous keys and feedback", () => {
  const prompts = new Set();
  for (const lesson of units) {
    assert.equal(lesson.questions.length, 5);
    for (const q of [...lesson.questions, lesson.review, lesson.finalCheck]) {
      assert.equal(new Set(q.options).size, 3);
      assert.equal(q.options.filter((x) => x === q.key).length, 1);
      assert.ok(q.why.trim());
      prompts.add(q.prompt);
    }
  }
  assert.equal(prompts.size, 140);
});

test("Reading and dictation audio are distinct and chapter cards have unique meanings", () => {
  const files = new Set();
  for (const [i, unit] of units.entries()) {
    for (const type of ["reading", "dictation"]) {
      const bytes = fs.readFileSync(
        `public/materials/zh-hsk3/${type}/${i + 1}.mp3`,
      );
      assert.ok(bytes.length > 5000);
      files.add(
        require("node:crypto").createHash("sha256").update(bytes).digest("hex"),
      );
    }
    const offset = i % 4;
    const group = units.slice(i - offset, i - offset + 4);
    assert.equal(new Set(group.map((u) => u.vocab[4 + offset][1])).size, 4);
    assert.notEqual(unit.fixed, unit.wrong);
  }
  assert.equal(files.size, 40);
});

const vm = require("node:vm");
const ts = require("typescript");
const api = { exports: {} };
vm.runInNewContext(
  ts.transpileModule(fs.readFileSync("lib/mandarin-practice.ts", "utf8"), {
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.CommonJS,
    },
  }).outputText,
  api,
);
const { checkMandarin } = api.exports;
test("Hanzi, tone-marked and plain Pinyin dictation", () => {
  for (const u of units) {
    const py = u.pinyin.dictation;
    for (const field of [
      "text",
      "reading",
      "dictation",
      "model",
      "example",
      "fixed",
    ]) {
      assert.ok(u.pinyin[field].trim());
      assert.doesNotMatch(u.pinyin[field], /\p{Script=Han}/u);
    }
    for (const answer of [
      u.dictation,
      py,
      py.normalize("NFD").replace(/\p{M}/gu, "").replace(/\s/g, ""),
    ])
      assert.ok(checkMandarin(answer, u.dictation, py));
    for (const answer of ["", "。", "wrong", u.dictation + "字"])
      assert.equal(checkMandarin(answer, u.dictation, py), false);
  }
  assert.ok(!checkMandarin("mài", "买", "mǎi"));
  assert.ok(checkMandarin("他在看电视", "她在看电视。", "tā zài kàn diànshì"));
  assert.ok(!checkMandarin("你叫我", "我叫你", "wǒ jiào nǐ"));
});
test("The final Mandarin model has 80 to 120 Hanzi", () => {
  const n = units.at(-1).model.match(/\p{Script=Han}/gu).length;
  assert.ok(n >= 80 && n <= 120, n);
});

test("HSK 3 uses new lessons and 300 distinct vocabulary cards", () => {
  const previous = [...require("../lib/mandarin-hsk1.json"), ...require("../lib/mandarin-hsk2.json")];
  for (const field of ["id", "title", "text", "reading", "dictation"]) {
    const old = new Set(previous.map((unit) => unit[field]));
    for (const unit of units) assert.ok(!old.has(unit[field]), unit[field]);
  }
  const words = units.flatMap((unit) => unit.vocab.map(([word]) => word));
  assert.equal(new Set(words).size, 300);
});
