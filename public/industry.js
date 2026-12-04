'use strict';
/* =====================================================================
   EVERPURE EXPERIENCE: INDUSTRY TEMPLATE (selection page + industry pages)

   One data-driven template for every industry. It reuses the interaction patterns of the
   earlier kiosk industry pages (hero with photography and compact infographics, horizontal
   industry navigation, tabs, expandable cards, a step-by-step animated diagram with play,
   pause, previous and next, selectable nodes, sourced story cards and an outlook timeline),
   restyled for Everpure.

   Content: data/industries.js (catalogue, interface strings, products) and one
   data/industry-<id>.js per industry (EP_INDUSTRY_CONTENT). An industry without a content
   file is shown on the selection page as "in preparation".

   Uses flow.js (icons, workflow engine) and app.js helpers at run time only: $, esc, ic, iconOrSpark, I18N, REDUCED, openModal,
   state, askWithContext, renderIndustries.
   ===================================================================== */
(function () {
  const D = window.EP_INDUSTRIES, C = window.EP_INDUSTRY_CONTENT || {};
  const VW = 1000, VH = 560; // the architecture diagram is drawn in this box
  const TABS = ['challenges', 'usecases', 'architecture', 'stories', 'outlook'];
  const TAB_ICON = { challenges: 'target', usecases: 'grid', architecture: 'hub', stories: 'award', outlook: 'horizon' };
  const fresh = () => ({ id: null, tab: 'challenges', open: null, story: null });
  let S = fresh(), bound = null, flow = null;

  const ar = () => I18N.lang === 'ar';
  const L = o => (o == null ? '' : typeof o === 'string' ? o : Array.isArray(o) ? o : (ar() ? (o.ar || o.en) : o.en));
  const U = k => L(D.ui[k]);
  const fill = (s, p) => s.replace(/\{(\w+)\}/g, (_, k) => (k in p ? p[k] : '{' + k + '}'));
  const reduced = () => (typeof REDUCED !== 'undefined' && REDUCED);
  const meta = id => D.industries.find(i => i.id === id);
  const content = id => C[id] || null;
  const MONTHS = { en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] };
  function fmtDate(d) {
    if (!d) return U('undated');
    const [y, m, day] = String(d).split('-').map(Number), M = MONTHS[ar() ? 'ar' : 'en'];
    return !m ? String(y) : day ? `${day} ${M[m - 1]} ${y}` : `${M[m - 1]} ${y}`;
  }

  const icon = (name, cls = '') => window.EP_FLOW.icon(name, cls); // shared icon set (flow.js)
  const kindTag = (k, cls = '') => `<span class="ix-kind k-${k} ${cls}">${esc(L(D.kinds[k]))}</span>`;
  const prodName = id => (D.products[id] ? L(D.products[id].name) : id);
  /* a product chip; third-party platforms (brand "other") are named in the visitor's language and marked as not Everpure */
  const prodChip = (id, cls = '') => { const p = D.products[id]; if (!p) return ''; const other = p.brand === 'other';
    return `<span class="ix-prod b-${p.brand} ${cls}"${other ? '' : ' lang="en" dir="ltr"'}>${esc(L(p.name))}${p.brand === 'portworx' ? '<small>by Everpure</small>' : ''}</span>`; };

  /* ------------------------------------------------------------------ sources */
  const srcOf = (ind, id) => (content(ind) && content(ind).sources[id]) || null;
  const srcShort = s => `${L(s.publisher).split(/[,(،]/)[0].trim()}${s.date ? ' · ' + fmtDate(s.date) : ''}`;
  const srcBtns = (ids, cls = '') => `<span class="ix-srcs ${cls}">${ids.map(id => { const s = srcOf(S.id, id); return s ? `<button class="ix-src" data-ix-src="${esc(id)}">${icon('link')}<span>${esc(srcShort(s))}</span></button>` : ''; }).join('')}</span>`;
  function openSource(id) {
    const s = srcOf(S.id, id); if (!s) return;
    openModal({ icon: 'globe', title: s.title, tag: `<span class="ix-kind k-source">${esc(U('source'))}</span>`, body: `
      <div class="ix-srcmodal"><section><dl class="ix-kv"><dt>${esc(U('publisher'))}</dt><dd>${esc(L(s.publisher))}</dd><dt>${esc(U('published'))}</dt><dd>${esc(s.date ? fmtDate(s.date) : U('undated'))}</dd></dl>
        <p class="ix-check">${ic('check')} ${esc(fill(U('checked'), { d: fmtDate(s.checked) }))}</p>
        <p class="ix-url" dir="ltr">${esc(s.url.replace(/^https?:\/\//, ''))}</p>
        <a class="btn btn-ghost btn-sm" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${ic('ext')} ${esc(U('openPage'))}</a>
        <p class="ix-note">${ic('info')}<span>${esc(U('sourceNote'))}</span></p></section>
      <div class="ix-qr"><canvas id="ixQr" width="300" height="300" aria-label="${esc(s.url)}"></canvas><small>${esc(U('openSource'))}</small></div></div>` });
    const cv = document.getElementById('ixQr');
    try { const x = cv.getContext('2d'); x.fillStyle = '#FFF5E3'; x.fillRect(0, 0, 300, 300); window.EP_QR.draw(x, window.EP_QR.encode(s.url), 0, 0, 300, '#0F0E0D'); }
    catch (e) { cv.parentNode.remove(); }
  }

  /* ------------------------------------------------------------------ selection page: all eight at once */
  const credit = key => { const im = D.images[key]; return im && im.credit ? `${im.credit.author}, ${im.credit.license}` : ''; };
  function hubHTML() {
    return `<div class="xp ix-hub">
      <header class="xp-head"><p class="xp-kicker">${esc(U('kicker'))}<b aria-hidden="true"></b></p><h2>${esc(U('hubTitle'))}</h2><p>${esc(U('hubText'))}</p></header>
      <div class="ix-grid">${D.industries.map((m, i) => { const ready = !!content(m.id), im = m.image && D.images[m.image]; return `
        <button class="ix-card${ready ? '' : ' is-prep'}${im ? '' : ' no-photo'}" data-ix-open="${m.id}" style="--acc:${m.accent};--i:${i}"${ready ? '' : ' aria-disabled="true"'}>
          <span class="ix-card-img" aria-hidden="true">${im ? `<img src="${esc(im.src)}" alt="" decoding="async">` : ''}</span>
          <span class="ix-card-num" aria-hidden="true">${m.num}</span>
          <span class="ix-card-ic">${icon(m.icon)}</span>
          <span class="ix-card-body">
            <span class="ix-card-title">${esc(L(m.title))}</span>
            <span class="ix-card-text">${esc(L(m.tagline))}</span>
            <span class="ix-card-foot">${ready ? `<span>${esc(fill(U('useCasesN'), { n: m.useCases }))}</span><span class="ix-card-go">${esc(U('explore'))} ${ic('arrow')}</span>` : `<span class="ix-prep">${esc(U('preparing'))}</span>`}</span>
          </span>
        </button>`; }).join('')}</div>
      <p class="ix-credits">${icon('camera')} <span>${esc(U('photos'))}: ${D.industries.filter(m => m.image).map(m => `<span class="ix-credit-item">${esc(L(m.title))}: <bdi dir="ltr">${esc(credit(m.image))}</bdi></span>`).join(' · ')} · <bdi dir="ltr">Wikimedia Commons</bdi></span></p>
    </div>`;
  }

  /* ------------------------------------------------------------------ hero infographics */
  function statHTML(st, i) {
    let vis;
    if (st.viz === 'ring') {
      const r = 42, c = 2 * Math.PI * r;
      vis = `<div class="ix-ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="bg" cx="50" cy="50" r="${r}"/><circle class="fg" cx="50" cy="50" r="${r}" style="--c:${c.toFixed(1)};--v:${(c * (1 - st.value / 100)).toFixed(1)}"/></svg><b>${st.value}<small>${esc(L(st.unit))}</small></b></div>`;
    } else if (st.viz === 'dots') {
      vis = `<div class="ix-dots-wrap"><b class="ix-big">${st.value}</b><div class="ix-dots" aria-hidden="true">${Array.from({ length: st.value }, (_, k) => `<i style="--k:${k}"></i>`).join('')}</div></div>`;
    } else {
      vis = `<div class="ix-count"><b class="ix-big">${st.approx ? '<span class="ix-approx">≈</span>' : ''}${st.value}</b><span class="ix-unit">${esc(L(st.unit))}</span></div>`;
    }
    return `<article class="ix-stat" style="--i:${i}">${vis}<p>${esc(L(st.label))}</p>${srcBtns(st.src)}</article>`;
  }

  /* ------------------------------------------------------------------ industry page */
  function pageHTML(m, c) {
    const im = m.image && D.images[m.image];
    return `<div class="xp ix-page" style="--acc:${m.accent}">
      <nav class="ix-top" aria-label="${esc(U('industries'))}">
        <button class="ix-back" data-ix-hub>${ic('arrow')}<span>${esc(U('allIndustries'))}</span></button>
        <div class="ix-switch">${D.industries.map(o => { const ready = !!content(o.id); return `<button class="ix-sw${o.id === m.id ? ' on' : ''}${ready ? '' : ' is-prep'}" data-ix-open="${o.id}" style="--acc:${o.accent}"${o.id === m.id ? ' aria-current="page"' : ''}${ready ? '' : ` aria-disabled="true" title="${esc(U('preparing'))}"`}><b>${o.num}</b><span>${esc(L(o.title))}</span></button>`; }).join('')}</div>
      </nav>
      <header class="ix-hero stats-${c.stats.length}">
        <span class="ix-hero-img" aria-hidden="true">${im ? `<img src="${esc(im.src)}" alt="" decoding="async">` : ''}</span>
        <div class="ix-hero-copy">
          <p class="ix-hero-kicker"><b>${m.num}</b>${esc(U('hubTitle'))}</p>
          <h2>${esc(L(m.title))}</h2>
          <p class="ix-tagline">${esc(L(c.headline || m.tagline))}</p>
          <p class="ix-intro">${esc(L(c.intro))}</p>
        </div>
        ${c.stats.length ? `<div class="ix-stats n-${c.stats.length}">${kindTag('context', 'ix-stats-kind')}${c.stats.map(statHTML).join('')}</div>` : ''}
        ${im ? `<span class="ix-credit">${icon('camera')} <bdi dir="ltr">${esc(credit(m.image))}</bdi></span>` : ''}
      </header>
      <div class="ix-tabs" role="tablist" aria-label="${esc(U('sections'))}">${TABS.map(t => `<button class="ix-tab${S.tab === t ? ' on' : ''}" role="tab" id="ixt-${t}" aria-controls="ixPanel" aria-selected="${S.tab === t}" data-ix-tab="${t}">${icon(TAB_ICON[t])}<span>${esc(L(D.ui.tabs[t]))}</span></button>`).join('')}</div>
      <section class="ix-panel" id="ixPanel" role="tabpanel" aria-labelledby="ixt-${S.tab}">${panelHTML(m, c)}</section>
      <footer class="ix-foot">
        <span>${ic('check')} ${esc(fill(U('reviewed'), { d: fmtDate(c.reviewed) }))}</span>
        <span class="ix-foot-nav">${navBtn(m, -1)}${navBtn(m, 1)}</span>
      </footer>
    </div>`;
  }
  /* previous / next go to the nearest industry that has content */
  function neighbour(m, dir) {
    const list = D.industries, n = list.length; let i = list.indexOf(m);
    for (let k = 1; k < n; k++) { const o = list[(i + dir * k + n * k) % n]; if (content(o.id)) return o; }
    return null;
  }
  function navBtn(m, dir) {
    const o = neighbour(m, dir); if (!o || o === m) return '';
    return `<button class="ix-nav ${dir < 0 ? 'prev' : 'next'}" data-ix-open="${o.id}">${dir < 0 ? icon('prev') : ''}<span><small>${esc(U(dir < 0 ? 'prevIndustry' : 'nextIndustry'))}</small>${esc(L(o.title))}</span>${dir > 0 ? icon('next') : ''}</button>`;
  }
  const panelHTML = (m, c) => ({ challenges: challengesHTML, usecases: useCasesHTML, architecture: archHTML, stories: storiesHTML, outlook: outlookHTML }[S.tab])(m, c);

  /* --- 1. Industry challenges: priorities, infrastructure challenges, data requirements */
  function challengesHTML(m, c) {
    const ch = c.challenges, P = ch.profile, lv = L(D.ui.levels);
    const list = (key, items, cls) => `<section class="ix-chcol ${cls}"><h3>${esc(U(key))}<small>${items.length}</small></h3><ol>${items.map((x, i) => `
      <li style="--i:${i}"><span class="ix-chic">${icon(x.icon)}</span><div><h4>${esc(L(x.title))}</h4><p>${esc(L(x.text))}</p></div></li>`).join('')}</ol></section>`;
    const meter = v => `<span class="ix-meter" role="img" aria-label="${esc(lv[v - 1])}">${[1, 2, 3].map(k => `<i class="${k <= v ? 'on' : ''}"></i>`).join('')}</span>`;
    return `<section class="ix-key"><h3>${esc(U('keyChallenges'))}</h3><ol>${ch.key.map((x, i) => `
        <li style="--i:${i}"><span class="ix-key-n">${String(i + 1).padStart(2, '0')}</span><span class="ix-chic">${icon(x.icon)}</span><h4>${esc(L(x.title))}</h4><p>${esc(L(x.text))}</p></li>`).join('')}</ol></section>
      <h3 class="ix-sub">${esc(U('supporting'))}</h3>
      <div class="ix-ch">
      ${list('priorities', ch.priorities, 'pri')}
      ${list('infra', ch.infra, 'inf')}
      <section class="ix-chcol req"><h3>${esc(U('dataReq'))}<small>${esc(U('dataProfile'))}</small></h3>
        <table class="ix-profile"><thead><tr><th></th>${P.columns.map(col => `<th scope="col">${esc(L(col.label))}</th>`).join('')}</tr></thead>
          <tbody>${P.rows.map((r, i) => `<tr style="--i:${i}"><th scope="row"><span class="ix-chic sm">${icon(r.icon)}</span>${esc(L(r.label))}</th>${r.v.map(v => `<td>${meter(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>
        <p class="ix-legend"><span>${meter(1)}${esc(lv[0])}</span><span>${meter(2)}${esc(lv[1])}</span><span>${meter(3)}${esc(lv[2])}</span></p>
        <p class="ix-note">${ic('info')}<span>${esc(U('profileNote'))}</span></p>
      </section>
    </div>`;
  }

  /* --- 2. Use cases: expandable cards; the open card spans the row */
  function useCasesHTML(m, c) {
    return `<div class="ix-lead-row"><p class="ix-lead">${esc(U('useCasesLead'))}</p>${kindTag('proposed')}</div>
      <div class="ix-uc-grid">${c.useCases.map((u, i, all) => { const cols = ucCols(), rowEnd = (i + 1) % cols === 0 || i === all.length - 1, openIx = all.findIndex(x => x.id === S.open), on = S.open === u.id;
        const detail = rowEnd && openIx >= 0 && Math.floor(openIx / cols) === Math.floor(i / cols) ? ucOpenHTML(m, all[openIx], openIx) : ''; return `
        <button class="ix-uc${on ? ' on' : ''}" data-ix-uc="${u.id}" aria-expanded="${on}"${on ? ` aria-controls="ixuc-${u.id}"` : ''} style="--i:${i}">
          <span class="ix-uc-top"><span class="ix-uc-ic">${icon(u.icon)}</span><span class="ix-uc-n">${String(i + 1).padStart(2, '0')}</span></span>
          <span class="ix-uc-title">${esc(L(u.title))}</span>
          <span class="ix-uc-sum">${esc(L(u.summary))}</span>
          <span class="ix-uc-prods">${u.products.map(prodChip).join('')}</span>
          <span class="ix-uc-more">${ic(on ? 'close' : 'expand')}</span>
        </button>${detail}`; }).join('')}</div>
      <p class="ix-note">${ic('info')}<span>${esc(U('useCasesNote'))}</span></p>`;
  }
  /* the number of cards per row, as laid out by industry.css */
  const ucCols = () => (window.matchMedia('(max-width:760px)').matches ? 1 : window.matchMedia('(max-width:1200px)').matches ? 2 : 4);
  function ucOpenHTML(m, u, i) {
    const li = arr => `<ul>${arr.map(x => `<li>${ic('check')}<span>${esc(L(x))}</span></li>`).join('')}</ul>`;
    return `<article class="ix-uc open" id="ixuc-${u.id}" role="region" aria-label="${esc(L(u.title))}" style="--i:0">
      <header class="ix-uc-head">
        <span class="ix-uc-ic">${icon(u.icon)}</span>
        <div><span class="ix-uc-n">${String(i + 1).padStart(2, '0')}</span>${kindTag(u.kind)}<h3>${esc(L(u.title))}</h3><p>${esc(L(u.summary))}</p></div>
        <button class="icon-btn" data-ix-uc="${u.id}" aria-expanded="true" aria-label="${esc(tr('Close'))}">${ic('close')}</button>
      </header>
      <div class="ix-uc-body">
        <section><h4>${icon('target')}${esc(U('challenge'))}</h4><p>${esc(L(u.challenge))}</p></section>
        <section><h4>${icon('stack')}${esc(U('requirements'))}</h4>${li(u.requirements)}</section>
        <section class="fit"><h4>${icon('layers')}${esc(U('fit'))}</h4><ul class="ix-fit">${u.fit.filter(f => !f.add).map(f => `<li>${prodChip(f.p)}<span>${esc(L(f.how))}</span></li>`).join('')}</ul>${reviewHTML(u)}</section>
        <section><h4>${icon('award')}${esc(U('value'))}</h4>${li(u.value)}${u.note ? `<p class="ix-uc-note">${ic('info')}${esc(L(u.note))}</p>` : ''}</section>
      </div>
      <footer class="ix-uc-foot"><p class="ix-disc">${ic('info')}<span>${esc(U('ucDisclaimer'))}</span></p><span class="ix-uc-ref" lang="en" dir="ltr">${esc(U('useCaseRef'))} ${esc(u.id.toUpperCase())}</span><button class="btn btn-ghost btn-sm" data-ix-ask="${u.id}">${iconOrSpark('aispark')} ${esc(U('askCopilot'))}</button></footer>
    </article>`;
  }

  /* technologies outside the baseline mapping: optional portfolio extensions and additions proposed by the
     content team, always shown apart and marked for technical review */
  function reviewHTML(u) {
    const items = [...(u.extensions || []).map(x => ({ ...x, t: 'extension' })), ...u.fit.filter(f => f.add).map(f => ({ ...f, t: 'addition' }))];
    if (!items.length) return '';
    return `<div class="ix-review"><p class="ix-review-h">${icon('search')}<b>${esc(U('forReview'))}</b><span>${esc(U('reviewNote'))}</span></p>
      <ul class="ix-fit">${items.map(x => `<li>${prodChip(x.p, 'rev')}<small class="ix-rev-t">${esc(U(x.t))}</small><span>${esc(L(x.how))}</span></li>`).join('')}</ul></div>`;
  }

  /* --- 3. Interactive architecture: the shared workflow engine (flow.js) with the industry's scenario */
  const rtl = () => document.documentElement.dir === 'rtl';
  const flowText = () => ({ step: U('step'), play: U('play'), pause: U('pause'), prev: U('prev'), next: U('next'), restart: U('restart'), noFlow: U('noFlow') });
  const flowOpts = A => ({ L, t: flowText(), detailHTML: id => nodeDetailHTML(A, id), isActive: () => typeof state !== 'undefined' && state.view === 'industries' && S.tab === 'architecture' });
  function archHTML(m, c) {
    const A = c.architecture;
    return `<div class="ix-ad-head">
        <div><h3>${icon('hub')} ${esc(L(A.title))}</h3><p><b>${esc(U('scenario'))}:</b> ${esc(L(A.scenario))}</p></div>
        ${kindTag(A.kind)}
      </div>
      ${window.EP_FLOW.html(A, { ...flowOpts(A), step: 0 })}
      <div class="ix-limits"><h4>${ic('alert')} ${esc(U('limitations'))}</h4><p>${esc(L(A.limitations))}</p></div>
      <p class="ix-note">${ic('info')}<span>${esc(U('archNote'))}</span></p>`;
  }
  function mountFlow() {
    if (flow) { flow.destroy(); flow = null; }
    const c = content(S.id), p = bound && bound.querySelector('#ixPanel');
    if (c && p && S.tab === 'architecture') flow = window.EP_FLOW.mount(p, c.architecture, { ...flowOpts(c.architecture), autoplay: true }); // plays on its own when the tab opens
  }
  function legendHTML() {
    return `<div class="ix-legend-box"><small>${esc(U('archLegend'))}</small>${['source', 'app', 'compute', 'everpure', 'portworx', 'protect', 'human'].map(k => `<span class="lg k-${k}"><i></i>${esc(L(D.ui.layer[k]))}</span>`).join('')}</div>`;
  }
  function nodeDetailHTML(A, id) {
    const n = A.nodes.find(x => x.id === id);
    if (!n) return `<p class="ix-pick">${esc(U('selectNode'))}</p>${legendHTML()}`;
    const ours = n.kind === 'everpure' || n.kind === 'portworx' || (n.kind === 'protect' && n.products);
    return `<div class="ix-ncard k-${n.kind}">
      <span class="ix-ncard-ic">${icon(n.icon)}</span><small>${esc(L(D.ui.layer[n.kind]))}</small><h4>${esc(L(n.name))}</h4>
      <h5>${esc(U('role'))}</h5><p>${esc(L(n.role))}</p>
      ${n.holds ? `<h5>${esc(U('holds'))}</h5><p>${esc(L(n.holds))}</p>` : ''}
      ${ours && n.products ? `<h5>${esc(U('products'))}</h5><p class="ix-prods">${n.products.map(prodChip).join('')}</p>` : ''}
      ${n.kind === 'app' || n.kind === 'source' || n.kind === 'compute' ? `<p class="ix-not">${ic('info')}${esc(U('notEverpure'))}</p>` : ''}
    </div>`;
  }

  /* --- 4. Customer success stories: documented implementations only, with their sources */
  function storiesHTML(m, c) {
    const adjacent = c.stories.every(s => s.scope === 'adjacent');
    return `<div class="ix-lead-row"><p class="ix-lead">${esc(U('storiesLead'))}</p>${kindTag('documented')}</div>
      ${c.storiesNote || adjacent ? `<p class="ix-callout">${ic('info')}<span>${esc(c.storiesNote ? L(c.storiesNote) : U('storiesNone'))}</span></p>` : ''}
      <p class="ix-note">${ic('info')}<span>${esc(U('scopeNote'))}</span></p>
      <div class="ix-st-grid">${c.stories.map((s, i) => { const o = S.story === s.id; return `
        <article class="ix-st${o ? ' open' : ''}${s.portworx ? ' px' : ''}" style="--i:${i}">
          <button class="ix-st-head" data-ix-story="${s.id}" aria-expanded="${o}">
            <span class="ix-st-meta">${kindTag(s.kind)}<span class="ix-scope s-${s.scope}">${esc(L(D.ui.scope[s.scope]))}</span></span>
            <span class="ix-st-sub"><span class="ix-st-where">${icon('pin')}${esc(L(s.region))}</span><span class="ix-st-date">${ic('clock')}${esc(s.date ? fill(U('publishedOn'), { d: fmtDate(s.date) }) : U('undated'))}</span></span>
            <span class="ix-st-title">${esc(L(s.title))}</span>
            <span class="ix-st-cust">${esc(L(s.customer))}</span>
            ${s.results[0] ? `<span class="ix-st-key">${esc(L(s.results[0]))}</span>` : ''}
            <span class="ix-st-prods">${s.products.map(prodChip).join('')}</span>
            <span class="ix-st-more">${esc(U('readMore'))} ${ic(o ? 'close' : 'expand')}</span>
          </button>
          ${o ? `<div class="ix-st-body">
            <section><h5>${icon('target')}${esc(U('challenge'))}</h5><p>${esc(L(s.challenge))}</p></section>
            <section><h5>${icon('layers')}${esc(U('productsInUse'))}</h5><p>${esc(L(s.solution))}</p><p class="ix-small">${esc(L(s.productsNote))}</p></section>
            <section><h5>${icon('award')}${esc(U('results'))}</h5><ul>${s.results.map(x => `<li>${ic('check')}<span>${esc(L(x))}</span></li>`).join('')}</ul><p class="ix-small">${esc(U('vendorReported'))}</p></section>
            <section class="rel"><h5>${icon('target')}${esc(U('relevance'))}</h5><p>${esc(L(s.relevance))}</p></section>
            <section><h5>${icon('link')}${esc(U('sources'))}</h5>${srcBtns(s.src)}</section>
          </div>` : ''}
        </article>`; }).join('')}</div>`;
  }

  /* --- 5. Future outlook: near, mid and long term, with what each means for the data */
  function outlookHTML(m, c) {
    return `<div class="ix-lead-row"><p class="ix-lead">${esc(U('outlookLead'))}</p>${kindTag('indicative')}</div>
      <div class="ix-ol">
        <div class="ix-ol-axis" aria-hidden="true"><i></i></div>
        ${['near', 'mid', 'long'].map((h, k) => `<div class="ix-ol-col" style="--k:${k}"><h4><span class="ix-ol-node"></span>${esc(L(D.ui.horizons[h]))}</h4>
          <p class="ix-ol-dir">${esc(L(c.horizons[h]))}</p>
          ${c.outlook.filter(o => o.h === h).map((o, i) => `<div class="ix-ol-card" style="--i:${k * 2 + i}"><h5>${esc(L(o.title))}</h5><p>${esc(L(o.text))}</p>
            <p class="ix-ol-data"><b>${esc(U('dataImplication'))}</b>${esc(L(o.data))}</p>${o.src ? srcBtns(o.src) : ''}</div>`).join('')}</div>`).join('')}
      </div>
      <p class="ix-note">${ic('info')}<span>${esc(U('outlookNote'))}</span></p>`;
  }

  /* ------------------------------------------------------------------ behaviour */
  function bind(root) { if (bound !== root) { root.addEventListener('click', onClick); bound = root; } }
  function render(root) {
    if (!D) { root.innerHTML = ''; return; }
    bind(root);
    const m = meta(S.id), c = m && content(m.id);
    root.innerHTML = c ? pageHTML(m, c) : hubHTML();
    root.querySelectorAll('img').forEach(img => img.addEventListener('error', () => img.closest('.ix-card, .ix-hero') && img.closest('.ix-card, .ix-hero').classList.add('no-photo'), { once: true }));
    requestAnimationFrame(() => root.querySelectorAll('.ix-hero, .ix-grid').forEach(n => n.classList.add('in')));
    mountFlow(); context();
  }
  function rerenderPanel() {
    const m = meta(S.id), c = m && content(m.id), p = bound && bound.querySelector('#ixPanel'); if (!c || !p) return bound && render(bound);
    p.innerHTML = panelHTML(m, c); p.setAttribute('aria-labelledby', 'ixt-' + S.tab);
    bound.querySelectorAll('.ix-tab').forEach(b => { const on = b.dataset.ixTab === S.tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    mountFlow(); context();
  }
  /* the AI Copilot always knows which industry and use case the visitor is looking at */
  function current() {
    const m = meta(S.id), c = m && content(m.id); if (!c) return null;
    const u = S.tab === 'usecases' && S.open ? c.useCases.find(x => x.id === S.open) : null;
    return { industryId: m.id, industry: m.title, useCaseId: u ? u.id : null, useCase: u ? u.title : null, tab: S.tab };
  }
  function context() { if (typeof setCopilotContext === 'function') setCopilotContext(current()); }

  function onClick(e) {
    const t = e.target.closest('[data-ix-open],[data-ix-hub],[data-ix-tab],[data-ix-uc],[data-ix-story],[data-ix-src],[data-ix-ask]');
    if (!t || !bound.contains(t)) return;
    const d = t.dataset;
    if ('ixSrc' in d) return openSource(d.ixSrc);
    if ('ixOpen' in d) {
      if (!content(d.ixOpen)) { if (typeof toast === 'function') toast(`${L(meta(d.ixOpen).title)}: ${U('preparing')}. ${U('preparingText')}`); return; }
      if (d.ixOpen !== S.id) S = { ...fresh(), id: d.ixOpen, tab: S.id ? S.tab : 'challenges' };
      render(bound); scrollTop(); return;
    }
    if ('ixHub' in d) { S = fresh(); render(bound); scrollTop(); return; }
    if ('ixTab' in d) { S.tab = d.ixTab; rerenderPanel(); showPanel(); return; }
    if ('ixUc' in d) { S.open = S.open === d.ixUc ? null : d.ixUc; rerenderPanel(); if (S.open) { const el = bound.querySelector('#ixuc-' + S.open); if (el) { el.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }); el.querySelector('.icon-btn').focus({ preventScroll: true }); } } return; }
    if ('ixAsk' in d) { const ctx = current(); if (typeof askWithContext === 'function') askWithContext(ctx); return; }
    if ('ixStory' in d) { S.story = S.story === d.ixStory ? null : d.ixStory; rerenderPanel(); }
  }
  function showPanel() {
    const tabs = bound && bound.querySelector('.ix-tabs'); if (!tabs) return;
    if (tabs.getBoundingClientRect().top > window.innerHeight * .35) tabs.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
  }
  function scrollTop() { const sc = bound && bound.closest('.view-scroll'); if (sc) sc.scrollTop = 0; }

  window.EP_INDUSTRY = {
    render, current,
    open: id => { if (content(id)) S = { ...fresh(), id }; },
    /* a deep link from the AI Copilot: industry, tab, use case or story, checked against the content */
    goto: ({ id, tab = 'challenges', open = null, story = null }) => {
      const c = content(id); if (!c || !['challenges', 'usecases', 'architecture', 'stories', 'outlook'].includes(tab)) return false;
      S = { ...fresh(), id, tab, open: open && c.useCases.some(u => u.id === open) ? open : null, story: story && (c.stories || []).some(x => x.id === story) ? story : null };
      return true;
    },
    /* after rendering: bring the opened use case or story, or the tabs, into view */
    focus: () => { if (!bound) return; const el = (S.open && bound.querySelector('#ixuc-' + S.open)) || (S.story && bound.querySelector(`[data-ix-story="${S.story}"]`)) || (S.tab !== 'challenges' && bound.querySelector('.ix-tabs')); if (el) setTimeout(() => el.scrollIntoView({ block: 'start', behavior: 'auto' }), 60); },
    reset: () => { S = fresh(); if (flow) { flow.destroy(); flow = null; } },
    ready: () => D.industries.filter(m => content(m.id)).map(m => m.id)
  };
})();
