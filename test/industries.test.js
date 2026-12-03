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
/* the client's Everpure Industry Content Master: the baseline every industry page is reconciled with */
const CM = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'content', 'everpure-industry-content-master-v1.json'), 'utf8'));
const cmOf = id => CM.industries.find(x => x.id === (D.industries.find(i => i.id === id).cm || id));
/* British spelling and typographic quotes are allowed when comparing with the Content Master's wording */
const norm = t => String(t).toLowerCase().replace(/[’‘]/g, "'").replace(/iz(e|ed|es|ing|ation|ations)\b/g, 'is$1').replace(/yz(e|ed|es|ing)\b/g, 'ys$1').replace(/center/g, 'centre').replace(/\s+/g, ' ').trim();
const techIds = list => list.map(t => { const p = D.cmTech[t]; assert.ok(p, `Content Master technology not in the catalogue: ${t}`); return p; });

const PUBLIC = path.join(__dirname, '..', 'public');
/* INDUSTRY_ONLY=<id> checks a single industry while its content is being written */
const ONLY = process.env.INDUSTRY_ONLY || null;
const CONTENT = Object.fromEntries(fs.readdirSync(path.join(PUBLIC, 'data')).filter(f => /^industry-[a-z-]+\.js$/.test(f) && (!ONLY || f === `industry-${ONLY}.js`)).map(f => {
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
  if (!ONLY) assert.strictEqual(Object.keys(CONTENT).length, 8, 'all eight industries have content');
  for (const [id, c] of Object.entries(CONTENT)) {
    const m = D.industries.find(i => i.id === id);
    assert.ok(m, id);
    assert.strictEqual(c.useCases.length, m.useCases, `${id}: use case count`);
    for (const k of ['challenges', 'useCases', 'architecture', 'stories', 'outlook']) assert.ok(c[k], `${id}: ${k}`);
    assert.ok(c.challenges.priorities.length && c.challenges.infra.length && c.challenges.profile.rows.length, `${id}: supporting challenge views`);
    assert.strictEqual(c.challenges.key.length, 4, `${id}: four key challenges`);
    assert.ok(['near', 'mid', 'long'].every(h => c.horizons[h] && c.outlook.some(o => o.h === h)), `${id}: outlook horizons`);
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

test('product mappings use catalogue names; families are never narrowed to a model', () => {
  for (const [id, c] of Object.entries(CONTENT)) {
    const ids = [...c.useCases.flatMap(u => [...u.products, ...u.fit.map(f => f.p), ...(u.extensions || []).map(x => x.p)]), ...c.stories.flatMap(s => s.products), ...c.architecture.nodes.flatMap(n => n.products || [])];
    for (const p of ids) assert.ok(D.products[p], `${id}: unknown product ${p}`);
    for (const s of c.stories) for (const p of s.products) {
      const P = D.products[p]; // a story names a model only where its source does
      if (P.level === 'model') assert.ok(s.productsNote.en.includes(P.name), `${id}: story ${s.id} names ${P.name} without its source saying so`);
    }
  }
  assert.strictEqual(D.products.portworx.brand, 'portworx');
  for (const p of Object.values(D.products)) assert.ok(['family', 'model', 'feature', 'service', 'generic'].includes(p.level), JSON.stringify(p.name));
});

test('the architecture is consistent: every step uses known components and flows', () => {
  for (const [id, c] of Object.entries(CONTENT)) {
    const A = c.architecture, ids = new Set(A.nodes.map(n => n.id)), eids = new Set(A.edges.map(e => e.id));
    assert.ok(A.steps.length >= 4, `${id}: steps`);
    for (const e of A.edges) assert.ok(ids.has(e.from) && ids.has(e.to) && e.label.en, `${id}: flow ${e.id}`);
    for (const s of A.steps) {
      for (const n of s.nodes) assert.ok(ids.has(n), `${id}: step component ${n}`);
      for (const e of s.edges) assert.ok(eids.has(e), `${id}: step flow ${e}`);
      assert.ok(s.title.en && s.text.en, `${id}: step text`);
    }
    for (const n of A.nodes) {
      assert.ok(['source', 'app', 'compute', 'everpure', 'portworx', 'protect', 'human'].includes(n.kind), `${id}: ${n.id}`);
      assert.ok(n.x >= 60 && n.x <= 940 && n.y >= 40 && n.y <= 520, `${id}: ${n.id} inside the diagram`);
      assert.ok(n.role && n.role.en, `${id}: ${n.id} role`);
      if (['app', 'source', 'human', 'compute'].includes(n.kind)) assert.ok(!n.products, `${id}: ${n.id} is not an Everpure product`);
    }
  }
});

test('Content Master conformance: headline, overview, four challenges and three horizons', () => {
  for (const [id, c] of Object.entries(CONTENT)) {
    const cm = cmOf(id), m = D.industries.find(i => i.id === id);
    assert.ok(cm, `${id}: in the Content Master`);
    assert.strictEqual(norm(m.tagline.en), norm(cm.headline), `${id}: headline`);
    assert.strictEqual(norm(c.intro.en), norm(cm.overview), `${id}: overview`);
    assert.deepStrictEqual(c.challenges.key.map(x => norm(x.title.en)), cm.challenges.map(norm), `${id}: challenges`);
    for (const [h, k] of [['near', 'near_term'], ['mid', 'mid_term'], ['long', 'long_term']]) assert.strictEqual(norm(c.horizons[h].en), norm(cm.future_outlook[k]), `${id}: ${h} term`);
  }
});

test('Content Master conformance: the 63 use cases, their order and technology baseline', () => {
  let n = 0;
  for (const [id, c] of Object.entries(CONTENT)) {
    const cm = cmOf(id);
    assert.deepStrictEqual(c.useCases.map(u => u.id), cm.use_cases.map(u => u.id), `${id}: ids and order`);
    c.useCases.forEach((u, i) => {
      const x = cm.use_cases[i]; n++;
      assert.strictEqual(norm(u.title.en), norm(x.title), `${u.id}: title`);
      const base = [...new Set(techIds(x.technology_fit))].sort();
      assert.deepStrictEqual([...new Set(u.fit.filter(f => !f.add).map(f => f.p))].sort(), base, `${u.id}: baseline technology fit`);
      assert.deepStrictEqual([...u.products].sort(), base, `${u.id}: card products are the baseline`);
      assert.deepStrictEqual((u.extensions || []).map(e => e.p).sort(), techIds((x.optional_portfolio_extensions || []).map(e => e.technology)).sort(), `${u.id}: optional extensions`);
      for (const f of u.fit.filter(f => f.add)) assert.ok(!base.includes(f.p) && f.how.en, `${u.id}: addition ${f.p} is flagged and justified`);
      assert.ok(u.challenge.en && u.requirements.length >= 2 && u.value.length >= 1, `${u.id}: detail`);
    });
  }
  if (Object.keys(CONTENT).length === 8) assert.strictEqual(n, 63);
});

test('Content Master conformance: each industry has its own scenario, steps and flows', () => {
  const titles = new Set();
  for (const [id, c] of Object.entries(CONTENT)) {
    const A = c.architecture, X = cmOf(id).interactive_architecture;
    assert.strictEqual(A.useCase, X.use_case_id, `${id}: scenario use case`);
    assert.strictEqual(norm(A.title.en), norm(X.title), `${id}: title`);
    assert.deepStrictEqual(A.nodes.map(n => n.id).sort(), X.nodes.map(n => n.id).sort(), `${id}: components`);
    assert.deepStrictEqual(A.edges.map(e => [e.id, e.from, e.to]), X.edges.map(e => [e.id, e.source, e.target]), `${id}: flows`);
    assert.strictEqual(A.steps.length, X.steps.length, `${id}: steps`);
    A.steps.forEach((s, i) => {
      assert.strictEqual(norm(s.title.en), norm(X.steps[i].title), `${id}: step ${i + 1} title`);
      assert.deepStrictEqual([...s.nodes].sort(), [...X.steps[i].active_nodes].sort(), `${id}: step ${i + 1} components`);
      assert.deepStrictEqual([...s.edges].sort(), [...X.steps[i].active_edges].sort(), `${id}: step ${i + 1} flows`);
    });
    assert.ok(A.limitations && A.limitations.en, `${id}: limitations`);
    assert.ok(A.zones && A.zones.length >= 2, `${id}: scenario zones`);
    for (const z of A.zones) assert.ok(z.x >= 0 && z.y >= 0 && z.x + z.w <= 1000 && z.y + z.h <= 560, `${id}: zone inside the diagram`);
    titles.add(A.title.en);
  }
  assert.strictEqual(titles.size, Object.keys(CONTENT).length, 'every architecture is distinct');
});

test('stories say whether they are direct or adjacent, and when they were published', () => {
  for (const [id, c] of Object.entries(CONTENT)) for (const s of c.stories) {
    assert.ok(['direct', 'adjacent'].includes(s.scope), `${id}: ${s.id} scope`);
    assert.ok(s.date === null || /^\d{4}(-\d{2}(-\d{2})?)?$/.test(s.date), `${id}: ${s.id} date`);
    assert.ok(s.productsNote && s.productsNote.en && s.relevance.en, `${id}: ${s.id} notes`);
  }
});

test('the hero shows only verified third-party figures, never content counts', () => {
  for (const [id, c] of Object.entries(CONTENT)) {
    assert.ok(c.stats.length <= 3, id);
    for (const s of c.stats) assert.doesNotMatch(s.label.en, /use cases?|walkthrough|steps|references/i, `${id}: ${s.id} is a content count`);
  }
});

test('no unsupported guarantees of performance, availability, recovery or compliance', () => {
  const promise = /zero downtime|no downtime|without downtime|no data loss|never lost|no record is lost|nothing is lost|never los|instant(ly)?\b|within seconds|in seconds|guarantee|always available|always on\b|100 ?%|fully compliant|ensures? compliance|certified/i;
  for (const [id, c] of Object.entries(CONTENT)) {
    const { sources, stories, ...rest } = c; // published results are quoted as the source states them
    for (const t of texts(rest)) assert.doesNotMatch(t, promise, `${id}: ${t.slice(0, 90)}`);
    for (const s of stories) for (const t of texts({ ...s, results: [] })) assert.doesNotMatch(t, promise, `${id}: ${t.slice(0, 90)}`);
  }
  for (const t of texts(D.products)) assert.doesNotMatch(t, promise, t);
});

test('Everpure is the data infrastructure, never the application, model or decision', () => {
  const claim = /everpure('s)? (provides|delivers|offers|runs|makes|decides)( the)? (application|applications|ai model|ai models|model|models|decision|decisions|risk assessment|identity verification)/i;
  for (const [id, c] of Object.entries(CONTENT)) {
    for (const t of texts(c)) assert.doesNotMatch(t, claim, `${id}: ${t.slice(0, 80)}`);
    assert.ok(c.architecture.nodes.some(n => ['app', 'source', 'compute'].includes(n.kind)), `${id}: applications shown as the organisation's own`);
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

test('the copilot receives the industry and use case as context', { skip: !CONTENT.immigration }, () => {
  I18N.setLang('en');
  const c = COPILOT.create({ tr: I18N.tr, data: EXP });
  const ctx = { industryId: 'immigration', industry: D.industries[0].title, useCaseId: 'immigration-01', useCase: CONTENT.immigration.useCases[0].title, tab: 'usecases' };
  const r = c.answer('Tell me how Everpure supports this use case', ctx);
  assert.match(r.blocks[0][1], /Smart Gates & Automated Border Control/);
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
