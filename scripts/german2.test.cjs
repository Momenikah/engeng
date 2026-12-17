const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const ts=require('typescript');
function load(file,deps={}){const source=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;const c={exports:{},require:n=>{if(n in deps)return deps[n];throw Error(n);}};vm.runInNewContext(source,c);return c.exports;}
const q=load('lib/german2.ts').german2Practice;
const api=load('lib/quiz.ts',{'@/lib/catalog':{getQuiz:id=>id===q.id?q:null}});
test('German package 2 exam: 50 distinct items in 60 minutes',()=>{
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
test('new German prompts, transcripts and written answers differ from package 1',()=>{
 const first=load('lib/german1.ts').german1Practice;
 const clean=s=>s.normalize('NFKC').toLowerCase().replace(/^rekaman \d+ · /,'').replace(/[\p{P}\s]/gu,'');
 const values=x=>[x.prompt,...(x.acceptedAnswers??[]),...(x.sectionId==='de-listening'?[x.explanation.split('\n')[0]]:[])].map(clean);
 const previous=new Set(first.questions.flatMap(values));
 for(const item of q.questions) for(const value of values(item)) assert.ok(!previous.has(value),value);
});
test('German spelling variants, case and word order',()=>{
 const answers=Object.fromEntries(q.questions.map(x=>[x.id,x.acceptedAnswers?.[0]??x.correctIndex]));
 assert.equal(api.grade(q.id,answers).score,50);
 assert.equal(api.grade(q.id,{}).score,0);
 Object.assign(answers,{'de2-41':'Staedte','de2-42':'fuenfunddreissig','de2-43':'grösser','de2-50':' Wann kommen Sie zurueck? '});
 assert.equal(api.grade(q.id,answers).score,50);
 Object.assign(answers,{'de2-41':'städte','de2-42':'fünf und dreißig','de2-43':'grosser','de2-48':'Gestern ich habe Gemüse gekauft','de2-50':'Wann kommen sie zurück'});
 assert.equal(api.grade(q.id,answers).score,45);
});
