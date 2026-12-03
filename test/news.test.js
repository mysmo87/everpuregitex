'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { createNews, parseFeed, discoverFeeds, classify, competitorRule, selectItems } = require('../server/news');
const SOURCES = require('../server/news-sources');
const { loadConfig } = require('../server/config');
const { silentLogger } = require('../server/log');

const NOW = Date.parse('2026-12-03T10:00:00Z');
const ago = h => new Date(NOW - h * 3600000).toUTCString();
const rss = items => `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>T</title>${items.map(i => `<item><title><![CDATA[${i.title}]]></title><link>${i.link}</link>${i.date ? `<pubDate>${i.date}</pubDate>` : ''}<description>${i.desc || ''}</description></item>`).join('')}</channel></rss>`;
const blog = { id: 'blog', name: 'Everpure Blog', tier: 'official', brand: 'everpure', scope: 'tech', lang: 'en', site: 'https://blog.example', hosts: ['blog.example'], feeds: ['https://blog.example/feed'], discover: false, enabled: true };
const tech = { id: 'tech', name: 'Tech Daily', tier: 'global', scope: 'tech', lang: 'en', site: 'https://tech.example', hosts: ['tech.example'], feeds: ['https://tech.example/feed'], discover: false, enabled: true };
const off = { id: 'off', name: 'Newsroom', tier: 'official', brand: 'everpure', scope: 'tech', lang: 'en', site: 'https://news.example', hosts: ['news.example'], feeds: [], discover: false, enabled: false, status: 'needs_config', note: 'No feed.' };
const general = { tier: 'regional', scope: 'general' };

function fakeFetch(routes) {
  const calls = [];
  const fn = async url => {
    calls.push(url);
    const r = typeof routes === 'function' ? routes(url) : routes[url];
    if (!r) return new Response('not found', { status: 404 });
    if (r instanceof Error) throw r;
    return new Response(r.body, { status: r.status || 200, headers: { 'content-type': r.type || 'application/rss+xml; charset=utf-8' } });
  };
  fn.calls = calls;
  return fn;
}
const cfg = (extra = {}) => { const c = loadConfig({ NEWS_VERIFY_LINKS: 'false', ...extra }); c.news.cacheFile = path.join(os.tmpdir(), `ep-news-test-${process.pid}-${Math.random().toString(36).slice(2)}.json`); return c; };

test('parses RSS 2.0 and Atom, unwrapping CDATA and entities', () => {
  const items = parseFeed(rss([{ title: 'AI &amp; storage: what&#8217;s next', link: 'https://tech.example/a', date: ago(2) }]));
  assert.equal(items[0].title, 'AI & storage: what’s next');
  const atom = parseFeed('<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Kubernetes</title><link rel="alternate" href="https://tech.example/b"/><updated>2026-12-01T08:00:00Z</updated></entry></feed>');
  assert.deepEqual([atom[0].title, atom[0].link], ['Kubernetes', 'https://tech.example/b']);
  assert.equal(parseFeed('<html><body>Error</body></html>'), null);
  assert.deepEqual(discoverFeeds('<link rel="alternate" type="application/rss+xml" href="/feed">', 'https://x.example/'), ['https://x.example/feed']);
});

test('Everpure and Portworx channels are always shown, under their own label', () => {
  assert.deepEqual(classify('What Your Black Friday Change Freeze Says About Your Databases', '', blog), { bucket: 'everpure', category: 'everpure' });
  assert.deepEqual(classify('Disaster recovery for VMs on Kubernetes', '', { ...blog, brand: 'portworx' }), { bucket: 'everpure', category: 'portworx' });
});

test('keeps AI infrastructure, data, cloud-native, cyber resilience and UAE digital news; drops the rest', () => {
  const c = (t, src = general, sum = '') => { const r = classify(t, sum, src); return r ? r.category : null; };
  assert.equal(c('NVIDIA unveils new AI factory reference designs'), 'ai-infrastructure');
  assert.equal(c('Ransomware gang targets hospital backups'), 'cyber-resilience');
  assert.equal(c('Kubernetes 1.36 brings native VM support'), 'cloud-native');
  assert.equal(c('All-flash storage demand rises with AI data growth'), 'ai-infrastructure');
  assert.equal(c('Dubai launches national data centre programme'), 'uae-digital');
  assert.equal(c('تطلق الإمارات مركز بيانات جديد للذكاء الاصطناعي'), 'uae-digital');
  for (const t of ['Arsenal beat Chelsea in Premier League thriller', 'Gold rate in Dubai today', 'Dubai weather: rain expected', 'A new chapter for the city'])
    assert.equal(c(t), null, t);
  // general outlets must match in the headline; technology publications may match in the summary
  assert.equal(c('Quarterly results announced', general, 'Storage and data platform revenue grew'), null);
  assert.equal(c('Quarterly results announced', tech, 'Storage and data platform revenue grew'), 'data-storage');
});

test('headlines naming a competitor never reach the stand', () => {
  for (const t of ['NetApp launches AI data platform', 'Dell Technologies expands storage line', 'HPE and partners unveil AI factory', 'VAST Data raises new funding', 'Huawei opens data centre in Dubai'])
    assert.equal(classify(t, '', general), null, t);
  assert.equal(classify('New AI data platform launched', 'The platform competes with NetApp', tech), null); // summary of a tech outlet too
  const extra = competitorRule(['Acme Storage']);
  assert.equal(classify('Acme Storage unveils AI data tier', '', general, extra), null);
  assert.ok(classify('Kubernetes adds storage snapshots', '', general, extra));
  assert.ok(loadConfig({ NEWS_EXCLUDE_TERMS: 'Acme, Globex ' }).news.excludeTerms.length === 2);
});

test('weights the mix towards Everpure news without padding with anything irrelevant', () => {
  const mk = (bucket, n, src) => Array.from({ length: n }, (_, k) => ({ bucket, sourceId: src + k % 5, t: NOW - (k + 1) * 3600000, title: bucket + k }));
  const pool = [...mk('everpure', 20, 'e'), ...mk('ai', 12, 'a'), ...mk('data', 10, 'd'), ...mk('region', 2, 'r')];
  const { items } = selectItems(pool, { maxItems: 30, minItems: 12, now: NOW });
  const count = b => items.filter(i => i.bucket === b).length;
  assert.equal(items.length, 30);
  assert.ok(count('everpure') >= 13, String(count('everpure')));
  assert.equal(count('region'), 2); // short of its target: its slots go to other relevant items
});

test('end to end: official and industry sources, safety checks and the source report', async () => {
  const fetchImpl = fakeFetch({
    'https://blog.example/feed': { body: rss([{ title: 'AI Agents Are Swarming Your Data', link: 'https://blog.example/a', date: ago(3) }]) },
    'https://tech.example/feed': { body: rss([
      { title: 'Ransomware recovery times fall as immutable backups spread', link: 'https://tech.example/r', date: ago(4) },
      { title: 'NetApp unveils new storage array', link: 'https://tech.example/n', date: ago(2) },      // competitor: dropped
      { title: 'Kubernetes story with no date at all', link: 'https://tech.example/nodate' },          // no date: dropped
      { title: 'Data centre link to a different site', link: 'https://evil.example/x', date: ago(1) }, // off-domain: dropped
      { title: 'Football club signs new striker', link: 'https://tech.example/s', date: ago(1) }       // unrelated: dropped
    ]) }
  });
  const news = createNews({ config: cfg(), logger: silentLogger, fetchImpl, sources: [blog, tech, off], now: () => NOW });
  const snap = await news.refresh();
  assert.equal(snap.status, 'live');
  assert.deepEqual(snap.items.map(i => i.url).sort(), ['https://blog.example/a', 'https://tech.example/r']);
  const b = snap.items.find(i => i.sourceId === 'blog');
  assert.deepEqual([b.bucket, b.label, b.source], ['everpure', 'Everpure', 'Everpure Blog']);
  const byId = Object.fromEntries(news.sourceReport().sources.map(s => [s.id, s]));
  assert.equal(byId.blog.status, 'live'); assert.equal(byId.off.status, 'needs_config');
});

test('when sources fail, the last verified headlines stay, marked as cached, and survive a restart', async () => {
  let up = true;
  const config = cfg();
  const fetchImpl = fakeFetch(url => (up && url === 'https://blog.example/feed' ? { body: rss([{ title: 'From Answers to Action: The Road to 2027', link: 'https://blog.example/g', date: ago(2) }]) } : new TypeError('fetch failed')));
  const news = createNews({ config, logger: silentLogger, fetchImpl, sources: [blog], now: () => NOW });
  assert.equal((await news.refresh()).status, 'live');
  up = false;
  const second = await news.refresh();
  assert.equal(second.status, 'cached'); assert.equal(second.items.length, 1);
  const again = createNews({ config, logger: silentLogger, fetchImpl, sources: [blog], now: () => NOW });
  again.start(); again.stop();
  assert.equal(again.snapshot().items[0].url, 'https://blog.example/g');
  fs.rmSync(config.news.cacheFile, { force: true });
});

test('nothing is fetched when news is switched off', () => {
  const fetchImpl = fakeFetch({});
  const news = createNews({ config: cfg({ NEWS_ENABLED: 'false' }), logger: silentLogger, fetchImpl, sources: [blog], now: () => NOW });
  news.start();
  assert.equal(news.snapshot().status, 'disabled'); assert.equal(fetchImpl.calls.length, 0);
});

test('the source list is well formed', () => {
  const ids = new Set();
  for (const s of SOURCES) {
    assert.ok(!ids.has(s.id), s.id); ids.add(s.id);
    assert.ok(['official', 'regional', 'global'].includes(s.tier), s.id);
    assert.ok(Array.isArray(s.hosts) && s.hosts.length, s.id);
    if (s.tier === 'official') assert.ok(['everpure', 'portworx'].includes(s.brand), s.id);
    if (!s.enabled) assert.ok(s.status && s.note, s.id);
  }
});
