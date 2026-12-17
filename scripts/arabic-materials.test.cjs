const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

const api = { exports: {} };
require("node:vm").runInNewContext(
  ts.transpileModule(fs.readFileSync("lib/arabic-practice.ts", "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText,
  api,
);
const clean = api.exports.normalizeArabicDictation;

for (const level of [1, 2, 3]) {
  const units = require(`../lib/arabic-level${level}.json`);
  test(
    "Level " +
      level +
      " · Arabic dictation permits omitted vowels, punctuation and tatweel, preserving letters",
    () => {
      assert.equal(clean(" أَنَـا   سَامِي. "), "أنا سامي");
      assert.equal(clean("هٰذَا قَلَمٌ؟"), "هذا قلم");
      assert.notEqual(clean("أنا"), clean("انا"));
      assert.notEqual(clean("مَدْرَسَةٌ"), clean("مدرسه"));
      for (const u of units) {
        const key = clean(u.dictation);
        assert.match(key, /^[ء-غف-ي ]+$/u);
        assert.equal(clean(key), key);
        assert.ok(u.latinDictation && u.latinText);
      }
    },
  );
  test(
    "Level " +
      level +
      " · Arabic course has 20 complete units, 300 cards and distinct speaking criteria",
    () => {
      assert.equal(units.length, 20);
      const words = new Set();
      for (const [i, u] of units.entries()) {
        assert.equal(u.id, `ar-level${level}-` + (i + 1));
        for (const key of [
          "title",
          "goal",
          "rule",
          "note",
          "example",
          "exampleMeaning",
          "tip",
          "model",
          "task",
          "reading",
          "translation",
          "text",
          "meaning",
        ])
          assert.ok(u[key].trim());
        assert.notEqual(u.fixed, u.wrong);
        assert.equal(u.vocab.length, 15);
        for (const [a, b, c] of u.vocab) {
          assert.ok(a && b && c);
          words.add(a);
        }
        assert.equal(new Set(u.speaking.checks).size, 3);
        const k = i % 4;
        assert.equal(
          new Set(units.slice(i - k, i - k + 4).map((v) => v.vocab[4 + k][1]))
            .size,
          4,
        );
      }
      assert.equal(words.size, 300);
      const n = units.at(-1).model.split(/\s+/).length;
      const [min, max] = [
        [25, 40],
        [40, 60],
        [60, 80],
      ][level - 1];
      assert.ok(n >= min && n <= max);
    },
  );
  test(
    "Level " +
      level +
      " · Arabic practice and reviews provide distinct questions with one key and explanations",
    () => {
      const prompts = new Set();
      for (const u of units) {
        assert.equal(u.questions.length, 5);
        for (const q of [...u.questions, u.review, u.finalCheck]) {
          assert.equal(new Set(q.options).size, 3);
          assert.equal(q.options.filter((x) => x === q.key).length, 1);
          assert.ok(q.why.trim());
          prompts.add(q.prompt);
        }
      }
      assert.equal(prompts.size, 140);
    },
  );
  test(
    "Level " + level + " · Each Arabic lesson has four distinct audio files",
    () => {
      const clips = new Set();
      units.forEach((unit, i) => {
        assert.equal(
          unit.speaking.audio,
          `/materials/ar-level${level}/model/${i + 1}.mp3`,
        );
        for (const dir of ["", "reading/", "dictation/", "model/"]) {
          const file = fs.readFileSync(
            `public/materials/ar-level${level}/${dir}${i + 1}.mp3`,
          );
          assert.ok(file.length > 5000);
          clips.add(
            require("node:crypto")
              .createHash("sha256")
              .update(file)
              .digest("hex"),
          );
        }
      });
      assert.equal(clips.size, 80);
    },
  );
}
