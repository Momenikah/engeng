const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const ts=require('typescript');
function load(file,deps={}){const source=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;const c={exports:{},require:n=>{if(n in deps)return deps[n];throw Error(n);}};vm.runInNewContext(source,c);return c.exports;}
const q=load('lib/arabic2.ts').arabic2Practice;const api=load('lib/quiz.ts',{'@/lib/catalog':{getQuiz:id=>id===q.id?q:null}});const answers=()=>Object.fromEntries(q.questions.map(x=>[x.id,x.answerType==='text'?x.acceptedAnswers[0]:x.correctIndex]));
test('Arabic Level 2 has 50 unique questions with 20/20/10 sections and 65 minutes',()=>{assert.equal(q.questions.length,50);assert.equal(new Set(q.questions.map(x=>x.id)).size,50);assert.deepEqual(Array.from(q.sections,s=>s.questionCount),[20,20,10]);assert.equal(q.sections.reduce((sum,s)=>sum+s.durationMinutes,0),65);for(const s of q.sections)assert.equal(q.questions.filter(x=>x.sectionId===s.id).length,s.questionCount);for(const x of q.questions){assert.ok(x.explanation.length>20);if(x.answerType==='text'){assert.ok(x.acceptedAnswers.length);assert.equal(x.options.length,0);}else assert.ok(x.options[x.correctIndex]);}});
test('complete answer key scores 50 and empty answers score zero',()=>{assert.equal(api.grade(q.id,answers()).score,50);assert.equal(api.grade(q.id,{}).score,0);});
test('accepts vocalized dual and both word orders but rejects singular and wrong gender',()=>{
 const a=answers();
 a['ar2-w4']='قَلَمَانِ';
 a['ar2-w7']='أذهب بالحافلة إلى المدرسة.';
 assert.equal(api.grade(q.id,a).score,50);
 a['ar2-w4']='قلم';
 a['ar2-w5']='كبير';
 assert.equal(api.grade(q.id,a).score,48);
});
test('public questions never reveal keys or listening transcripts',()=>{const publicQ=api.publicQuestions(q);assert.equal(publicQ.filter(x=>x.answerType==='text').length,10);for(const x of publicQ){assert.equal(x.acceptedAnswers,undefined);assert.equal(x.correctIndex,undefined);assert.equal(x.explanation,undefined);}assert.ok(!JSON.stringify(publicQ).includes('Naskah audio:'));});
test('five different recordings each support four questions',()=>{
 const tracks=q.questions.slice(0,20).map(x=>x.explanation.split('\n')[0]);
 assert.equal(new Set(tracks).size,5);
 for(let i=0;i<20;i++)assert.equal(tracks[i],tracks[i-i%4]);
});
