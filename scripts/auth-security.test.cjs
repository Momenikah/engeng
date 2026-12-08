const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
function load(file, dependencies, env = {}) {
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  const context = { exports: {}, URL, Response, process: { env }, require: name => {
    if (name === 'server-only') return {};
    if (name === 'node:crypto') return require(name);
    if (name in dependencies) return dependencies[name];
    throw Error(name);
  }};
  vm.runInNewContext(source, context);
  return context.exports;
}
test('redirect accepts internal paths and rejects external / malformed destinations', () => {
  const { safeLoginDestination: safe } = load('lib/login-security.ts', { 'next/headers': {}, '@/lib/db': {} });
  for (const value of ['https://evil.test', '//evil.test', '/\\evil.test', '/\nevil.test', '/login?next=/', null]) assert.equal(safe(value), '/');
  assert.equal(safe('/quiz?lang=en#practice'), '/quiz?lang=en#practice');
});
test('account and trusted IP counters enforce separate limits and hash identifiers', async () => {
  const calls = [];
  const auth = load('lib/login-security.ts', {
    'next/headers': { headers: async () => ({ get: () => '127.0.0.1' }) },
    '@/lib/db': { queryOne: async (sql, params) => { calls.push(params); return { attempts: calls.length === 1 ? 5 : 31 }; } },
  }, { TRUST_PROXY_IP: 'true' });
  assert.equal(await auth.allowLoginAttempt('test@example.test'), false);
  assert.equal(calls.length, 2);
  for (const [key] of calls) assert.match(key, /^[a-f0-9]{64}$/);
});
test('untrusted IP headers are ignored and sixth account attempt is blocked', async () => {
  const auth = load('lib/login-security.ts', {
    'next/headers': { headers: () => { throw Error('must not read untrusted headers'); } },
    '@/lib/db': { queryOne: async () => ({ attempts: 6 }) },
  });
  assert.equal(await auth.allowLoginAttempt('test@example.test'), false);
});
test('login handles outages without redirecting or exposing database errors', async () => {
  const actions = load('app/login/actions.ts', {
    'next/cache': { revalidatePath() { throw Error('must not revalidate'); } },
    'next/navigation': { redirect() { throw Error('must not redirect'); } },
    '@/lib/db': {}, '@/lib/password': {}, '@/lib/session': {},
    '@/lib/login-security': { allowLoginAttempt: async () => { throw Error('private database credentials'); } },
  });
  const data = new FormData(); data.set('email', 'test@example.test'); data.set('password', 'example');
  const result = await actions.signIn({}, data);
  assert.match(result.error, /Layanan sedang bermasalah/);
  assert.ok(!result.error.includes('private'));
});
test('session expiry and cookies match remember-me choice', async () => {
  const writes = [], queries = [];
  const session = load('lib/session.ts', {
    'next/headers': { cookies: async () => ({ set: (...args) => writes.push(args) }) },
    '@/lib/db': { query: async (...args) => queries.push(args) },
  }, { NODE_ENV: 'production' });
  for (const remember of [false, true]) {
    const start = Date.now();
    await session.createSession('test-user', remember);
    const [, token, options] = writes.at(-1);
    const [, values] = queries.at(-1);
    assert.ok(Math.abs(values[2].getTime() - start - (remember ? 30 : 1) * 86400000) < 1000);
    assert.equal(Object.hasOwn(options, 'expires'), remember);
    assert.equal(options.httpOnly, true); assert.equal(options.secure, true);
    assert.notEqual(token, values[0]);
  }
});
for (const valid of [false, true]) test(`password change ${valid ? 'commits password and session revocation' : 'rejects incorrect current password'}`, async () => {
  const queries = []; let released = false; let deleted = false;
  const client = {
    query: async (sql) => { queries.push(sql); return { rows: [{ password_hash: 'stored' }] }; },
    release: () => { released = true; },
  };
  const actions = load('app/(app)/account/actions.ts', {
    '@/lib/db': { pool: { connect: async () => client } },
    '@/lib/auth': { requireUser: async () => ({ id: 'test-user', email: 'test@example.test' }) },
    '@/lib/password': { verifyPassword: async () => valid, hashPassword: async () => 'new-hash' },
    '@/lib/login-security': { allowLoginAttempt: async () => true },
    '@/lib/session': { SESSION_COOKIE: 'test-session' },
    'next/headers': { cookies: async () => ({ delete: () => { deleted = true; } }) },
    'next/navigation': { redirect: url => { throw Error(`redirect:${url}`); } },
  });
  const data = new FormData(); data.set('current', 'old-password'); data.set('password', 'new-password-123'); data.set('confirmation', 'new-password-123');
  if (valid) {
    await assert.rejects(actions.changePassword({}, data), /redirect:\/login\?passwordChanged=1/);
    assert.ok(queries.some(sql => sql.startsWith('update users')));
    assert.ok(queries.some(sql => sql.startsWith('delete from sessions')));
    assert.equal(queries.at(-1), 'COMMIT'); assert.equal(deleted, true);
  } else {
    assert.match((await actions.changePassword({}, data)).error, /Password lama/);
    assert.equal(queries.at(-1), 'ROLLBACK');
    assert.ok(!queries.some(sql => sql.startsWith('update'))); assert.equal(deleted, false);
  }
  assert.equal(released, true);
});
test('TTS rejects oversized text, unlisted voices, and invalid speeds', () => {
  const { parseSpeechInput: parse } = load('lib/tts.ts', {});
  const valid = { text: 'Hello world', voice: 'af_heart', speed: 1 };
  assert.equal(parse(valid).model, 'kokoro');
  for (const value of [null, {}, { ...valid, text: '' }, { ...valid, text: 'a'.repeat(1001) }, { ...valid, voice: 'unknown' }, { ...valid, speed: NaN }, { ...valid, speed: 2 }]) assert.equal(parse(value), null);
});
test('TTS endpoint requires a valid session before contacting a provider', async () => {
  const api = load('app/api/tts/route.ts', {
    '@/lib/auth': { getCurrentUser: async () => null }, '@/lib/db': {}, '@/lib/tts': {},
  });
  const response = await api.POST(new Request("http://localhost/api/tts", { method: "POST" }));
  assert.equal(response.status, 401);
});
