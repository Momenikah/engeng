const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
function load(file, deps = {}, env = {}, extra = {}) {
 const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
 const context = { exports: {}, URL, Request, Response, Buffer, AbortSignal, Uint8Array, process: {env}, ...extra, require: name => {
   if (name === 'server-only') return {};
   if (name in deps) return deps[name];
   if (name.startsWith('node:')) return require(name);
   throw Error(name);
 }};
 vm.runInNewContext(source, context); return context.exports;
}
const input = load('lib/speech-input.ts');
const valid = {title:'Lesson',text:'Hello!',language:'en',voice:'default',speed:1,shared:false,context:''};
test('seven languages accepted; invalid and oversized input rejected', () => {
 for (const language of ['en','zh','ja','ar','ko','de','nl','tr']) assert.equal(input.parseSavedSpeech({...valid,language}).language,language);
 for (const changes of [{language:'xx'},{text:'x'.repeat(1001)},{text:' '},{speed:NaN},{speed:4},{shared:'true'},{voice:''}]) assert.equal(input.parseSavedSpeech({...valid,...changes}),null);
});
test('adapter forwards language and server auth; hides upstream errors', async () => {
 let sent;
 const adapter = load('lib/voicestudio.ts',{}, {VOICESTUDIO_BASE_URL:'http://localhost:3900/v1',VOICESTUDIO_API_KEY:'private-key'}, { fetch:async(url,options) => { sent={url,options}; return new Response('audio',{headers:{'content-type':'audio/mpeg'}}); }});
 await adapter.voiceStudio('/audio/speech',{method:'POST',body:JSON.stringify({language:'ar'})});
 assert.equal(sent.url,'http://localhost:3900/v1/audio/speech'); assert.equal(sent.options.headers.Authorization,'Bearer private-key'); assert.equal(JSON.parse(sent.options.body).language,'ar');
 const offline=load('lib/voicestudio.ts',{}, {VOICESTUDIO_BASE_URL:'http://localhost:3900/v1'}, {fetch:async()=>{throw Error('secret connection details');}});
 await assert.rejects(offline.voiceStudio('/audio/voices'), e => !e.message.includes('secret') && e.status===503);
 await assert.rejects(adapter.readLimitedBody(new Request('http://local',{method:'POST',body:'12345'}),4), e=>e.status===413);
});
function fixture({user={id:'owner',role:'admin',status:'active'}, allowed=true}={}) {
 let row, stored, payload, unlocked=false, released=false;
 const adapter=load('lib/voicestudio.ts');
 const db={
   query:async()=>[],
   queryOne:async(sql,args)=>{
     if(sql.includes('login_limits'))return {attempts:1};
     if(sql.includes('count(*)'))return {count:'0'};
     if(sql.startsWith('insert into learning_audio')) { row={id:args[0],owner_id:args[1],shared:args[8]}; return row; }
     return allowed ? row : null;
   },
   pool:{connect:async()=>({query:async sql=>{if(sql.includes('unlock'))unlocked=true; return {rows:[{locked:true}]};},release:()=>{released=true;}})},
 };
 const deps={
  '@/lib/auth':{getCurrentUser:async()=>user}, '@/lib/db':db, '@/lib/speech-input':input,
  '@/lib/audio-storage':load('lib/audio-storage.ts'),
  '@/lib/voicestudio':{...adapter,voiceOptions:async()=>[{id:'default'}],voiceStudio:async(path,options)=>{payload=JSON.parse(options.body);return new Response('ID3mockaudio',{headers:{'content-type':'audio/mpeg'}});}},
  'node:fs/promises':{mkdir:async()=>{},writeFile:async(path,bytes)=>{stored=Buffer.from(bytes);},unlink:async()=>{},readFile:async()=>stored},
 };
 return {route:load('app/api/speech/route.ts',deps),file:load('app/api/speech/[id]/route.ts',deps),get:()=>({row,stored,payload,unlocked,released})};
}
function request(body,origin='http://local') {return new Request('http://local/api/speech',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(body)});}
test('generation saves MP3 and metadata; serves ranges; releases generation lock', async()=>{
 const f=fixture(); const r=await f.route.POST(request(valid)); assert.equal(r.status,201);
 const {row,stored,payload,unlocked,released}=f.get(); assert.equal(stored.toString(),'ID3mockaudio'); assert.equal(payload.language,'en'); assert.equal(payload.model,'omnivoice-gguf'); assert.ok(unlocked && released);
 const audio=await f.file.GET(new Request('http://local/audio',{headers:{range:'bytes=0-2'}}),{params:Promise.resolve({id:row.id})});
 assert.equal(audio.status,206); assert.equal(await audio.text(),'ID3');
});
test('authorization rejects anonymous users, cross-origin requests, and non-admin generation',async()=>{
 assert.equal((await fixture({user:null}).route.POST(request(valid))).status,401);
 assert.equal((await fixture().route.POST(request(valid,'http://evil'))).status,403);
 assert.equal((await fixture({user:{id:'student',role:'student',status:'active'}}).route.POST(request(valid))).status,403);
 assert.equal((await fixture().route.POST(request({...valid,shared:true}))).status,201);
});
test('private audio is not exposed to another user; path traversal rejected',async()=>{
 const f=fixture({allowed:false});
 assert.equal((await f.file.GET(new Request('http://local'),{params:Promise.resolve({id:'12345678-1234-1234-1234-123456789012'})})).status,404);
 assert.equal((await f.file.GET(new Request('http://local'),{params:Promise.resolve({id:'../../etc/passwd'})})).status,404);
});
