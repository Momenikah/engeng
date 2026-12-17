const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const ts=require('typescript');
function load(file,deps={}){const source=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;const c={exports:{},require:n=>{if(n in deps)return deps[n];throw Error(n);}};vm.runInNewContext(source,c);return c.exports;}
const q=load('lib/arabic3.ts').arabic3Practice;const api=load('lib/quiz.ts',{'@/lib/catalog':{getQuiz:id=>id===q.id?q:null}});const answers=()=>Object.fromEntries(q.questions.map(x=>[x.id,x.answerType==='text'?x.acceptedAnswers[0]:x.correctIndex]));
test('Arabic Level 3 has 50 unique questions with 20/20/10 sections and 70 minutes',()=>{assert.equal(q.questions.length,50);assert.equal(new Set(q.questions.map(x=>x.id)).size,50);assert.deepEqual(Array.from(q.sections,s=>s.questionCount),[20,20,10]);assert.equal(q.sections.reduce((sum,s)=>sum+s.durationMinutes,0),70);for(const s of q.sections)assert.equal(q.questions.filter(x=>x.sectionId===s.id).length,s.questionCount);for(const x of q.questions){assert.ok(x.explanation.length>20);if(x.answerType==='text'){assert.ok(x.acceptedAnswers.length);assert.equal(x.options.length,0);}else assert.ok(x.options[x.correctIndex]);}});
test('complete answer key scores 50 and empty answers score zero',()=>{assert.equal(api.grade(q.id,answers()).score,50);assert.equal(api.grade(q.id,{}).score,0);});
test('dual and plural endings affect grading',()=>{
 const a=answers();
 a['ar3-w2']='الطَّالِبَانِ لَنْ يُسَافِرَا غَدًا.';
 assert.equal(api.grade(q.id,a).score,50);
 a['ar3-w2']='الطالبان لن يسافران غدا';
 a['ar3-w3']='كان الطلاب مستعدون';
 assert.equal(api.grade(q.id,a).score,48);
});
test('public questions never reveal keys or listening transcripts',()=>{const publicQ=api.publicQuestions(q);assert.equal(publicQ.filter(x=>x.answerType==='text').length,10);for(const x of publicQ){assert.equal(x.acceptedAnswers,undefined);assert.equal(x.correctIndex,undefined);assert.equal(x.explanation,undefined);}assert.ok(!JSON.stringify(publicQ).includes('Naskah audio:'));});
test('five different recordings each support four questions',()=>{
 const tracks=q.questions.slice(0,20).map(x=>x.explanation.split('\n')[0]);
 assert.equal(new Set(tracks).size,5);
 for(let i=0;i<20;i++)assert.equal(tracks[i],tracks[i-i%4]);
});

test("Level 3 B has independent audio, questions and grading", () => {
  const b = load("lib/arabic3b.ts").arabic3PracticeB;
  const grader = load("lib/quiz.ts", {
    "@/lib/catalog": { getQuiz: id => id === b.id ? b : null },
  });
  const ids = new Set(q.questions.map(x => x.id));
  const prompts = new Set(q.questions.map(x => x.prompt));
  const key = {};
  assert.equal(b.id, "arabic-3-practice-b");
  assert.equal(b.questions.length, 50);
  for (const s of b.sections) {
    assert.equal(b.questions.filter(x => x.sectionId === s.id).length, s.questionCount);
  }
  for (const x of b.questions) {
    assert.ok(!ids.has(x.id) && !prompts.has(x.prompt));
    ids.add(x.id);
    prompts.add(x.prompt);
    assert.ok(x.explanation.length > 20);
    if (x.answerType === "text") {
      key[x.id] = x.acceptedAnswers[0];
    } else {
      assert.equal(new Set(x.options).size, 3);
      assert.ok(x.options[x.correctIndex]);
      key[x.id] = x.correctIndex;
    }
  }
  assert.equal(grader.grade(b.id, key).score, 50);
  assert.equal(grader.grade(b.id, {}).score, 0);
  key["ar3b-w2"] = "إِنْ تَجْتَهِدُوا تَنْجَحُوا.";
  assert.equal(grader.grade(b.id, key).score, 50);
  key["ar3b-w2"] = "إن تجتهدون تنجحون";
  assert.equal(grader.grade(b.id, key).score, 49);
  for (const x of grader.publicQuestions(b)) {
    assert.equal(x.acceptedAnswers, undefined);
    assert.equal(x.correctIndex, undefined);
    assert.equal(x.explanation, undefined);
  }
  assert.ok(fs.statSync("public" + b.sections[0].audio).size > 100000);
  const tracks = new Set();
  for (let i = 0; i < 5; i++) {
    const group = b.questions.slice(i * 4, i * 4 + 4);
    const scripts = group.map(x => x.explanation.split("\n")[0]);
    assert.equal(new Set(scripts).size, 1);
    tracks.add(scripts[0]);
    assert.ok(fs.statSync("public/materials/arabic3b/clips/0" + (i+1) + ".mp3").size > 5000);
  }
  assert.equal(tracks.size, 5);
});
