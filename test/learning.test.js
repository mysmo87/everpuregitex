'use strict';
/* Explore Learning Paths: the catalogue, each path's content file and the template's rules
   (exact module titles, four modules, one illustrative scenario, three questions, official
   resources only, English and Arabic everywhere, Everpure as the data infrastructure only,
   no guarantees, never presented as a certification). */
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const D = require('../public/data/learning.js');
const CAT = require('../public/data/industries.js');
const EXP = require('../public/data/experience.js');

const PUBLIC = path.join(__dirname, '..', 'public');
/* PATH_ONLY=<id> checks a single path while its content is being written */
const ONLY = process.env.PATH_ONLY || null;
const CONTENT = Object.fromEntries(D.paths.filter(p => !ONLY || p.id === ONLY).map(p => {
  const f = path.join(PUBLIC, 'data', `path-${p.id}.js`);
  return [p.id, fs.existsSync(f) ? require(f) : null];
}));
/* icons: the workflow engine's set (flow.js) plus the app's own set (app.js), which it falls back to */
const iconSet = (file, start) => { const s = fs.readFileSync(path.join(PUBLIC, file), 'utf8'), i = s.indexOf(start); return [...s.slice(i, s.indexOf('};', i)).matchAll(/^\s*'?([a-z]+)'?:/gm)].map(m => m[1]); };
const FLOW_ICONS = new Set([...iconSet('flow.js', 'const IC = {'), ...iconSet('app.js', 'const ICONS = {')]);

function bilingual(node, where, out = []) {
  if (Array.isArray(node)) node.forEach((x, i) => bilingual(x, `${where}[${i}]`, out));
  else if (node && typeof node === 'object') {
    if ('en' in node && typeof node.en === 'string' && !(typeof node.ar === 'string' && node.ar.trim())) out.push(where);
    for (const [k, v] of Object.entries(node)) if (k !== 'en' && k !== 'ar') bilingual(v, `${where}.${k}`, out);
  }
  return out;
}
const texts = (node, out = []) => { if (typeof node === 'string') out.push(node); else if (node && typeof node === 'object') Object.values(node).forEach(v => texts(v, out)); return out; };
const isText = o => o && typeof o.en === 'string' && o.en.trim() && typeof o.ar === 'string' && o.ar.trim();

const MODULES = {
  'modern-data-infrastructure': ['The Evolution of Enterprise Data Storage', 'Block, File and Object Storage', 'Understanding FlashArray and FlashBlade', 'Enterprise Data Cloud, Fusion and Evergreen'],
  'ai-data-intelligence': ['Understanding the AI Data Lifecycle', 'Data Preparation and AI-Ready Infrastructure', 'AI Training, Inference and RAG', 'Everpure’s Role in Enterprise AI'],
  'cloud-native-kubernetes': ['From Virtual Machines to Containers', 'Understanding Kubernetes', 'Stateful Applications and Persistent Storage', 'Portworx and Cloud-Native Data Management'],
  'cyber-resilience': ['Understanding Data Protection and Cyber Risks', 'Snapshots, Backup and Replication', 'High Availability, Disaster Recovery, RPO and RTO', 'SafeMode and Cyber Recovery Architecture']
};
const apos = s => s.replace(/’/g, "'");

test('exactly four paths in the agreed order, matching the landing page catalogue', () => {
  assert.deepStrictEqual(D.paths.map(p => p.id), Object.keys(MODULES));
  assert.deepStrictEqual(D.paths.map(p => p.num), ['01', '02', '03', '04']);
  assert.deepStrictEqual(EXP.learningPaths.map(p => p.id), D.paths.map(p => p.id));
  assert.deepStrictEqual(EXP.learningPaths.map(p => p.title), D.paths.map(p => p.title.en));
  assert.deepStrictEqual(D.paths.filter(p => p.endorsedBy).map(p => p.id), ['cloud-native-kubernetes']);
  for (const p of D.paths) {
    assert.ok(isText(p.title) && isText(p.tagline), p.id);
    assert.ok(p.minutes[0] >= 5 && p.minutes[1] <= 8, `${p.id}: 5 to 8 minutes`);
    assert.ok(FLOW_ICONS.has(p.icon), `${p.id}: icon`);
  }
  assert.deepStrictEqual(bilingual(D.ui, 'ui'), []);
});

test('every path has content with the exact module titles', () => {
  for (const [id, c] of Object.entries(CONTENT)) {
    assert.ok(c, `${id}: content file data/path-${id}.js`);
    assert.strictEqual(c.id, id);
    assert.deepStrictEqual(c.modules.map(m => apos(m.title.en)), MODULES[id].map(apos), `${id}: module titles`);
    assert.ok(isText(c.intro), `${id}: intro`);
    assert.strictEqual(c.objectives.length, 3, `${id}: three objectives`);
  }
});

test('each module has a visual explanation, three key points and valid references', () => {
  const types = ['timeline', 'chain', 'stack', 'split', 'compare', 'cards'];
  const tones = ['plain', 'everpure', 'portworx', 'third', 'protect', 'risk'];
  for (const [id, c] of Object.entries(CONTENT)) {
    const ids = new Set();
    for (const m of c.modules) {
      const w = `${id}/${m.id}`;
      assert.ok(m.id && !ids.has(m.id), `${w}: unique id`); ids.add(m.id);
      assert.ok(FLOW_ICONS.has(m.icon), `${w}: icon ${m.icon}`);
      assert.ok(m.minutes >= 1 && m.minutes <= 2, `${w}: one or two minutes`);
      assert.ok(isText(m.lead), `${w}: lead`);
      assert.strictEqual(m.points.length, 3, `${w}: three key points`);
      assert.ok(types.includes(m.visual.type), `${w}: visual type ${m.visual.type}`);
      assert.ok(m.visual.items.length >= 2 && m.visual.items.length <= 6, `${w}: 2 to 6 visual parts`);
      if (m.visual.type === 'split') assert.ok(isText(m.visual.left) && isText(m.visual.right), `${w}: split titles`);
      for (const it of m.visual.items) {
        assert.ok(FLOW_ICONS.has(it.icon), `${w}: icon ${it.icon}`);
        assert.ok(isText(it.label) && isText(it.text), `${w}: part text`);
        assert.ok(!it.tone || tones.includes(it.tone), `${w}: tone ${it.tone}`);
        if (m.visual.type === 'compare') assert.ok(it.facts && it.facts.length >= 2, `${w}: compare facts`);
      }
      for (const p of m.products || []) assert.ok(CAT.products[p], `${w}: product ${p}`);
      for (const s of m.src || []) assert.ok(c.sources[s], `${w}: source ${s}`);
    }
  }
});

test('each scenario is illustrative and internally consistent', () => {
  const kinds = ['source', 'app', 'compute', 'everpure', 'portworx', 'protect', 'human', 'risk'];
  for (const [id, c] of Object.entries(CONTENT)) {
    const A = c.scenario, nodes = new Set(A.nodes.map(n => n.id)), edges = new Set(A.edges.map(e => e.id));
    assert.strictEqual(A.kind, 'illustrative', id);
    assert.ok(isText(A.title) && isText(A.intro) && isText(A.limitations), `${id}: scenario texts`);
    assert.ok(A.steps.length >= 4 && A.steps.length <= 7, `${id}: 4 to 7 steps`);
    assert.ok(A.zones.length >= 2, `${id}: zones`);
    assert.strictEqual(nodes.size, A.nodes.length, `${id}: unique node ids`);
    for (const n of A.nodes) {
      assert.ok(kinds.includes(n.kind), `${id}/${n.id}: kind`);
      assert.ok(FLOW_ICONS.has(n.icon), `${id}/${n.id}: icon ${n.icon}`);
      assert.ok(n.x >= 140 && n.x <= 860 && n.y >= 70 && n.y <= 500, `${id}/${n.id}: inside the diagram`);
      assert.ok(isText(n.name) && isText(n.role), `${id}/${n.id}: texts`);
      if (n.products) { assert.ok(['everpure', 'portworx', 'protect'].includes(n.kind), `${id}/${n.id}: products only on Everpure nodes`); n.products.forEach(p => assert.ok(CAT.products[p] && CAT.products[p].brand !== 'other', `${id}/${n.id}: ${p}`)); }
    }
    for (const e of A.edges) assert.ok(nodes.has(e.from) && nodes.has(e.to) && isText(e.label), `${id}/${e.id}`);
    for (const s of A.steps) {
      assert.ok(isText(s.title) && isText(s.text), `${id}: step text`);
      s.nodes.forEach(n => assert.ok(nodes.has(n), `${id}: step node ${n}`));
      s.edges.forEach(e => assert.ok(edges.has(e), `${id}: step edge ${e}`));
    }
    const used = new Set(A.steps.flatMap(s => s.edges));
    assert.deepStrictEqual(A.edges.filter(e => !used.has(e.id)).map(e => e.id), [], `${id}: every edge is shown in a step`);
  }
});

test('the scenarios show what each path asked for', () => {
  const c = CONTENT;
  if (c['modern-data-infrastructure']) assert.ok(c['modern-data-infrastructure'].scenario.chips, 'Path 01 lets visitors choose a workload');
  if (c['ai-data-intelligence']) {
    const n = c['ai-data-intelligence'].scenario.nodes;
    assert.ok(n.some(x => x.kind === 'compute') && n.some(x => x.kind === 'app'), 'Path 02 shows third-party AI compute and applications');
    assert.ok(n.filter(x => ['compute', 'app'].includes(x.kind)).every(x => !x.products), 'third-party nodes carry no Everpure products');
    assert.ok(n.some(x => x.kind === 'everpure'), 'Path 02 shows the Everpure data layer');
  }
  if (c['cloud-native-kubernetes']) assert.ok(c['cloud-native-kubernetes'].scenario.nodes.some(x => x.kind === 'portworx'), 'Path 03 shows Portworx');
  if (c['cyber-resilience']) {
    const n = c['cyber-resilience'].scenario.nodes;
    assert.ok(n.some(x => x.kind === 'risk') && n.some(x => x.kind === 'protect'), 'Path 04 shows the incident and protected copies');
  }
});

test('three multiple-choice questions per path, each with an explanation', () => {
  for (const [id, c] of Object.entries(CONTENT)) {
    assert.strictEqual(c.quiz.length, 3, id);
    for (const q of c.quiz) {
      assert.ok(isText(q.q) && isText(q.explain), `${id}: question texts`);
      assert.ok(q.options.length >= 3 && q.options.length <= 4 && q.options.every(isText), `${id}: options`);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${id}: answer index`);
    }
    assert.ok(new Set(c.quiz.map(q => q.answer)).size > 1, `${id}: answers are not all in the same position`);
  }
});

test('resources are official Everpure or Portworx pages with the date they were checked', () => {
  const official = /^https:\/\/(www\.)?(everpuredata\.com|portworx\.com|docs\.portworx\.com|support\.purestorage\.com)\//;
  for (const [id, c] of Object.entries(CONTENT)) {
    assert.ok(c.resources.length >= 3 && c.resources.length <= 6, `${id}: 3 to 6 resources`);
    c.resources.forEach(r => assert.ok(c.sources[r], `${id}: resource ${r}`));
    for (const [sid, s] of Object.entries(c.sources)) {
      assert.match(s.url, official, `${id}/${sid}: official URL`);
      assert.match(s.checked, /^\d{4}-\d{2}-\d{2}$/, `${id}/${sid}: checked`);
      assert.ok(isText(s.title) && isText(s.publisher) && isText(s.about), `${id}/${sid}: texts`);
      assert.ok(Object.keys(D.ui.resType).includes(s.type), `${id}/${sid}: type`);
    }
    const usedSrc = new Set([...c.resources, ...c.modules.flatMap(m => m.src || [])]);
    assert.deepStrictEqual(Object.keys(c.sources).filter(s => !usedSrc.has(s)), [], `${id}: unused sources`);
  }
});

test('English and Arabic everywhere, no em dashes, no guarantees, no certification claims', () => {
  const promise = /zero downtime|no downtime|without downtime|no data loss|never lost|nothing is lost|never los|instant(ly)?\b|within seconds|in seconds|guarantee|always available|always on\b|100 ?%|fully compliant|ensures? compliance|certif|eliminates? (the )?risk|immune|unhackable|impossible to/i;
  const claim = /everpure('s)? (provides|delivers|offers|runs|makes|decides|trains)( the)? (application|applications|ai model|ai models|model|models|llm|decision|decisions)/i;
  for (const [id, c] of Object.entries(CONTENT)) {
    assert.deepStrictEqual(bilingual(c, id), [], `${id}: Arabic missing`);
    const all = texts(c);
    assert.deepStrictEqual(all.filter(t => t.includes('—')), [], `${id}: em dash`);
    const own = texts({ ...c, sources: null });
    assert.deepStrictEqual(own.filter(t => promise.test(t)), [], `${id}: unsupported promise`);
    assert.deepStrictEqual(own.filter(t => claim.test(t)), [], `${id}: Everpure is the data infrastructure only`);
  }
  assert.deepStrictEqual(texts(D.paths).filter(t => /certif/i.test(t)), []);
});

test('the page loads the learning files in order', () => {
  const html = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  const order = ['data/learning.js', ...D.paths.map(p => `data/path-${p.id}.js`), 'flow.js', 'industry.js', 'learning.js', 'app.js'].map(f => html.indexOf(`src="${f}"`));
  assert.ok(order.every(i => i > 0), 'all scripts present');
  assert.deepStrictEqual([...order].sort((a, b) => a - b), order);
  assert.ok(html.indexOf('learning.css') > html.indexOf('industry.css'));
});
