const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const ts=require('typescript');
function load(file,deps={}){const source=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;const c={exports:{},require:n=>{if(n in deps)return deps[n];throw Error(n);}};vm.runInNewContext(source,c);return c.exports;}
const q=load('lib/dutch2.ts').dutch2Practice;
const api=load('lib/quiz.ts',{'@/lib/catalog':{getQuiz:id=>id===q.id?q:null}});
test('Dutch package 2 exam: 50 distinct items in 60 minutes',()=>{
  assert.equal(q.sections.reduce((n,s)=>n+s.durationMinutes,0),60);
  assert.equal(new Set(q.questions.map(x=>x.prompt)).size,50);
  assert.equal(new Set(q.questions.map(x=>x.id)).size,50);
  assert.deepEqual(Array.from(q.sections,s=>q.questions.filter(x=>x.sectionId===s.id).length),[20,20,10]);
  for(const x of q.questions.slice(0,40)){
    assert.equal(new Set(x.options).size,4);
    assert.ok(x.options[x.correctIndex]);
  }
});
test('each group of four shares a distinct recording and review stays private',()=>{
  const tracks=q.questions.slice(0,20).map(x=>x.explanation.split('\n')[0]);
  assert.equal(new Set(tracks).size,5);
  tracks.forEach((t,i)=>{
    assert.equal(t,tracks[i-i%4]);
    assert.match(q.questions[i].explanation,/^Naskah audio: .+\nArti: .+\n\nPembahasan:/);
  });
  assert.doesNotMatch(JSON.stringify(api.publicQuestions(q)),/acceptedAnswers|correctIndex|Naskah audio:|explanation/);
});
test('package 2 uses distinct prompts, transcripts and writing keys',()=>{
 const first=load('lib/dutch1.ts').dutch1Practice;
 const clean=s=>s.normalize('NFKC').toLowerCase().replace(/^rekaman \d+ · /,'').replace(/[\p{P}\s]/gu,'');
 const values=x=>[x.prompt,...(x.acceptedAnswers??[]),...(x.sectionId==='nl-listening'?[x.explanation.split('\n')[0]]:[])].map(clean);
 const previous=new Set(first.questions.flatMap(values));
 for(const item of q.questions) for(const value of values(item)) assert.ok(!previous.has(value),value);
});
test('Dutch spelling, separable verbs and clause order',()=>{
 const answers=Object.fromEntries(q.questions.map(x=>[x.id,x.acceptedAnswers?.[0]??x.correctIndex]));
 answers['nl2-50']=' Ik neem de bus  omdat het regent. ';
 assert.equal(api.grade(q.id,answers).score,50);
 assert.equal(api.grade(q.id,{}).score,0);
 Object.assign(answers,{'nl2-41':'staden','nl2-42':'acht en veertig','nl2-47':'onze','nl2-48':'Ik opsta om zeven uur','nl2-50':'Ik neem de bus omdat regent het'});
 assert.equal(api.grade(q.id,answers).score,45);
});
