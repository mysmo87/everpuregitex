'use strict';
/* =====================================================================
   COPILOT KNOWLEDGE: a search index over the experience's own content files

   The single source of truth is public/data/: the industry catalogue and product glossary
   (industries.js), the eight industry files (use cases, architecture scenarios, customer
   stories, outlook), and the learning catalogue and four path files. Nothing is copied: the
   index is built from those files when the server starts.

   Each document carries:
     ref    a stable id the copilot can cite and turn into a navigation card
            (ind:<id>, uc:<industry>/<useCase>, arch:<id>, story:<industry>/<story>,
             path:<id>, mod:<path>/<n>, scn:<path>)
     type   what kind of content it is (proposed use case, documented story, illustrative
            scenario, learning module ...), so answers can say so
     text   the compact English text given to the model as grounding
     nav    where the card opens in the experience (validated against these ids)
     sources official or published pages backing the content

   Retrieval is lightweight keyword ranking (BM25) over English and Arabic text, boosted by
   what the visitor is looking at. No vector database: about 230 documents do not need one.
   ===================================================================== */
const path = require('path');

const STOP = new Set(('a an and are as at be but by can do does for from has have how i if in into is it its me my of on or our so that the their them then there these they this to us was we what when where which who why will with you your about tell more show give explain help want would like please need know any some all also just'
  + ' في من على إلى عن مع هذا هذه ذلك التي الذي ما ماذا كيف هل أن إن او أو ثم كل بعض لي لنا هو هي هم انا أنا نحن').split(' '));

/* lower case, Arabic letters normalised, product names kept whole ("FlashArray//X" gives flasharray, x) */
function normalise(s) {
  return String(s || '').toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '') // Arabic diacritics and tatweel
    .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[’‘`]/g, "'");
}
function tokens(s) {
  const out = [];
  for (let w of normalise(s).split(/[^\p{L}\p{N}]+/u)) {
    if (!w || STOP.has(w)) continue;
    if (/^\p{Script=Arabic}+$/u.test(w)) { if (w.length > 4 && w.startsWith('ال')) w = w.slice(2); if (w.length > 3 && /^(و|ب|ل|ف)ال/.test(w)) w = w.slice(3); }
    else if (w.length > 4 && w.endsWith('ies')) w = w.slice(0, -3) + 'y';
    else if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1);
    if (w.length < 2 && !/\d/.test(w)) continue;
    out.push(w);
  }
  return out;
}

const en = o => (o == null ? '' : typeof o === 'string' ? o : o.en || '');
const ar = o => (o == null ? '' : typeof o === 'string' ? '' : o.ar || '');
const both = o => ({ en: en(o), ar: ar(o) || en(o) });
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
/* every `src` id used anywhere inside an item */
function srcIds(node, out = new Set()) {
  if (Array.isArray(node)) node.forEach(x => srcIds(x, out));
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) {
    if ((k === 'src' || k === 'source') && typeof v === 'string') out.add(v);
    else if (k === 'src' && Array.isArray(v)) v.forEach(x => typeof x === 'string' && out.add(x));
    else srcIds(v, out);
  }
  return out;
}
const sourceList = (ids, sources) => [...ids].map(id => sources && sources[id]).filter(s => s && /^https:\/\//.test(s.url))
  .map(s => ({ title: both(s.title), publisher: both(s.publisher), url: s.url }));

function buildIndex(publicDir) {
  const data = f => require(path.resolve(publicDir, 'data', f));
  const CAT = data('industries.js'), LEARN = data('learning.js');
  const P = CAT.products, pname = id => (P[id] ? en(P[id].name) : id);
  const docs = [];
  const add = d => { d.ar = d.ar || ''; docs.push(d); };

  for (const m of CAT.industries) {
    let c; try { c = data(`industry-${m.id}.js`); } catch { continue; }
    const S = c.sources || {}, ind = both(m.title);
    add({ ref: `ind:${m.id}`, type: 'industry', title: ind, industry: m.id, nav: { type: 'industry', industry: m.id },
      text: [`Industry overview: ${ind.en}. ${en(m.tagline)}`, en(c.intro),
        'Key challenges: ' + c.challenges.key.map(k => `${en(k.title)} (${en(k.text)})`).join('; '),
        'Outlook: ' + ['near', 'mid', 'long'].map(h => `${h} term: ${en(c.horizons[h])}`).join(' '),
        'Use cases: ' + c.useCases.map(u => en(u.title)).join('; ')].join('\n'),
      ar: [ar(m.title), ar(m.tagline), ar(c.intro), ...c.challenges.key.map(k => ar(k.title))].join(' '),
      sources: [] });
    for (const u of c.useCases) add({ ref: `uc:${m.id}/${u.id}`, type: 'proposed', title: both(u.title), industry: m.id, nav: { type: 'usecase', industry: m.id, useCase: u.id },
      text: [`Proposed use case in ${ind.en}: ${en(u.title)}. ${en(u.summary)}`, `Challenge: ${en(u.challenge)}`,
        'Requirements: ' + (u.requirements || []).map(en).join('; '),
        'Everpure technology fit: ' + (u.fit || []).map(f => `${pname(f.p)}${f.add ? ' (addition for technical review)' : ''}: ${en(f.how)}`).join(' '),
        u.extensions && u.extensions.length ? 'Optional extensions: ' + u.extensions.map(f => `${pname(f.p)}: ${en(f.how)}`).join(' ') : '',
        'Expected value: ' + (u.value || []).map(en).join('; '), u.note ? 'Note: ' + en(u.note) : ''].filter(Boolean).join('\n'),
      ar: [ar(u.title), ar(u.summary), ar(u.challenge), ...(u.requirements || []).map(ar)].join(' '),
      products: u.products || [], sources: sourceList(srcIds(u), S) });
    const A = c.architecture;
    if (A) add({ ref: `arch:${m.id}`, type: 'illustrative', title: both(A.title), industry: m.id, nav: { type: 'architecture', industry: m.id },
      text: [`Illustrative interactive architecture for ${ind.en}: ${en(A.title)}. ${en(A.scenario)}`,
        'Components: ' + A.nodes.map(n => `${en(n.name)} [${n.kind}${n.products ? ': ' + n.products.map(pname).join(', ') : ''}]: ${en(n.role)}`).join(' '),
        'Steps: ' + A.steps.map((s, i) => `${i + 1}. ${en(s.title)}: ${en(s.text)}`).join(' '),
        `Limitations: ${en(A.limitations)}`].join('\n'),
      ar: [ar(A.title), ar(A.scenario), ...A.nodes.map(n => ar(n.name)), ...A.steps.map(s => ar(s.title))].join(' '), sources: [] });
    for (const s of c.stories || []) add({ ref: `story:${m.id}/${s.id}`, type: 'documented', title: both(s.title), industry: m.id, nav: { type: 'story', industry: m.id, story: s.id },
      text: [`Documented customer story (${s.scope === 'adjacent' ? 'adjacent field, not a deployment in this industry' : 'this industry'}${s.date ? ', published ' + s.date : ''}): ${en(s.title)}.`,
        `Customer: ${en(s.customer)}, ${en(s.region)}.`, `Challenge: ${en(s.challenge)}`, `Solution: ${en(s.solution)}`,
        `Products named: ${en(s.productsNote) || (s.products || []).map(pname).join(', ')}`,
        'Published results (quote exactly): ' + (s.results || []).map(r => `"${en(r)}"`).join('; '),
        `Relevance: ${en(s.relevance)}`].join('\n'),
      ar: [ar(s.title), ar(s.customer), ar(s.challenge), ar(s.solution)].join(' '),
      products: s.products || [], sources: sourceList(srcIds(s), S) });
  }

  for (const p of LEARN.paths) {
    let c; try { c = data(`path-${p.id}.js`); } catch { continue; }
    const S = c.sources || {}, t = both(p.title);
    add({ ref: `path:${p.id}`, type: 'learning', title: t, path: p.id, nav: { type: 'path', path: p.id },
      text: [`Learning path: ${t.en}. ${en(p.tagline)} ${en(c.intro)}`, 'Objectives: ' + c.objectives.map(en).join('; '),
        'Modules: ' + c.modules.map((x, i) => `${i + 1}. ${en(x.title)}`).join('; ')].join('\n'),
      ar: [ar(p.title), ar(p.tagline), ar(c.intro)].join(' '), sources: sourceList(new Set(c.resources || []), S) });
    c.modules.forEach((x, i) => add({ ref: `mod:${p.id}/${i + 1}`, type: 'module', title: both(x.title), path: p.id, module: x.id, nav: { type: 'module', path: p.id, section: 'm' + i },
      text: [`Learning module ${i + 1} of the ${t.en} path: ${en(x.title)}. ${en(x.lead)}`,
        x.visual.items.map(it => `${en(it.label)}: ${en(it.text)}${it.facts ? ' (' + it.facts.map(en).join('; ') + ')' : ''}`).join(' '),
        'Key points: ' + x.points.map(en).join(' '), x.products && x.products.length ? 'Related: ' + x.products.map(pname).join(', ') : '',
        x.note ? 'Note: ' + en(x.note) : ''].filter(Boolean).join('\n'),
      ar: [ar(x.title), ar(x.lead), ...x.visual.items.map(it => ar(it.label)), ...x.points.map(ar)].join(' '),
      products: x.products || [], sources: sourceList(new Set(x.src || []), S) }));
    const A = c.scenario;
    add({ ref: `scn:${p.id}`, type: 'illustrative', title: both(A.title), path: p.id, nav: { type: 'scenario', path: p.id, section: 'scenario' },
      text: [`Illustrative learning scenario in the ${t.en} path: ${en(A.title)}. ${en(A.intro)}`,
        'Steps: ' + A.steps.map((s, i) => `${i + 1}. ${en(s.title)}: ${en(s.text)}`).join(' '), `Limitations: ${en(A.limitations)}`].join('\n'),
      ar: [ar(A.title), ar(A.intro), ...A.steps.map(s => ar(s.title))].join(' '), sources: [] });
  }

  /* glossary entries take part in search too (no page of their own) */
  for (const [id, x] of Object.entries(P)) add({ ref: `tech:${id}`, type: 'glossary', title: both(x.name), product: id, nav: null,
    text: `${en(x.name)} (${x.brand === 'other' ? 'not an Everpure product' : x.brand === 'portworx' ? 'Portworx by Everpure' : 'Everpure'}, ${x.level}): ${en(x.what)}`, ar: ar(x.what), sources: [] });

  /* BM25 statistics; titles count twice */
  for (const d of docs) {
    const t = [...tokens(en(d.title)), ...tokens(en(d.title)), ...tokens(d.title.ar), ...tokens(d.title.ar), ...tokens(d.text), ...tokens(d.ar)];
    d.len = t.length; d.tf = new Map(); t.forEach(w => d.tf.set(w, (d.tf.get(w) || 0) + 1));
  }
  const df = new Map(); docs.forEach(d => d.tf.forEach((_, w) => df.set(w, (df.get(w) || 0) + 1)));
  const avg = docs.reduce((n, d) => n + d.len, 0) / docs.length, N = docs.length;
  const idf = w => Math.log(1 + (N - (df.get(w) || 0) + 0.5) / ((df.get(w) || 0) + 0.5));
  const byRef = new Map(docs.map(d => [d.ref, d]));

  /* the visitor's page, checked against the content (titles come from the content, never from the browser) */
  function resolveContext(ctx) {
    if (!ctx || typeof ctx !== 'object') return null;
    const s = v => (typeof v === 'string' && /^[a-z0-9-]{1,60}$/.test(v) ? v : null);
    if (ctx.kind === 'learning') {
      const pathDoc = byRef.get(`path:${s(ctx.pathId)}`); if (!pathDoc) return null;
      const c = data(`path-${pathDoc.path}.js`), i = c.modules.findIndex(m => m.id === s(ctx.moduleId));
      const section = ['module', 'scenario', 'quiz', 'resources'].includes(ctx.section) ? ctx.section : 'module';
      return { kind: 'learning', path: pathDoc, module: i >= 0 ? byRef.get(`mod:${pathDoc.path}/${i + 1}`) : null, scenario: section === 'scenario' ? byRef.get(`scn:${pathDoc.path}`) : null, section };
    }
    const ind = byRef.get(`ind:${s(ctx.industryId)}`); if (!ind) return null;
    const tab = ['challenges', 'usecases', 'architecture', 'stories', 'outlook'].includes(ctx.tab) ? ctx.tab : 'challenges';
    return { kind: 'industry', industry: ind, useCase: byRef.get(`uc:${ind.industry}/${s(ctx.useCaseId)}`) || null, architecture: tab === 'architecture' ? byRef.get(`arch:${ind.industry}`) : null, tab };
  }

  /* the most relevant documents for a question, the visitor's page first */
  function search(query, { context = null, previous = '', limit = 7, budget = 16000 } = {}) {
    const q = new Map(); tokens(query).forEach(w => q.set(w, (q.get(w) || 0) + 1)); tokens(previous).forEach(w => q.set(w, (q.get(w) || 0) + 0.4));
    const pinned = [];
    if (context) for (const k of ['useCase', 'architecture', 'module', 'scenario', 'industry', 'path']) if (context[k]) pinned.push(context[k]);
    const near = d => context && ((context.industry && d.industry === context.industry.industry) || (context.path && d.path === context.path.path));
    const scored = docs.map(d => {
      let s = 0;
      q.forEach((qf, w) => { const f = d.tf.get(w); if (f) s += qf * idf(w) * (f * 2.2) / (f + 1.2 * (0.25 + 0.75 * d.len / avg)); });
      if (s && near(d)) s *= 1.5;
      if (d.type === 'glossary') s *= 0.6;
      return [d, s];
    }).filter(([d, s]) => s > 0 && !pinned.includes(d)).sort((a, b) => b[1] - a[1]);
    const out = [...pinned.slice(0, 2)]; let used = out.reduce((n, d) => n + d.text.length, 0);
    for (const [d] of scored) { if (out.length >= limit) break; if (used + d.text.length > budget) continue; out.push(d); used += d.text.length; }
    return out;
  }

  /* a compact catalogue and glossary for the system prompt (stable, so it can be cached) */
  const catalogue = [
    'INDUSTRIES (ref, title, use case refs):',
    ...CAT.industries.filter(m => byRef.has(`ind:${m.id}`)).map(m => `- ind:${m.id} ${en(m.title)} | arch:${m.id} | use cases: ` + docs.filter(d => d.type === 'proposed' && d.industry === m.id).map(d => `${d.ref.split('/')[1]} ${d.title.en}`).join('; ')),
    'LEARNING PATHS (ref, title, module refs):',
    ...LEARN.paths.filter(p => byRef.has(`path:${p.id}`)).map(p => `- path:${p.id} ${en(p.title)} | scn:${p.id} | ` + docs.filter(d => d.type === 'module' && d.path === p.id).map(d => `${d.ref} ${d.title.en}`).join('; ')),
    'TECHNOLOGY GLOSSARY (official names; "not an Everpure product" marks third-party categories):',
    ...docs.filter(d => d.type === 'glossary').map(d => '- ' + d.text)
  ].join('\n');

  return { docs, byRef, search, resolveContext, catalogue, products: P, tokens, get: ref => byRef.get(ref) || null };
}

module.exports = { buildIndex, tokens, normalise, clip };
