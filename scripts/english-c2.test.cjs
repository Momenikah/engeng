const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const units = require("../lib/english-c2.json");

test("English C2 has twenty ordered lessons, each with its own recording", () => {
  assert.equal(units.length, 20);
  const recordings = new Set();
  units.forEach((lesson, i) => {
    assert.equal(lesson.id, "en-c2-" + (i + 1));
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
      assert.equal(pair.filter(Boolean).length, 2);
    const audio = fs.readFileSync("public/materials/en-c2/" + (i + 1) + ".mp3");
    assert.ok(audio.length > 10000);
    recordings.add(
      require("node:crypto").createHash("sha256").update(audio).digest("hex"),
    );
  });
  assert.equal(recordings.size, 20);
});

test("C2 checks have distinct prompts, unambiguous keys and feedback", () => {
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
        `public/materials/en-c2/${type}/${i + 1}.mp3`,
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

test("C2 keeps separate progress IDs and original texts across levels", () => {
  const both = [
    ...require("../lib/english-a1.json"),
    ...require("../lib/english-a2.json"),
    ...require("../lib/english-b1.json"),
    ...require("../lib/english-b2.json"),
    ...require("../lib/english-c1.json"),
    ...units,
  ];
  for (const field of ["id", "text", "reading", "dictation", "title"]) {
    assert.equal(new Set(both.map((unit) => unit[field])).size, 120, field);
  }
});

test("C2 writing models meet the stated word ranges", () => {
  for (const unit of units) {
    const range = unit.task.match(/(\d+)–(\d+) kata/);
    if (!range) continue;
    const length = unit.model.trim().split(/\s+/).length;
    assert.ok(length >= Number(range[1]) && length <= Number(range[2]), unit.title);
  }
});
