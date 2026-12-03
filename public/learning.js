'use strict';
/* =====================================================================
   EVERPURE EXPERIENCE: LEARNING PATHS TEMPLATE (paths page + path pages)

   One data-driven template for the four learning paths. It reuses the industry pages'
   building blocks: the hero, the horizontal path switcher, sticky section navigation, the
   shared workflow engine (flow.js) for each path's interactive scenario, product chips from
   the industry catalogue, and the source modal with a QR code.

   A path has four modules (each a short visual explanation), one illustrative scenario, a
   three-question knowledge check and official resources. Visitors can open any section in
   any order. Progress is kept for the session only and cleared by the kiosk reset.

   Content: data/learning.js (catalogue, interface strings) and one data/path-<id>.js per path
   (EP_PATH_CONTENT). Uses flow.js and app.js helpers at run time only: esc, ic, iconOrSpark,
   I18N, REDUCED, openModal, state, askWithContext, setCopilotContext.
   ===================================================================== */
(function () {
  const D = window.EP_LEARNING, C = window.EP_PATH_CONTENT || {}, CAT = window.EP_INDUSTRIES;
  const F = () => window.EP_FLOW;
  const fresh = () => ({ id: null, sec: 'm0', vi: {} });
  let S = fresh(), bound = null, flow = null;
  /* session progress: per path, the sections seen and the answers given */
  let P = {};
  const prog = id => (P[id] = P[id] || { seen: new Set(), answers: {} });

  const ar = () => I18N.lang === 'ar';
  const L = o => (o == null ? '' : typeof o === 'string' ? o : (ar() ? (o.ar || o.en) : o.en));
  const U = k => L(D.ui[k]);
  const fill = (s, p) => s.replace(/\{(\w+)\}/g, (_, k) => (k in p ? p[k] : '{' + k + '}'));
  const reduced = () => (typeof REDUCED !== 'undefined' && REDUCED);
  const icon = (n, cls) => F().icon(n, cls);
  const meta = id => D.paths.find(p => p.id === id);
  const content = id => C[id] || null;
  const rtl = () => document.documentElement.dir === 'rtl';
  const num = n => String(n).padStart(2, '0');
  const MONTHS = { en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] };
  const fmtDate = d => { const [y, m, day] = String(d).split('-').map(Number), M = MONTHS[ar() ? 'ar' : 'en']; return !m ? String(y) : day ? `${day} ${M[m - 1]} ${y}` : `${M[m - 1]} ${y}`; };
  const prodChip = id => { const p = CAT && CAT.products[id]; if (!p) return ''; const other = p.brand === 'other';
    return `<span class="ix-prod b-${p.brand}"${other ? '' : ' lang="en" dir="ltr"'}>${esc(L(p.name))}${p.brand === 'portworx' ? '<small>by Everpure</small>' : ''}</span>`; };

  /* the sections of a path, in order: four modules, the scenario, the knowledge check, the resources */
  const sections = c => [...c.modules.map((_, i) => 'm' + i), 'scenario', 'quiz', 'resources'];
  const SEC_ICON = { scenario: 'hub', quiz: 'quiz', resources: 'book' };
  const secLabel = (c, s) => (s[0] === 'm' && s !== 'm' ? L(c.modules[+s.slice(1)].title) : U(s));
  /* progress counts the four modules, the scenario played to its last step and the three answers */
  function progress(id) {
    const c = content(id); if (!c) return 0;
    const p = prog(id), total = c.modules.length + 1 + c.quiz.length;
    const done = c.modules.filter((_, i) => p.seen.has('m' + i)).length + (p.seen.has('scenario-end') ? 1 : 0) + Object.keys(p.answers).length;
    return Math.round(done / total * 100);
  }
  const secDone = (id, s) => { const p = prog(id), c = content(id); return s === 'scenario' ? p.seen.has('scenario-end') : s === 'quiz' ? Object.keys(p.answers).length === c.quiz.length : p.seen.has(s); };
  const ring = (v, size = 'md') => { const r = 42, c = 2 * Math.PI * r; return `<span class="lp-ring ${size}" role="img" aria-label="${v}%"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="bg" cx="50" cy="50" r="${r}"/><circle class="fg" cx="50" cy="50" r="${r}" style="stroke-dasharray:${c.toFixed(1)};stroke-dashoffset:${(c * (1 - v / 100)).toFixed(1)}"/></svg><b>${v}<small>%</small></b></span>`; };

  /* ------------------------------------------------------------------ the four path motifs (a short entrance, then still) */
  const MOTIF = {
    layers: `<svg viewBox="0 0 220 120" aria-hidden="true"><g class="mo-l" style="--d:0"><path d="M110 22 182 48 110 74 38 48z"/></g><g class="mo-l" style="--d:1"><path d="M38 62 110 88 182 62"/></g><g class="mo-l" style="--d:2"><path d="M38 76 110 102 182 76"/></g></svg>`,
    pipeline: `<svg viewBox="0 0 220 120" aria-hidden="true"><path class="mo-path" d="M20 60 H200"/>${[30, 80, 130, 180].map((x, i) => `<g class="mo-n" style="--d:${i}"><rect x="${x - 16}" y="44" width="32" height="32" rx="8"/></g>`).join('')}<circle class="mo-dot" cx="20" cy="60" r="5"/></svg>`,
    pods: `<svg viewBox="0 0 220 120" aria-hidden="true">${[[70, 40], [110, 40], [150, 40], [90, 74], [130, 74]].map(([x, y], i) => `<g class="mo-n" style="--d:${i}"><path d="M${x} ${y - 18} l16 9 v18 l-16 9 l-16 -9 v-18z"/></g>`).join('')}<path class="mo-path" d="M40 106 H180"/></svg>`,
    shield: `<svg viewBox="0 0 220 120" aria-hidden="true"><g class="mo-n" style="--d:0"><path d="M110 14 146 27 V56 C146 80 130 96 110 104 C90 96 74 80 74 56 V27z"/></g><path class="mo-path" d="M96 58 l10 10 l20 -22"/><g class="mo-l" style="--d:1"><circle cx="40" cy="60" r="10"/></g><g class="mo-l" style="--d:2"><circle cx="180" cy="60" r="10"/></g></svg>`
  };

  /* ------------------------------------------------------------------ paths page */
  function hubHTML() {
    return `<div class="xp lp-hub">
      <header class="xp-head"><p class="xp-kicker">${esc(U('kicker'))}<b aria-hidden="true"></b></p><h2>${esc(U('hubTitle'))}</h2><p>${esc(U('hubText'))}</p></header>
      <div class="lp-grid">${D.paths.map((m, i) => { const c = content(m.id), v = c ? progress(m.id) : 0; return `
        <button class="lp-card mo-${m.motif}" data-lp-open="${m.id}" style="--acc:${m.accent};--i:${i}">
          <span class="lp-card-top"><span class="lp-card-num">${m.num}</span>${v ? ring(v, 'sm') : ''}</span>
          <span class="lp-motif">${MOTIF[m.motif]}</span>
          <span class="lp-card-ic">${icon(m.icon)}</span>
          <span class="lp-card-title">${esc(L(m.title))}</span>
          <span class="lp-card-text">${esc(L(m.tagline))}</span>
          ${m.endorsedBy ? `<span class="lp-endorse">${prodChip('portworx')}</span>` : ''}
          <span class="lp-card-mods">${c ? c.modules.map((x, k) => `<span class="${prog(m.id).seen.has('m' + k) ? 'on' : ''}"><b>${num(k + 1)}</b>${esc(L(x.title))}</span>`).join('') : ''}</span>
          <span class="lp-card-foot"><span>${icon('clock')} ${esc(fill(U('minutes'), { a: m.minutes[0], b: m.minutes[1] }))}</span><span>${esc(fill(U('modulesN'), { n: c ? c.modules.length : 4 }))}</span><span class="lp-card-go">${esc(U(v ? 'continue' : 'start'))} ${ic('arrow')}</span></span>
        </button>`; }).join('')}</div>
      <p class="ix-note lp-cert">${ic('info')}<span>${esc(U('notCert'))}</span></p>
    </div>`;
  }

  /* ------------------------------------------------------------------ path page */
  function pageHTML(m, c) {
    const v = progress(m.id), secs = sections(c);
    return `<div class="xp lp-page" style="--acc:${m.accent}">
      <nav class="ix-top" aria-label="${esc(U('paths'))}">
        <button class="ix-back" data-lp-hub>${ic('arrow')}<span>${esc(U('allPaths'))}</span></button>
        <div class="ix-switch">${D.paths.map(o => `<button class="ix-sw${o.id === m.id ? ' on' : ''}" data-lp-open="${o.id}" style="--acc:${o.accent}"${o.id === m.id ? ' aria-current="page"' : ''}><b>${o.num}</b><span>${esc(L(o.title))}</span></button>`).join('')}</div>
      </nav>
      <header class="lp-hero mo-${m.motif}">
        <div class="lp-hero-copy">
          <p class="ix-hero-kicker"><b>${m.num}</b>${esc(U('hubTitle'))}</p>
          <h2>${esc(L(m.title))}</h2>
          <p class="lp-intro">${esc(L(c.intro))}</p>
          <p class="lp-meta"><span>${icon('clock')} ${esc(fill(U('minutes'), { a: m.minutes[0], b: m.minutes[1] }))}</span><span>${icon('grid')} ${esc(fill(U('modulesN'), { n: c.modules.length }))}</span>${m.endorsedBy ? prodChip('portworx') : ''}</p>
        </div>
        <section class="lp-obj"><h3>${icon('target')} ${esc(U('objectives'))}</h3><ul>${c.objectives.map((o, i) => `<li style="--i:${i}">${ic('check')}<span>${esc(L(o))}</span></li>`).join('')}</ul></section>
        <section class="lp-prog">${ring(v, 'lg')}<div><h3>${esc(U('progress'))}</h3><p>${esc(U('progressNote'))}</p></div></section>
        <span class="lp-hero-motif" aria-hidden="true">${MOTIF[m.motif]}</span>
      </header>
      <div class="ix-tabs lp-tabs" role="tablist" aria-label="${esc(U('sections'))}">${secs.map(s => tabHTML(m, c, s)).join('')}</div>
      <section class="lp-panel" id="lpPanel" role="tabpanel" aria-labelledby="lpt-${S.sec}">${panelHTML(m, c)}</section>
      <p class="ix-note lp-cert">${ic('info')}<span>${esc(U('notCert'))}</span></p>
    </div>`;
  }
  function tabHTML(m, c, s) {
    const on = S.sec === s, isMod = s[0] === 'm', done = secDone(m.id, s);
    return `<button class="ix-tab lp-tab${on ? ' on' : ''}${done ? ' done' : ''}" role="tab" id="lpt-${s}" aria-controls="lpPanel" aria-selected="${on}" data-lp-sec="${s}">
      ${isMod ? `<b class="lp-tab-n">${num(+s.slice(1) + 1)}</b>` : icon(SEC_ICON[s])}<span>${esc(isMod ? L(c.modules[+s.slice(1)].title) : U(s))}</span>${done ? `<i class="lp-tick">${ic('check')}</i>` : ''}</button>`;
  }
  const panelHTML = (m, c) => (S.sec[0] === 'm' ? moduleHTML(m, c, +S.sec.slice(1)) : { scenario: scenarioHTML, quiz: quizHTML, resources: resourcesHTML }[S.sec](m, c)) + pagerHTML(m, c);

  /* the previous / next section, and the copilot */
  function pagerHTML(m, c) {
    const secs = sections(c), i = secs.indexOf(S.sec), prev = secs[i - 1], next = secs[i + 1];
    const nextPath = !next && D.paths[(D.paths.indexOf(m) + 1) % D.paths.length];
    return `<footer class="lp-pager">
      ${prev ? `<button class="ix-nav prev" data-lp-sec="${prev}">${icon('prev')}<span><small>${esc(U('prevItem'))}</small>${esc(secLabel(c, prev))}</span></button>` : '<span></span>'}
      <button class="btn btn-ghost btn-sm" data-lp-ask>${iconOrSpark('aispark')} ${esc(U('askCopilot'))}</button>
      ${next ? `<button class="ix-nav next" data-lp-sec="${next}"><span><small>${esc(U('nextItem'))}</small>${esc(secLabel(c, next))}</span>${icon('next')}</button>`
        : `<button class="ix-nav next" data-lp-open="${nextPath.id}"><span><small>${esc(U('nextPath'))}</small>${esc(L(nextPath.title))}</span>${icon('next')}</button>`}
    </footer>`;
  }

  /* --- modules: a short lead, an interactive visual and three key points */
  function moduleHTML(m, c, i) {
    const x = c.modules[i];
    return `<article class="lp-mod">
      <header class="lp-mod-head"><span class="lp-mod-n">${esc(fill(U('module'), { n: num(i + 1) }))}</span><span class="lp-mod-min">${icon('clock')} ${esc(fill(U('minute'), { n: x.minutes }))}</span>
        <h3>${esc(L(x.title))}</h3><p>${esc(L(x.lead))}</p></header>
      <div class="lp-mod-body">
        <section class="lp-visual">${visualHTML(x.visual, 'm' + i)}</section>
        <aside class="lp-points"><h4>${icon('spark')} ${esc(U('keyPoints'))}</h4><ol>${x.points.map((p, k) => `<li style="--i:${k}"><b>${k + 1}</b><span>${esc(L(p))}</span></li>`).join('')}</ol>
          ${x.products && x.products.length ? `<h4>${icon('layers')} ${esc(U('related'))}</h4><p class="ix-prods">${x.products.map(prodChip).join('')}</p>` : ''}
          ${x.note ? `<p class="ix-note">${ic('info')}<span>${esc(L(x.note))}</span></p>` : ''}
          ${x.src && x.src.length ? `<p class="lp-srcs"><small>${esc(U('sourcesUsed'))}</small>${x.src.map(id => srcBtn(c, id)).join('')}</p>` : ''}
        </aside>
      </div>
    </article>`;
  }
  /* each visual is a set of parts the visitor can tap; the chosen part's explanation shows underneath */
  function visualHTML(v, key) {
    const items = v.items, sel = Math.min(S.vi[key] || 0, items.length - 1), cur = items[sel];
    const part = (it, k, cls = '') => `<button class="lp-vi t-${it.tone || 'plain'}${k === sel ? ' on' : ''} ${cls}" data-lp-vi="${k}" aria-pressed="${k === sel}" style="--k:${k}">
        <span class="lp-vi-ic">${icon(it.icon)}</span><span class="lp-vi-txt"><b>${esc(L(it.label))}</b>${it.tag ? `<small>${esc(L(it.tag))}</small>` : ''}</span></button>`;
    let body;
    if (v.type === 'timeline') body = `<div class="lp-v-timeline"><i class="lp-axis"></i>${items.map((it, k) => part(it, k)).join('')}</div>`;
    else if (v.type === 'chain') body = `<div class="lp-v-chain">${items.map((it, k) => `${k ? `<span class="lp-arrow" style="--k:${k}">${icon(rtl() ? 'prev' : 'next')}</span>` : ''}${part(it, k)}`).join('')}</div>`;
    else if (v.type === 'stack') body = `<div class="lp-v-stack">${items.map((it, k) => part(it, k)).join('')}</div>`;
    else if (v.type === 'split') { const h = Math.ceil(items.length / 2); body = `<div class="lp-v-split"><div><h5>${esc(L(v.left))}</h5>${items.slice(0, h).map((it, k) => part(it, k)).join('')}</div><span class="lp-vs">${icon(rtl() ? 'prev' : 'next')}</span><div><h5>${esc(L(v.right))}</h5>${items.slice(h).map((it, k) => part(it, k + h)).join('')}</div></div>`; }
    else if (v.type === 'compare') body = `<div class="lp-v-compare" style="--n:${items.length}">${items.map((it, k) => `<div class="lp-col${k === sel ? ' on' : ''}">${part(it, k)}<ul>${(it.facts || []).map(f => `<li>${esc(L(f))}</li>`).join('')}</ul></div>`).join('')}</div>`;
    else body = `<div class="lp-v-cards" style="--n:${items.length}">${items.map((it, k) => part(it, k)).join('')}</div>`;
    return `<p class="lp-v-hint">${icon('search')} ${esc(U('tapToExplore'))}</p>${body}
      <div class="lp-vdetail t-${cur.tone || 'plain'}" aria-live="polite"><span class="lp-vi-ic">${icon(cur.icon)}</span><div><h5>${esc(L(cur.label))}</h5><p>${esc(L(cur.text))}</p></div></div>
      ${v.caption ? `<p class="lp-v-cap">${esc(L(v.caption))}</p>` : ''}`;
  }

  /* --- the flagship scenario: the shared workflow engine */
  const flowText = () => ({ step: U('step'), play: U('play'), pause: U('pause'), prev: U('prev'), next: U('next'), restart: U('restart'), noFlow: U('noFlow') });
  function legendHTML(A) {
    const kinds = ['source', 'app', 'compute', 'everpure', 'portworx', 'protect', 'human', 'risk'].filter(k => A.nodes.some(n => n.kind === k));
    return `<p class="ix-pick">${esc(U('selectNode'))}</p><div class="ix-legend-box"><small>${esc(U('legend'))}</small>${kinds.map(k => `<span class="lg k-${k}"><i></i>${esc(L(D.ui.layer[k]))}</span>`).join('')}</div>`;
  }
  function nodeDetailHTML(A, id) {
    const n = A.nodes.find(x => x.id === id); if (!n) return legendHTML(A);
    const ours = ['everpure', 'portworx', 'protect'].includes(n.kind);
    return `<div class="ix-ncard k-${n.kind}"><span class="ix-ncard-ic">${icon(n.icon)}</span><small>${esc(L(D.ui.layer[n.kind]))}</small><h4>${esc(L(n.name))}</h4>
      <h5>${esc(U('role'))}</h5><p>${esc(L(n.role))}</p>
      ${ours && n.products ? `<h5>${esc(U('products'))}</h5><p class="ix-prods">${n.products.map(prodChip).join('')}</p>` : ''}
      ${['app', 'compute', 'source'].includes(n.kind) ? `<p class="ix-not">${ic('info')}${esc(U('notEverpure'))}</p>` : ''}</div>`;
  }
  const flowOpts = (m, A) => ({ L, t: flowText(), chips: !!A.chips, detailHTML: id => nodeDetailHTML(A, id), isActive: () => typeof state !== 'undefined' && state.view === 'learning' && S.sec === 'scenario',
    onStep: k => { if (k === A.steps.length - 1 && !prog(m.id).seen.has('scenario-end')) { prog(m.id).seen.add('scenario-end'); refreshProgress(); } } });
  function scenarioHTML(m, c) {
    const A = c.scenario;
    return `<div class="ix-ad-head lp-sc-head">
        <div><h3>${icon('hub')} ${esc(L(A.title))}</h3><p>${esc(L(A.intro))}</p></div>
        <span class="ix-kind k-illustrative">${esc(U('illustrative'))}</span>
      </div>
      ${F().html(A, { ...flowOpts(m, A), step: 0 })}
      <div class="ix-limits"><h4>${ic('alert')} ${esc(U('limitations'))}</h4><p>${esc(L(A.limitations))}</p></div>
      <p class="ix-note">${ic('info')}<span>${esc(U('scenarioNote'))}</span></p>`;
  }
  function mountFlow() {
    if (flow) { flow.destroy(); flow = null; }
    const m = meta(S.id), c = m && content(m.id), p = bound && bound.querySelector('#lpPanel');
    if (c && p && S.sec === 'scenario') flow = F().mount(p, c.scenario, flowOpts(m, c.scenario));
  }

  /* --- knowledge check: immediate feedback, nothing recorded beyond the session */
  function quizHTML(m, c) {
    const A = prog(m.id).answers, n = Object.keys(A).length, ok = c.quiz.filter((q, i) => A[i] === q.answer).length;
    return `<div class="ix-lead-row"><p class="ix-lead">${esc(U('quizLead'))}</p>${n === c.quiz.length ? `<span class="lp-score">${icon('trophy')} ${esc(fill(U('score'), { n: ok, t: c.quiz.length }))}</span>` : ''}</div>
      <div class="lp-quiz">${c.quiz.map((q, i) => { const a = A[i], answered = a != null; return `
        <article class="lp-q${answered ? (a === q.answer ? ' right' : ' wrong') : ''}" style="--i:${i}">
          <small>${esc(fill(U('question'), { n: i + 1, t: c.quiz.length }))}</small><h4>${esc(L(q.q))}</h4>
          <div class="lp-opts" role="group">${q.options.map((o, k) => `<button class="lp-opt${answered && k === q.answer ? ' correct' : ''}${answered && k === a && a !== q.answer ? ' chosen' : ''}" data-lp-ans="${i}:${k}"${answered ? ' disabled' : ''}><b>${'ABCD'[k]}</b><span>${esc(L(o))}</span>${answered && k === q.answer ? ic('check') : answered && k === a ? ic('close') : ''}</button>`).join('')}</div>
          ${answered ? `<div class="lp-explain" aria-live="polite"><b>${esc(U(a === q.answer ? 'correct' : 'notQuite'))}</b><p>${esc(L(q.explain))}</p></div>` : ''}
        </article>`; }).join('')}</div>
      <p class="ix-note">${ic('info')}<span>${esc(U('quizNote'))}</span>${n ? ` <button class="lp-retry" data-lp-retry>${ic('reset')} ${esc(U('tryAgain'))}</button>` : ''}</p>
      ${progress(m.id) === 100 ? `<p class="lp-done">${icon('trophy')} ${esc(U('pathDone'))}</p>` : ''}`;
  }

  /* --- resources: official pages, each with a QR code to take away */
  const srcBtn = (c, id) => { const s = c.sources[id]; return s ? `<button class="ix-src lp-src" data-lp-src="${esc(id)}" title="${esc(L(s.title))}">${icon('link')}<span>${esc(L(s.title))}</span></button>` : ''; };
  function resourcesHTML(m, c) {
    return `<div class="ix-lead-row"><p class="ix-lead">${esc(U('resourcesLead'))}</p></div>
      <div class="lp-res">${c.resources.map((id, i) => { const s = c.sources[id]; return `
        <button class="lp-r" data-lp-src="${esc(id)}" style="--i:${i}">
          <span class="lp-r-type">${esc(L(D.ui.resType[s.type] || D.ui.resType.docs))}</span>
          <b>${esc(L(s.title))}</b><span class="lp-r-what">${esc(L(s.about))}</span>
          <span class="lp-r-foot"><span dir="ltr">${esc(s.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</span>${ic('ext')}</span>
        </button>`; }).join('')}</div>`;
  }
  function openSource(id) {
    const c = content(S.id), s = c && c.sources[id]; if (!s) return;
    openModal({ icon: 'globe', title: L(s.title), tag: `<span class="ix-kind k-source">${esc(U('source'))}</span>`, body: `
      <div class="ix-srcmodal"><section><dl class="ix-kv"><dt>${esc(U('publisher'))}</dt><dd>${esc(L(s.publisher))}</dd></dl>
        ${s.about ? `<p>${esc(L(s.about))}</p>` : ''}
        <p class="ix-check">${ic('check')} ${esc(fill(U('checked'), { d: fmtDate(s.checked) }))}</p>
        <p class="ix-url" dir="ltr">${esc(s.url.replace(/^https?:\/\//, ''))}</p>
        <a class="btn btn-ghost btn-sm" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${ic('ext')} ${esc(U('openPage'))}</a></section>
      <div class="ix-qr"><canvas id="lpQr" width="300" height="300" aria-label="${esc(s.url)}"></canvas><small>${esc(U('scanToOpen'))}</small></div></div>` });
    const cv = document.getElementById('lpQr');
    try { const x = cv.getContext('2d'); x.fillStyle = '#FFF5E3'; x.fillRect(0, 0, 300, 300); window.EP_QR.draw(x, window.EP_QR.encode(s.url), 0, 0, 300, '#0F0E0D'); }
    catch (e) { cv.parentNode.remove(); }
  }

  /* ------------------------------------------------------------------ behaviour */
  function bind(root) { if (bound !== root) { root.addEventListener('click', onClick); bound = root; } }
  function render(root) {
    if (!D) { root.innerHTML = ''; return; }
    bind(root);
    const m = meta(S.id), c = m && content(m.id);
    if (c) markSeen();
    root.innerHTML = c ? pageHTML(m, c) : hubHTML();
    requestAnimationFrame(() => root.querySelectorAll('.lp-hero, .lp-grid').forEach(n => n.classList.add('in')));
    mountFlow(); context();
  }
  function markSeen() { if (S.sec[0] === 'm') prog(S.id).seen.add(S.sec); }
  function rerenderPanel() {
    const m = meta(S.id), c = m && content(m.id), p = bound && bound.querySelector('#lpPanel'); if (!c || !p) return bound && render(bound);
    markSeen();
    p.innerHTML = panelHTML(m, c); p.setAttribute('aria-labelledby', 'lpt-' + S.sec);
    bound.querySelector('.lp-tabs').innerHTML = sections(c).map(s => tabHTML(m, c, s)).join('');
    refreshProgress(); mountFlow(); context();
  }
  function refreshProgress() {
    const el = bound && bound.querySelector('.lp-prog .lp-ring'); if (!el) return;
    el.outerHTML = ring(progress(S.id), 'lg');
    const c = content(S.id); bound.querySelectorAll('.lp-tab').forEach(t => { const d = secDone(S.id, t.dataset.lpSec); if (d && !t.classList.contains('done')) { t.classList.add('done'); t.insertAdjacentHTML('beforeend', `<i class="lp-tick">${ic('check')}</i>`); } });
  }
  /* the AI Copilot always knows which path and section the visitor is looking at */
  function current() {
    const m = meta(S.id), c = m && content(m.id); if (!c) return null;
    const mod = S.sec[0] === 'm' ? c.modules[+S.sec.slice(1)] : null;
    return { kind: 'learning', pathId: m.id, path: m.title, moduleId: mod ? mod.id : null, module: mod ? mod.title : null, section: S.sec[0] === 'm' ? 'module' : S.sec, sectionTitle: mod ? null : D.ui[S.sec] };
  }
  function context() { if (typeof setCopilotContext === 'function') setCopilotContext(current()); }

  function onClick(e) {
    const t = e.target.closest('[data-lp-open],[data-lp-hub],[data-lp-sec],[data-lp-vi],[data-lp-ans],[data-lp-retry],[data-lp-src],[data-lp-ask]');
    if (!t || !bound.contains(t)) return;
    const d = t.dataset;
    if ('lpSrc' in d) return openSource(d.lpSrc);
    if ('lpOpen' in d) { if (!content(d.lpOpen)) return; if (d.lpOpen !== S.id) S = { ...fresh(), id: d.lpOpen }; render(bound); scrollTop(); return; }
    if ('lpHub' in d) { S = fresh(); if (flow) { flow.destroy(); flow = null; } render(bound); scrollTop(); return; }
    if ('lpSec' in d) { S.sec = d.lpSec; rerenderPanel(); showPanel(); return; }
    if ('lpVi' in d) {
      const key = S.sec; S.vi[key] = +d.lpVi;
      const m = meta(S.id), c = content(S.id), v = bound.querySelector('.lp-visual');
      if (v) v.innerHTML = visualHTML(c.modules[+key.slice(1)].visual, key);
      return;
    }
    if ('lpAns' in d) { const [q, k] = d.lpAns.split(':').map(Number); prog(S.id).answers[q] = k; rerenderPanel(); return; }
    if ('lpRetry' in d) { prog(S.id).answers = {}; rerenderPanel(); return; }
    if ('lpAsk' in d) { if (typeof askWithContext === 'function') askWithContext(current()); }
  }
  function showPanel() {
    const tabs = bound && bound.querySelector('.lp-tabs'); if (!tabs) return;
    if (tabs.getBoundingClientRect().top > window.innerHeight * .35 || tabs.getBoundingClientRect().top < 0) tabs.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
  }
  function scrollTop() { const sc = bound && bound.closest('.view-scroll'); if (sc) sc.scrollTop = 0; }

  window.EP_LEARN = {
    render, current,
    open: id => { if (content(id)) S = { ...fresh(), id }; },
    /* a deep link from the AI Copilot: a path and a section (m0..m3, scenario, quiz, resources) */
    goto: ({ id, sec = 'm0' }) => { const c = content(id); if (!c || !sections(c).includes(sec)) return false; S = { ...fresh(), id, sec }; if (sec[0] === 'm') prog(id).seen.add(sec); return true; },
    focus: () => { const t = bound && bound.querySelector('.lp-tabs'); if (t && S.sec !== 'm0') setTimeout(() => t.scrollIntoView({ block: 'start', behavior: 'auto' }), 60); },
    /* back to the paths page; `all` also clears the session progress (kiosk reset) */
    reset: all => { S = fresh(); if (flow) { flow.destroy(); flow = null; } if (all) P = {}; },
    progress,
    ready: () => D.paths.filter(m => content(m.id)).map(m => m.id)
  };
})();
