'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const http = require('http');
const path = require('path');
const { loadConfig } = require('../server/config');
const { createApp } = require('../server/app');
const { silentLogger } = require('../server/log');

let server, base;
before(async () => {
  const config = loadConfig({});
  server = http.createServer(createApp({ config, logger: silentLogger, publicDir: path.join(__dirname, '..', 'public'), version: 'test' }));
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

test('health check answers ok', async () => {
  const res = await fetch(base + '/api/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual((await res.json()).status, 'ok');
});
test('config exposes only browser settings', async () => {
  const c = await (await fetch(base + '/api/config')).json();
  assert.deepStrictEqual(Object.keys(c).sort(), ['copilot', 'defaultLang', 'idleResetSeconds', 'idleWarnSeconds', 'timezone']);
  assert.deepStrictEqual(c.copilot, { mode: 'offline' }); // no copilot service passed in: never claims to be live
});
test('serves the experience with security headers', async () => {
  const res = await fetch(base + '/');
  assert.strictEqual(res.status, 200);
  assert.match(res.headers.get('content-security-policy'), /default-src 'self'/);
  assert.match(await res.text(), /<title>Everpure Industry Navigator<\/title>/);
});
test('blocks path traversal, dotfiles and unknown API routes', async () => {
  for (const p of ['/../package.json', '/%2e%2e/package.json', '/.env', '/api/passports', '/api/recommend']) {
    assert.strictEqual((await fetch(base + p)).status, 404, p);
  }
});
test('rejects invalid configuration', () => {
  assert.throws(() => loadConfig({ IDLE_WARN_SECONDS: '90', IDLE_RESET_SECONDS: '60' }));
  assert.throws(() => loadConfig({ KIOSK_DEFAULT_LANG: 'fr' }));
});

test('the news endpoint answers even when news is not configured', async () => {
  const res = await fetch(base + '/api/news');
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'disabled', items: [] });
});
