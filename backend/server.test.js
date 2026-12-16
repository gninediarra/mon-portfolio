/* Runs against a fake Groq server: no key and no quota needed. */
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const http = require('node:http');

let groq, server, url, lastBody, fail = false;
const listen = s => new Promise(r => s.listen(0, '127.0.0.1', () => r(`http://127.0.0.1:${s.address().port}`)));

before(async () => {
  groq = http.createServer((req, res) => {
    let raw = '';
    req.on('data', c => { raw += c; });
    req.on('end', () => {
      lastBody = JSON.parse(raw);
      res.writeHead(fail ? 400 : 200, { 'content-type': 'application/json' });
      res.end(JSON.stringify(fail ? { error: { message: 'secret detail' } } : { choices: [{ message: { content: 'Hello' } }] }));
    });
  });
  process.env.GROQ_BASE_URL = await listen(groq);
  process.env.GROQ_API_KEY = 'test';
  process.env.RATE_LIMIT_PER_MINUTE = '5';
  server = http.createServer(require('./server'));
  url = await listen(server);
});
after(() => { groq.close(); server.close(); });

const post = (body, ip, origin = 'https://gninediarra.vercel.app') => fetch(`${url}/api/chat`, {
  method: 'POST',
  headers: { 'content-type': 'application/json', 'cf-connecting-ip': ip, origin },
  body: typeof body === 'string' ? body : JSON.stringify(body),
});
const ask = message => ({ message, sessionId: 'session-12345', userLang: 'fr' });

test('answers with the matching project in context and keeps history', async () => {
  const res = await post(ask('Parle-moi de SYSGEDOC'), '10.0.0.1');
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.response, 'Hello');
  assert.match(data.sources[0], /SYSGEDOC/);
  assert.match(lastBody.messages[0].content, /drought/);
  await post(ask('Et la sécurité ?'), '10.0.0.1');
  assert.equal(lastBody.messages.length, 4);
});

test('only allowed sites may read the answers', async () => {
  const ok = await fetch(`${url}/api/health`, { headers: { origin: 'https://gninediarra.vercel.app' } });
  const bad = await fetch(`${url}/api/health`, { headers: { origin: 'https://evil.test' } });
  assert.equal(ok.headers.get('access-control-allow-origin'), 'https://gninediarra.vercel.app');
  assert.equal(bad.headers.get('access-control-allow-origin'), null);
});

test('rejects invalid input without leaking details', async () => {
  for (const body of [ask('x'.repeat(501)), { message: ['a'], sessionId: 'session-12345' }, { message: 'hi', sessionId: '../x' }, '{bad']) {
    const res = await post(body, '10.0.0.2');
    assert.equal(res.status, 400);
    assert.deepEqual(await res.json(), { error: 'invalid_request' });
  }
});

test('hides provider errors', async () => {
  fail = true;
  const res = await post(ask('Bonjour'), '10.0.0.3');
  fail = false;
  assert.equal(res.status, 502);
  assert.deepEqual(await res.json(), { error: 'assistant_unavailable' });
});

test('limits each visitor separately', async () => {
  const codes = [];
  for (let i = 0; i < 6; i++) codes.push((await post(ask('Bonjour'), '10.0.0.4')).status);
  assert.deepEqual(codes, [200, 200, 200, 200, 200, 429]);
  assert.equal((await post(ask('Bonjour'), '10.0.0.5')).status, 200);
});

test('knowledge base holds no private details', () => {
  const text = JSON.stringify(require('../portfolio.json'));
  assert.doesNotMatch(text, /jealous|born|millions|2005|\+216|not yet Transformers/i);
});
