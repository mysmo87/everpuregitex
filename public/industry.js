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

   Uses app.js helpers at run time only: $, esc, ic, iconOrSpark, I18N, REDUCED, openModal,
   state, askWithContext, renderIndustries.
   ===================================================================== */
(function () {
  const D = window.EP_INDUSTRIES, C = window.EP_INDUSTRY_CONTENT || {};
  const VW = 1000, VH = 560; // the architecture diagram is drawn in this box
  const TABS = ['challenges', 'usecases', 'architecture', 'stories', 'outlook'];
  const TAB_ICON = { challenges: 'target', usecases: 'grid', architecture: 'hub', stories: 'award', outlook: 'horizon' };
  const fresh = () => ({ id: null, tab: 'challenges', open: null, step: 0, playing: false, node: null, story: null });
  let S = fresh(), timer = 0, bound = null;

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

  /* icons this page needs beyond the shell's own set (24 × 24, stroked like ic()) */
  const IC = {
    passport: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10.5" r="3.2"/><path d="M8.8 10.5h6.4M12 7.3c-1.2 1.6-1.2 4.8 0 6.4M12 7.3c1.2 1.6 1.2 4.8 0 6.4M9 17.5h6"/>',
    badge: '<path d="M12 2.8l7.5 2.7v5.8c0 4.7-3.2 8.3-7.5 9.9-4.3-1.6-7.5-5.2-7.5-9.9V5.5z"/><path d="M12 8l1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z"/>',
    pulse: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
    plane: '<path d="M10.5 3.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5V9l7.5 4.5v2L13.5 13v4.6l2.2 1.7V21L12 20l-3.7 1v-1.7l2.2-1.7V13L3 15.5v-2L10.5 9z"/>',
    flame: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.3 2.2-5.3 3.6-7.1.3 1.6 1 2.7 2.1 3.4C11.4 7.6 12.6 4.9 15 3c-.3 2.8.8 4.7 2.1 6.4 1 1.3 1.4 2.6 1.4 4.4 0 4.4-2.6 7.2-6.5 7.2z"/><path d="M12 21c-1.7 0-2.8-1.2-2.8-2.8 0-1.8 1.4-2.6 2.1-3.9.4 1 1 1.5 1.6 1.8.4-.8.9-1.4 1.6-1.8.3 2.4.3 6.7-2.5 6.7z"/>',
    antenna: '<path d="M12 10v11M9 21h6M8.5 13.5L12 10l3.5 3.5"/><circle cx="12" cy="8" r="1.6"/><path d="M8.2 4.6a5 5 0 0 0 0 6.8M15.8 4.6a5 5 0 0 1 0 6.8M5.6 2.4a8.5 8.5 0 0 0 0 11.2M18.4 2.4a8.5 8.5 0 0 1 0 11.2"/>',
    factory: '<path d="M3 21V10l5 3V10l5 3V10l5 3V4h3v17z"/><path d="M7 17h2M11.5 17h2M16 17h2"/>',
    gate: '<path d="M4 21V5h4v16M16 21V5h4v16M8 9h8M8 13h3"/><path d="M2.5 21h19"/>',
    network: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="12" cy="11" r="2"/><path d="M6.8 6.9l3.5 2.9M17.2 6.9l-3.5 2.9M12 13v4"/>',
    cube: '<path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>',
    face: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="12" cy="10.5" r="3"/><path d="M7.8 17a4.8 4.8 0 0 1 8.4 0"/>',
    doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M9.5 12h6M9.5 15.5h6M9.5 8.5h2.5"/>',
    list: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10.5l5-3v9l-5-3z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6"/>',
    sites: '<rect x="3" y="5" width="7" height="14" rx="1.2"/><rect x="14" y="5" width="7" height="14" rx="1.2"/><path d="M5.5 9h2M5.5 12.5h2M16.5 9h2M16.5 12.5h2M10 12h4"/>',
    hub: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8.5" stroke-dasharray="2.6 2.6"/><path d="M12 3.5V9M12 15v5.5M3.5 12H9M15 12h5.5"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.4L7 21l5-2.6 5 2.6-1.6-7.6"/><path d="M12 6.4l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z"/>',
    horizon: '<path d="M3 17h18M6 13.5a6 6 0 0 1 12 0"/><path d="M12 3.5v3M4.2 6.7l2.1 2.1M19.8 6.7l-2.1 2.1"/><path d="M7 20.5h10"/>',
    pause: '<path d="M8.5 5v14M15.5 5v14"/>',
    play: '<path d="M7 4.5v15l12.5-7.5z"/>',
    prev: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    camera: '<path d="M4 8h3.5l1.5-2.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13" r="3.4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    pin: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'
  };
  const icon = (name, cls = '') => (name === 'aispark' && typeof iconOrSpark === 'function' ? iconOrSpark('aispark') : IC[name] ? `<svg class="ic ic-${name} ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[name]}</svg>` : ic(name, cls));
  const kindTag = (k, cls = '') => `<span class="ix-kind k-${k} ${cls}">${esc(L(D.kinds[k]))}</span>`;
  const prodName = id => (D.products[id] ? D.products[id].name : id);
  const prodChip = id => { const p = D.products[id]; if (!p) return ''; return `<span class="ix-prod b-${p.brand}" lang="en" dir="ltr">${esc(p.name)}${p.brand === 'portworx' ? '<small>by Everpure</small>' : ''}</span>`; };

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
      <p class="ix-credits">${icon('camera')} <span>${esc(U('photos'))}: ${D.industries.filter(m => m.image).map(m => esc(`${L(m.title)}: ${credit(m.image)}`)).join(' · ')} · Wikimedia Commons</span></p>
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
      <header class="ix-hero">
        <span class="ix-hero-img" aria-hidden="true">${im ? `<img src="${esc(im.src)}" alt="" decoding="async">` : ''}</span>
        <div class="ix-hero-copy">
          <p class="ix-hero-kicker"><b>${m.num}</b>${esc(U('hubTitle'))}</p>
          <h2>${esc(L(m.title))}</h2>
          <p class="ix-tagline">${esc(L(m.tagline))}</p>
          <p class="ix-intro">${esc(L(c.intro))}</p>
        </div>
        <div class="ix-stats">${kindTag('context', 'ix-stats-kind')}${c.stats.map(statHTML).join('')}</div>
        ${im ? `<span class="ix-credit">${icon('camera')} ${esc(credit(m.image))}</span>` : ''}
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
    return `<div class="ix-ch">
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
        <section class="fit"><h4>${icon('layers')}${esc(U('fit'))}</h4><ul class="ix-fit">${u.fit.map(f => `<li>${prodChip(f.p)}<span>${esc(L(f.how))}</span></li>`).join('')}</ul></section>
        <section><h4>${icon('award')}${esc(U('value'))}</h4>${li(u.value)}${u.note ? `<p class="ix-uc-note">${ic('info')}${esc(L(u.note))}</p>` : ''}</section>
      </div>
      <footer class="ix-uc-foot"><button class="btn btn-ghost btn-sm" data-ix-ask="${u.id}">${iconOrSpark('aispark')} ${esc(U('askCopilot'))}</button></footer>
    </article>`;
  }

  /* --- 3. Interactive architecture: layered diagram, manual step playback, selectable nodes */
  const rtl = () => document.documentElement.dir === 'rtl';
  const X = x => (rtl() ? VW - x : x);
  function edgeD(A, a, b) {
    const N = id => A.nodes.find(n => n.id === id), p = N(a), q = N(b);
    let x1 = X(p.x), y1 = p.y, x2 = X(q.x), y2 = q.y;
    const back = A.steps.some(s => s.edges.some(([u, v]) => u === b && v === a));
    if (back) { const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, o = 7; /* each direction keeps to its own side */ x1 += -dy / l * o; x2 += -dy / l * o; y1 += dx / l * o; y2 += dx / l * o; }
    if (Math.abs(y2 - y1) < 2 || Math.abs(x2 - x1) < 2) return `M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`;
    const my = (y1 + y2) / 2;
    return `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }
  /* after layout: route each line from the edge of one component to the edge of the next */
  let ro = null;
  function layoutEdges() {
    const stage = bound && bound.querySelector('.ix-ad-stage'), c = content(S.id); if (!stage || !c) return;
    const sr = stage.getBoundingClientRect(); if (!sr.width) return;
    const k = VW / sr.width, box = {}, steps = c.architecture.steps;
    stage.querySelectorAll('.ix-node').forEach(n => { const r = n.getBoundingClientRect(); box[n.dataset.node] = { x: (r.left + r.width / 2 - sr.left) * k, y: (r.top + r.height / 2 - sr.top) * k, w: r.width / 2 * k + 4, h: r.height / 2 * k + 4 }; });
    stage.querySelectorAll('.ix-edge').forEach(e => {
      const [a, b] = e.dataset.edge.split('>'), p = box[a], q = box[b]; if (!p || !q) return;
      const back = steps.some(s => s.edges.some(([u, v]) => u === b && v === a)), o = back ? (a < b ? 7 : -7) : 0, f = v => v.toFixed(1);
      let d;
      if (Math.abs(q.y - p.y) > p.h + q.h) { // one above the other: leave and arrive vertically
        const s = Math.sign(q.y - p.y), x1 = p.x + o, y1 = p.y + s * p.h, x2 = q.x + o, y2 = q.y - s * q.h, my = (y1 + y2) / 2;
        d = Math.abs(x2 - x1) < 2 ? `M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}` : `M${f(x1)} ${f(y1)} C${f(x1)} ${f(my)} ${f(x2)} ${f(my)} ${f(x2)} ${f(y2)}`;
      } else { // side by side
        const s = Math.sign(q.x - p.x) || 1, x1 = p.x + s * p.w, y1 = p.y + o, x2 = q.x - s * q.w, y2 = q.y + o, mx = (x1 + x2) / 2;
        d = Math.abs(y2 - y1) < 2 ? `M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}` : `M${f(x1)} ${f(y1)} C${f(mx)} ${f(y1)} ${f(mx)} ${f(y2)} ${f(x2)} ${f(y2)}`;
      }
      e.setAttribute('d', d);
    });
  }
  function watchStage() {
    if (ro) { ro.disconnect(); ro = null; }
    const stage = bound && bound.querySelector('.ix-ad-stage'); if (!stage) return;
    layoutEdges();
    if (window.ResizeObserver) { ro = new ResizeObserver(() => layoutEdges()); ro.observe(stage); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutEdges);
  }
  function archHTML(m, c) {
    const A = c.architecture, steps = A.steps, k = Math.min(S.step, steps.length - 1);
    const pairs = []; steps.forEach(s => s.edges.forEach(([a, b]) => { if (!pairs.some(p => p[0] === a && p[1] === b)) pairs.push([a, b]); }));
    const on = new Set(steps[k].edges.map(e => e.join('>'))), live = new Set(steps[k].edges.flat());
    const pos = n => `left:${(X(n.x) / VW * 100).toFixed(2)}%;top:${(n.y / VH * 100).toFixed(2)}%`;
    const bands = [['source', 70], ['app', 215], ['data', 365], ['protect', 490]];
    const bandLabel = { source: 'source', app: 'app', data: 'everpure', protect: 'protect' };
    return `<div class="ix-ad-head">
        <div><h3>${icon('hub')} ${esc(L(A.title))}</h3><p><b>${esc(U('scenario'))}:</b> ${esc(L(A.scenario))}</p></div>
        ${kindTag(A.kind)}
      </div>
      <div class="ix-ad">
        <div class="ix-ad-scroll"><div class="ix-ad-stage">
          ${bands.map(([b, y]) => `<span class="ix-band b-${b}" style="top:${((y - 52) / VH * 100).toFixed(2)}%;height:${(104 / VH * 100).toFixed(2)}%"><small>${esc(L(D.ui.layer[bandLabel[b]]))}</small></span>`).join('')}
          <svg class="ix-ad-svg" viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="none" aria-hidden="true">
            <defs><marker id="ixArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L9 5 0 9z" fill="context-stroke"/></marker></defs>
            ${pairs.map(([a, b]) => `<path class="ix-edge${on.has(a + '>' + b) ? ' on' : ''}" data-edge="${a}>${b}" d="${edgeD(A, a, b)}" marker-end="url(#ixArr)"/>`).join('')}
          </svg>
          ${A.nodes.map(n => `<button class="ix-node k-${n.kind}${live.has(n.id) ? ' live' : ''}${S.node === n.id ? ' sel' : ''}" data-ix-node="${n.id}" data-node="${n.id}" aria-pressed="${S.node === n.id}" style="${pos(n)}">
            <span class="ix-node-ic">${icon(n.icon)}</span><span class="ix-node-txt"><b${/^[A-Z]/.test(n.name.en) && n.products ? ' lang="en" dir="ltr"' : ''}>${esc(L(n.name))}</b>${n.sub ? `<small>${esc(L(n.sub))}</small>` : ''}</span></button>`).join('')}
        </div></div>
        <aside class="ix-ad-side">
          <div class="ix-ctrl">
            <div class="ix-ctrl-top"><small class="ix-stepno">${esc(fill(U('step'), { n: k + 1, t: steps.length }))}</small>
              <div class="ix-dots-nav">${steps.map((_, i) => `<button class="ix-dot${i === k ? ' on' : ''}" data-ix-step="${i}" aria-label="${esc(fill(U('step'), { n: i + 1, t: steps.length }))}"></button>`).join('')}</div></div>
            <p class="ix-stepmsg" aria-live="polite">${esc(L(steps[k].text))}</p>
            <div class="ix-btns">
              <button class="icon-btn" data-ix-step="prev" aria-label="${esc(U('prev'))}">${icon(rtl() ? 'next' : 'prev')}</button>
              <button class="btn btn-ghost btn-sm ix-play" data-ix-step="play" aria-pressed="${S.playing}">${icon(S.playing ? 'pause' : 'play')}<span>${esc(U(S.playing ? 'pause' : 'play'))}</span></button>
              <button class="icon-btn" data-ix-step="next" aria-label="${esc(U('next'))}">${icon(rtl() ? 'prev' : 'next')}</button>
            </div>
          </div>
          <div class="ix-detail" aria-live="polite">${nodeDetailHTML(A)}</div>
        </aside>
      </div>
      <p class="ix-note">${ic('info')}<span>${esc(U('archNote'))}</span></p>`;
  }
  function legendHTML() {
    return `<div class="ix-legend-box"><small>${esc(U('archLegend'))}</small>${['source', 'app', 'everpure', 'portworx', 'protect', 'human'].map(k => `<span class="lg k-${k}"><i></i>${esc(L(D.ui.layer[k]))}</span>`).join('')}</div>`;
  }
  function nodeDetailHTML(A) {
    const n = A.nodes.find(x => x.id === S.node);
    if (!n) return `<p class="ix-pick">${esc(U('selectNode'))}</p>${legendHTML()}`;
    const ours = n.kind === 'everpure' || n.kind === 'portworx' || (n.kind === 'protect' && n.products);
    return `<div class="ix-ncard k-${n.kind}">
      <span class="ix-ncard-ic">${icon(n.icon)}</span><small>${esc(L(D.ui.layer[n.kind]))}</small><h4>${esc(L(n.name))}</h4>
      <h5>${esc(U('role'))}</h5><p>${esc(L(n.role))}</p>
      <h5>${esc(U('holds'))}</h5><p>${esc(L(n.holds))}</p>
      ${ours && n.products ? `<h5>${esc(U('products'))}</h5><p class="ix-prods">${n.products.map(prodChip).join('')}</p>` : ''}
      ${n.kind === 'app' || n.kind === 'source' ? `<p class="ix-not">${ic('info')}${esc(U('notEverpure'))}</p>` : ''}
    </div>`;
  }

  /* --- 4. Customer success stories: documented implementations only, with their sources */
  function storiesHTML(m, c) {
    const adjacent = c.stories.every(s => s.kind === 'documented') && c.storiesScope === 'adjacent';
    return `<div class="ix-lead-row"><p class="ix-lead">${esc(U('storiesLead'))}</p>${kindTag('documented')}</div>
      ${c.storiesNote || adjacent ? `<p class="ix-callout">${ic('info')}<span>${esc(c.storiesNote ? L(c.storiesNote) : U('storiesNone'))}</span></p>` : ''}
      <div class="ix-st-grid">${c.stories.map((s, i) => { const o = S.story === s.id; return `
        <article class="ix-st${o ? ' open' : ''}${s.portworx ? ' px' : ''}" style="--i:${i}">
          <button class="ix-st-head" data-ix-story="${s.id}" aria-expanded="${o}">
            <span class="ix-st-meta">${kindTag(s.kind)}<span class="ix-st-where">${icon('pin')}${esc(L(s.region))}</span></span>
            <span class="ix-st-title">${esc(L(s.title))}</span>
            <span class="ix-st-cust">${esc(L(s.customer))}</span>
            ${s.results[0] ? `<span class="ix-st-key">${esc(L(s.results[0]))}</span>` : ''}
            <span class="ix-st-prods">${s.products.map(prodChip).join('')}</span>
            <span class="ix-st-more">${esc(U('readMore'))} ${ic(o ? 'close' : 'expand')}</span>
          </button>
          ${o ? `<div class="ix-st-body">
            <section><h5>${icon('target')}${esc(U('challenge'))}</h5><p>${esc(L(s.challenge))}</p></section>
            <section><h5>${icon('layers')}${esc(U('productsInUse'))}</h5><p>${esc(L(s.solution))}</p><p class="ix-small">${esc(L(s.productsNote))}</p></section>
            <section><h5>${icon('award')}${esc(U('results'))}</h5><ul>${s.results.map(x => `<li>${ic('check')}<span>${esc(L(x))}</span></li>`).join('')}</ul></section>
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
    watchStage(); schedule(); context();
  }
  function rerenderPanel() {
    const m = meta(S.id), c = m && content(m.id), p = bound && bound.querySelector('#ixPanel'); if (!c || !p) return bound && render(bound);
    p.innerHTML = panelHTML(m, c); p.setAttribute('aria-labelledby', 'ixt-' + S.tab); watchStage();
    bound.querySelectorAll('.ix-tab').forEach(b => { const on = b.dataset.ixTab === S.tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    schedule(); context();
  }
  /* move the architecture to step k without rebuilding it */
  function setStep(k) {
    const c = content(S.id); if (!c || !bound) return;
    const A = c.architecture, n = A.steps.length; S.step = ((k % n) + n) % n;
    const st = A.steps[S.step], on = new Set(st.edges.map(e => e.join('>'))), live = new Set(st.edges.flat());
    bound.querySelectorAll('.ix-edge').forEach(e => e.classList.toggle('on', on.has(e.dataset.edge)));
    bound.querySelectorAll('.ix-node').forEach(e => e.classList.toggle('live', live.has(e.dataset.node)));
    bound.querySelectorAll('.ix-dot').forEach((e, i) => e.classList.toggle('on', i === S.step));
    const no = bound.querySelector('.ix-stepno'), msg = bound.querySelector('.ix-stepmsg');
    if (no) no.textContent = fill(U('step'), { n: S.step + 1, t: n });
    if (msg) msg.textContent = L(st.text);
  }
  function schedule() {
    clearInterval(timer); timer = 0;
    if (!S.playing || S.tab !== 'architecture' || !content(S.id)) return;
    timer = setInterval(() => {
      const active = bound && bound.isConnected && typeof state !== 'undefined' && state.view === 'industries' && !document.hidden;
      if (!active || S.tab !== 'architecture') { setPlaying(false); return; }
      if (S.step >= content(S.id).architecture.steps.length - 1) { setPlaying(false); return; } // plays once through, then waits
      setStep(S.step + 1);
    }, reduced() ? 6000 : 4200);
  }
  function setPlaying(on) {
    S.playing = on;
    const b = bound && bound.querySelector('.ix-play');
    if (b) { b.setAttribute('aria-pressed', on); b.innerHTML = `${icon(on ? 'pause' : 'play')}<span>${esc(U(on ? 'pause' : 'play'))}</span>`; }
    schedule();
  }
  /* the AI Copilot always knows which industry and use case the visitor is looking at */
  function current() {
    const m = meta(S.id), c = m && content(m.id); if (!c) return null;
    const u = S.tab === 'usecases' && S.open ? c.useCases.find(x => x.id === S.open) : null;
    return { industryId: m.id, industry: m.title, useCaseId: u ? u.id : null, useCase: u ? u.title : null, tab: S.tab };
  }
  function context() { if (typeof setCopilotContext === 'function') setCopilotContext(current()); }

  function onClick(e) {
    const t = e.target.closest('[data-ix-open],[data-ix-hub],[data-ix-tab],[data-ix-uc],[data-ix-node],[data-ix-step],[data-ix-story],[data-ix-src],[data-ix-ask]');
    if (!t || !bound.contains(t)) return;
    const d = t.dataset;
    if ('ixSrc' in d) return openSource(d.ixSrc);
    if ('ixOpen' in d) {
      if (!content(d.ixOpen)) { if (typeof toast === 'function') toast(`${L(meta(d.ixOpen).title)}: ${U('preparing')}. ${U('preparingText')}`); return; }
      if (d.ixOpen !== S.id) S = { ...fresh(), id: d.ixOpen, tab: S.id ? S.tab : 'challenges' };
      render(bound); scrollTop(); return;
    }
    if ('ixHub' in d) { S = fresh(); render(bound); scrollTop(); return; }
    if ('ixTab' in d) { S.tab = d.ixTab; if (S.tab === 'architecture') { S.step = 0; S.playing = false; } rerenderPanel(); showPanel(); return; }
    if ('ixUc' in d) { S.open = S.open === d.ixUc ? null : d.ixUc; rerenderPanel(); if (S.open) { const el = bound.querySelector('#ixuc-' + S.open); if (el) { el.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }); el.querySelector('.icon-btn').focus({ preventScroll: true }); } } return; }
    if ('ixAsk' in d) { const ctx = current(); if (typeof askWithContext === 'function') askWithContext(ctx); return; }
    if ('ixNode' in d) {
      S.node = S.node === d.ixNode ? null : d.ixNode; setPlaying(false);
      const c = content(S.id); bound.querySelector('.ix-detail').innerHTML = nodeDetailHTML(c.architecture);
      bound.querySelectorAll('.ix-node').forEach(n => { const on = n.dataset.ixNode === S.node; n.classList.toggle('sel', on); n.setAttribute('aria-pressed', on); });
      return;
    }
    if ('ixStep' in d) {
      if (d.ixStep === 'play') { if (!S.playing && S.step >= content(S.id).architecture.steps.length - 1) setStep(0); return setPlaying(!S.playing); }
      setPlaying(false);
      if (d.ixStep === 'prev') return setStep(S.step - 1);
      if (d.ixStep === 'next') return setStep(S.step + 1);
      return setStep(+d.ixStep);
    }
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
    reset: () => { S = fresh(); clearInterval(timer); timer = 0; },
    ready: () => D.industries.filter(m => content(m.id)).map(m => m.id)
  };
})();
