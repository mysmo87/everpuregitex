'use strict';
/* Explore Industries: the catalogue, each industry's content file and the template's rules
   (agreed scope, labelled content types, sources for every fact, official product names,
   English and Arabic for everything, Everpure as the data infrastructure only). */
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const D = require('../public/data/industries.js');
const I18N = require('../public/i18n.js');
const COPILOT = require('../public/copilot.js');
const EXP = require('../public/data/experience.js');

const PUBLIC = path.join(__dirname, '..', 'public');
const CONTENT = Object.fromEntries(fs.readdirSync(path.join(PUBLIC, 'data')).filter(f => /^industry-[a-z-]+\.js$/.test(f)).map(f => {
  const c = require(path.join(PUBLIC, 'data', f)); return [c.id, c];
}));

/* every { en } text has an Arabic twin, everywhere in a content tree */
function bilingual(node, where, out = []) {
  if (Array.isArray(node)) node.forEach((x, i) => bilingual(x, `${where}[${i}]`, out));
  else if (node && typeof node === 'object') {
    if ('en' in node && !Array.isArray(node.en) && typeof node.en === 'string' && !(typeof node.ar === 'string' && node.ar.trim())) out.push(where);
    for (const [k, v] of Object.entries(node)) if (k !== 'en' && k !== 'ar') bilingual(v, `${where}.${k}`, out);
  }
  return out;
}
const texts = (node, out = []) => { if (typeof node === 'string') out.push(node); else if (node && typeof node === 'object') Object.values(node).forEach(v => texts(v, out)); return out; };

test('exactly eight industries in the agreed order, 63 use cases in all, nothing out of scope', () => {
  assert.deepStrictEqual(D.industries.map(i => i.title.en), ['Immigration & Border Management', 'Law Enforcement & Public Safety', 'Government & Public Sector', 'Healthcare & Life Sciences', 'Aviation & Transportation', 'Energy, Oil & Gas', 'Telecommunications', 'Manufacturing & Industrial']);
  assert.deepStrictEqual(D.industries.map(i => i.useCases), [8, 7, 8, 8, 8, 8, 8, 8]);
  assert.strictEqual(D.industries.reduce((n, i) => n + i.useCases, 0), 63);
  const all = [D, ...Object.values(CONTENT)].map(x => JSON.stringify(x)).join(' ');
  assert.doesNotMatch(all, /\bbanking\b|\bretail\b|child protection|exploitation/i);
});

test('each content file matches its catalogue entry and has all five tabs', () => {
  assert.ok(CONTENT.immigration, 'the reference industry is present');
  for (const [id, c] of Object.entries(CONTENT)) {
    const m = D.industries.find(i => i.id === id);
    assert.ok(m, id);
    assert.strictEqual(c.useCases.length, m.useCases, `${id}: use case count`);
    for (const k of ['challenges', 'useCases', 'architecture', 'stories', 'outlook']) assert.ok(c[k], `${id}: ${k}`);
    assert.ok(c.challenges.priorities.length && c.challenges.infra.length && c.challenges.profile.rows.length, `${id}: three challenge views`);
    assert.ok(['near', 'mid', 'long'].every(h => c.outlook.some(o => o.h === h)), `${id}: outlook horizons`);
  }
});

test('every item declares its content type and only uses the right one', () => {
  for (const [id, c] of Object.entries(CONTENT)) {
    for (const k of Object.keys(D.kinds)) assert.ok(D.kinds[k].en && D.kinds[k].ar, k);
    assert.ok(c.useCases.every(u => u.kind === 'proposed'), `${id}: use cases are proposed applications`);
    assert.strictEqual(c.architecture.kind, 'illustrative', `${id}: architecture is illustrative`);
    assert.ok(c.stories.every(s => s.kind === 'documented'), `${id}: stories are documented implementations`);
    assert.ok(c.outlook.every(o => o.kind === 'indicative'), `${id}: outlook is indicative`);
    assert.ok(c.stats.every(s => s.kind === 'context'), `${id}: hero figures are third-party context`);
  }
});

test('every figure and story has a source; stories are published Everpure or Portworx implementations', () => {
  for (const [id, c] of Object.entries(CONTENT)) {
    const used = new Set();
    const has = ids => ids && ids.length && ids.every(s => { used.add(s); return c.sources[s]; });
    for (const s of c.stats) assert.ok(has(s.src), `${id}: stat ${s.id}`);
    for (const s of c.stories) {
      assert.ok(has(s.src), `${id}: story ${s.id}`);
      assert.ok(s.src.some(k => /^https:\/\/(www\.)?(everpuredata\.com|portworx\.com)\//.test(c.sources[k].url)), `${id}: story ${s.id} links to Everpure or Portworx`);
      for (const r of s.results) assert.ok(r.src && c.sources[r.src], `${id}: story ${s.id} result has a source`);
    }
    for (const o of c.outlook) if (o.src) assert.ok(has(o.src), `${id}: outlook source`);
    for (const [k, s] of Object.entries(c.sources)) {
      assert.match(s.url, /^https:\/\//, `${id}: ${k}`);
      assert.match(s.checked, /^\d{4}-\d{2}-\d{2}$/, `${id}: ${k} checked date`);
    }
  }
});

test('product mappings use the official product names only', () => {
  for (const [id, c] of Object.entries(CONTENT)) {
    const ids = [...c.useCases.flatMap(u => [...u.products, ...u.fit.map(f => f.p)]), ...c.stories.flatMap(s => s.products), ...c.architecture.nodes.flatMap(n => n.products || [])];
    for (const p of ids) assert.ok(D.products[p], `${id}: unknown product ${p}`);
    for (const u of c.useCases) for (const f of u.fit) assert.ok(u.products.includes(f.p), `${id}: ${u.id} lists ${f.p}`);
  }
  assert.strictEqual(D.products.portworx.brand, 'portworx');
});

test('the architecture is consistent: every step uses known components', () => {
  for (const [id, c] of Object.entries(CONTENT)) {
    const A = c.architecture, ids = new Set(A.nodes.map(n => n.id));
    assert.ok(A.steps.length >= 4, `${id}: steps`);
    for (const s of A.steps) for (const [a, b] of s.edges) assert.ok(ids.has(a) && ids.has(b), `${id}: edge ${a}>${b}`);
    for (const n of A.nodes) {
      assert.ok(['source', 'app', 'everpure', 'portworx', 'protect', 'human'].includes(n.kind), `${id}: ${n.id}`);
      assert.ok(n.x >= 0 && n.x <= 1000 && n.y >= 0 && n.y <= 560, `${id}: ${n.id} inside the diagram`);
      if (n.kind === 'app' || n.kind === 'source' || n.kind === 'human') assert.ok(!n.products, `${id}: ${n.id} is not an Everpure product`);
    }
    assert.ok(A.nodes.some(n => n.kind === 'human'), `${id}: a person decides`);
  }
});

test('Portworx is shown where cloud-native data management and recovery are central', () => {
  for (const [id, c] of Object.entries(CONTENT)) {
    for (const u of c.useCases) if (u.portworx) assert.ok(u.products.includes('portworx'), `${id}: ${u.id}`);
    assert.ok(c.architecture.nodes.some(n => n.kind === 'portworx'), `${id}: Portworx in the architecture`);
  }
});

test('Everpure is the data infrastructure, never the application, model or decision', () => {
  const claim = /everpure('s)? (provides|delivers|offers|runs|makes|decides)( the)? (application|applications|ai model|ai models|model|models|decision|decisions|risk assessment|identity verification)/i;
  for (const [id, c] of Object.entries(CONTENT)) {
    for (const t of texts(c)) assert.doesNotMatch(t, claim, `${id}: ${t.slice(0, 80)}`);
    assert.ok(c.architecture.nodes.some(n => n.kind === 'app'), `${id}: applications shown as the organisation's own`);
  }
  assert.match(D.ui.useCasesNote.en, /belong to the organisation/);
  assert.match(D.ui.notEverpure.en, /not by Everpure/);
});

test('everything is in English and Arabic', () => {
  assert.deepStrictEqual(bilingual(D, 'catalogue'), []);
  for (const [id, c] of Object.entries(CONTENT)) assert.deepStrictEqual(bilingual(c, id), []);
});

test('no em dashes in visitor-facing industry text', () => {
  for (const c of [D, ...Object.values(CONTENT)]) for (const t of texts(c)) assert.ok(!t.includes('—'), t.slice(0, 80));
});

test('photography is licensed and attributed', () => {
  for (const m of D.industries) {
    if (!m.image) continue;
    const im = D.images[m.image];
    assert.ok(im && fs.existsSync(path.join(PUBLIC, im.src)), m.id);
    assert.ok(im.credit.author && /^CC|Public domain/.test(im.credit.license) && /^https:\/\/commons\.wikimedia\.org\//.test(im.credit.page), m.id);
  }
});

test('the copilot receives the industry and use case as context', () => {
  I18N.setLang('en');
  const c = COPILOT.create({ tr: I18N.tr, data: EXP });
  const ctx = { industryId: 'immigration', industry: D.industries[0].title, useCaseId: 'biometric-gates', useCase: CONTENT.immigration.useCases[0].title, tab: 'usecases' };
  const r = c.answer('Tell me how Everpure supports this use case', ctx);
  assert.match(r.blocks[0][1], /Biometric identity verification at automated gates/);
  assert.match(r.blocks[0][1], /Immigration & Border Management/);
  assert.strictEqual(r.actions[0].view, 'industries');
  assert.match(c.answer('What is the throughput?', ctx).blocks[0][1], /You are exploring/); // never an invented answer
  assert.match(c.answer('What is the throughput?', null).blocks[0][1], /knowledge base has not been connected/);
});

test('the page loads the template and both data files before the shell', () => {
  const html = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  const order = ['data/industries.js', 'data/industry-immigration.js', 'qr.js', 'industry.js', 'app.js'].map(f => html.indexOf(`<script src="${f}">`));
  assert.ok(order.every(i => i > 0), order.join());
  assert.deepStrictEqual([...order].sort((a, b) => a - b), order);
  assert.match(html, /<link rel="stylesheet" href="industry.css">/);
});
