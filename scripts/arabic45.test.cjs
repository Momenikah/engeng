const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const ts=require('typescript');
function load(file,deps={}){const source=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;const c={exports:{},require:n=>{if(n in deps)return deps[n];throw Error(n);}};vm.runInNewContext(source,c);return c.exports;}
const quizzes = [1,2,3,4,5].map(n => load('lib/arabic'+n+'.ts')['arabic'+n+'Practice']);
const api = load('lib/quiz.ts', {'@/lib/catalog': {getQuiz: id => quizzes.find(q=>q.id===id)}});
const clean = s => s.normalize('NFKC').toLowerCase().replace(/^rekaman \d+ · /,'').replace(/[\p{M}\p{P}\sـ]/gu,'');
test('new Arabic items have distinct stems, writing keys and source passages across levels',()=>{
  const stems=new Set(), keys=new Set(), sources=new Set(), ids=new Set();
  for(const [level,q] of quizzes.entries()){
    for(const [i,x] of q.questions.entries()){
      assert.ok(!ids.has(x.id),x.id);
      ids.add(x.id);
      const stem=clean(x.answerType==='text'?x.prompt:x.prompt.split('\n').at(-1));
      if(level>=3) assert.ok(stem&&!stems.has(stem),x.prompt);
      stems.add(stem);
      for(const key of x.acceptedAnswers||[]){
        if(level>=3) assert.ok(!keys.has(clean(key)),key);
        keys.add(clean(key));
      }
      if(i>=40)continue;
      const source=clean(i<20?x.explanation.split('\n')[0]:x.prompt.split('\n')[0]);
      if(level>=3 && i%4===0) assert.ok(!sources.has(source),x.id);
      sources.add(source);
    }
  }
});
for(const q of quizzes.slice(3))test(q.id+' grades 20/20/10 and keeps keys private',()=>{
  const answers={};
  assert.equal(q.questions.length,50);
  for(const [i,x] of q.questions.entries()){
    assert.equal(x.sectionId,['ar-listening','ar-reading','ar-writing'][Math.floor(i/20)]);
    assert.ok(x.explanation.length>25);
    if(i<40){
      assert.equal(new Set(x.options.map(clean)).size,3);
      assert.ok(x.options[x.correctIndex]);
      const src=y=>i<20?y.explanation.split('\n')[0]:y.prompt.split('\n')[0];
      assert.equal(src(x),src(q.questions[i-i%4]));
      answers[x.id]=x.correctIndex;
    }else{
      assert.equal(x.answerType,'text');
      answers[x.id]=api.normalizeWrittenAnswer(x.acceptedAnswers[0],'ar');
    }
  }
  assert.equal(api.grade(q.id,answers).score,50);
  assert.equal(api.grade(q.id,{}).score,0);
  assert.doesNotMatch(JSON.stringify(api.publicQuestions(q)),/Naskah audio:|acceptedAnswers|correctIndex|explanation/);
});
