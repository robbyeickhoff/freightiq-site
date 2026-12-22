const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');

function endpoint(enabled, fetch) {
  const exports = {};
  const source = fs.readFileSync('app/learn/count/route.ts', 'utf8');
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(js, {
    exports, Response, URL, AbortSignal, fetch,
    process: { env: { LEARN_COUNTS_ENABLED: String(enabled) } },
    require: () => ({ getSupabaseConfig: () => ({ url: 'https://db.invalid', key: 'public' }) }),
  });
  return exports.POST;
}

function post(value, origin = 'https://site.invalid') {
  const body = JSON.stringify(value);
  return new Request('https://site.invalid/learn/count', {
    method: 'POST', body, headers: {
      host: 'site.invalid', origin, 'sec-fetch-site': 'same-origin',
      'content-length': String(Buffer.byteLength(body)), 'content-type': 'application/json',
      cookie: 'test=private', 'x-forwarded-for': '192.0.2.1', authorization: 'Bearer private',
    },
  });
}

test('only approved fields reach storage, with no visitor headers', async () => {
  const sent = [];
  const count = endpoint(true, async (url, options) => {
    sent.push([String(url), Object.keys(options.headers).sort(), JSON.parse(options.body)]);
    return new Response(null, { status: 204 });
  });
  assert.equal((await count(post(['create-stop','mobile',2]))).status, 204);
  assert.deepEqual(sent, [['https://db.invalid/rest/v1/rpc/count_lesson_v1',
    ['Content-Type', 'apikey'], { p_lesson: 'create-stop', p_player: 'mobile', p_point: 2 }]]);
});

test('disabled, off-site and malformed events never reach storage', async () => {
  let calls = 0;
  const send = () => { calls++; };
  const count = endpoint(true, send);
  const valid = ['create-stop','desktop',0];
  assert.equal((await endpoint(false, send)(post(valid))).status, 204);
  assert.equal((await count(post(valid, 'https://other.invalid'))).status, 403);
  for (const invalid of [[...valid,'private'], ['create-stop','desktop',2],
    ['create-stop','mobile',15], ['create-stop','mobile',1], ['email','mobile',2],
    ['create-stop','mobile','2'], ['create-stop','other',0], null, 'a'.repeat(130)]) {
    assert.equal((await count(post(invalid))).status, 400);
  }
  assert.equal(calls, 0);
});

test('storage failures return no details to the browser', async () => {
  const count = endpoint(true, () => { throw Error('private'); });
  const response = await count(post(['setting-up-freightiq','mobile',-1]));
  assert.equal(response.status, 503);
  assert.equal(await response.text(), '');
});
