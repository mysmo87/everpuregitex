'use strict';
/* =====================================================================
   EVERPURE EXPERIENCE: APP SHELL
   Reused from the GDRFA project's app.js: utilities, icon set, view navigation and
   transitions, overlays (modal, confirm, idle), toast, inactivity reset, the
   English/Arabic switch and the AI Copilot chat interface.
   Content comes from data/experience.js; copilot answers from copilot.js.
   ===================================================================== */
const I18N = window.I18N, tr = I18N.tr, _t = s => s;
const DATA = window.EP_EXPERIENCE;
const COPILOT = window.EP_COPILOT.create({ tr, data: DATA, pick: o => (o ? (I18N.lang === 'ar' ? o.ar || o.en : o.en) : '') });
const LOCALE = () => (I18N.lang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB');
/* Runtime settings: defaults work when the page is opened from disk; GET /api/config replaces them when served. */
const CONFIG = {
  served: /^https?:$/.test(location.protocol),
  timezone: 'Asia/Dubai', defaultLang: 'en', idleWarnSeconds: 75, idleResetSeconds: 90,
  copilot: { mode: 'offline' }
};

/* =====================================================================
   UTILITIES
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = (list, id) => list.find(x => x.id === id);
const wait = ms => new Promise(r => setTimeout(r, ms));
const REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const cleanText = (s, max) => String(s || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);

/* line icons (24 × 24, stroke), a subset of the GDRFA icon set */
const ICONS = {
  ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6.4-6.4"/><circle cx="12" cy="12" r="1.2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  send: '<path d="M4 12l16-8-6 16-2.5-5.5z"/><path d="M11.5 14.5L20 4"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/><path d="M4 4l16 16" opacity=".7"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
  expand: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  chevL: '<path d="M15 5l-7 7 7 7"/>',
  chevR: '<path d="M9 5l7 7-7 7"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  agent: '<rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3v4M9.5 12h.01M14.5 12h.01M9.5 15h5"/><path d="M2 11.5v3M22 11.5v3"/>',
  data: '<path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/>',
  analytics: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/><circle cx="19" cy="8" r="1"/>',
  knowledge: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6M9 12h4"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  stack: '<path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8z"/><path d="M3.5 12l8.5 4.5 8.5-4.5"/><path d="M3.5 16l8.5 4.5 8.5-4.5"/>',
  chat: '<path d="M20.5 11.5c0 4.2-3.8 7.5-8.5 7.5-1.3 0-2.5-.2-3.6-.7L4 19.8l1.2-3.6c-1-1.3-1.7-2.9-1.7-4.7C3.5 7.3 7.3 4 12 4s8.5 3.3 8.5 7.5z"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.3"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.3"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.3"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.3"/>',
  code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
  lab: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/><path d="M12 3v3M21 12h-3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .6 3.2 2.2 3.8 5"/>',
  building: '<path d="M3 21h18M5 21V9l5-3v15M10 21V4l9 4v13M13 10h3M13 13h3M13 16h3M7 12h1M7 15h1"/>',
  openbook: '<path d="M12 6.5C10 4.8 7 4.3 3.5 4.8v13c3.5-.5 6.5 0 8.5 1.7 2-1.7 5-2.2 8.5-1.7v-13c-3.5-.5-6.5 0-8.5 1.7zM12 6.5v13"/>'
};
/* the Everpure AI spark: two filled four-point stars, orange and mint, as on everpuredata.com */
const AI_SPARK = '<svg class="ic ic-aispark" viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF7023" d="M10 2.5c.6 4.6 2.6 6.6 7.2 7.2-4.6.6-6.6 2.6-7.2 7.2-.6-4.6-2.6-6.6-7.2-7.2 4.6-.6 6.6-2.6 7.2-7.2z"/><path fill="#C5E4CC" d="M18 13.5c.3 2.4 1.3 3.4 3.7 3.7-2.4.3-3.4 1.3-3.7 3.7-.3-2.4-1.3-3.4-3.7-3.7 2.4-.3 3.4-1.3 3.7-3.7z"/></svg>';
const ic = (name, cls = '') => `<svg class="ic ic-${name} ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.spark}</svg>`;
function hydrateIcons(root) { $$('[data-icon]', root).forEach(n => { if (!n.querySelector('svg')) n.insertAdjacentHTML('afterbegin', ic(n.dataset.icon)); }); }
const iconOrSpark = name => (name === 'aispark' ? AI_SPARK : ic(name));
/* endorsed sub-brand lockup, e.g. "Portworx by Everpure" (placeholder mark until the official one is supplied) */
const endorsement = key => { const b = DATA.subBrands && DATA.subBrands[key]; return b ? `<span class="endorse" lang="en"><i class="endorse-mark" aria-hidden="true"></i>${esc(b.name)}<small>${esc(b.endorsement)}</small></span>` : ''; };
const placeholderTag = () => `<span class="ph-tag">${esc(tr('Placeholder'))}</span>`;

/* =====================================================================
   STATE
   ===================================================================== */
const freshState = () => ({ view: 'home', chat: { busy: false, epoch: 0, follow: [], history: [], sources: [], ctrl: null }, context: null });
let state = freshState();

/* =====================================================================
   NAVIGATION
   ===================================================================== */
const NAV = [
  { id: 'home', label: _t('Home'), icon: 'home' },
  { id: 'industries', label: _t('Industries'), icon: 'globe' },
  { id: 'learning', label: _t('Learning Paths'), icon: 'book' },
  { id: 'ask', label: _t('AI Copilot'), icon: 'chat' }
];
const VIEWS = NAV.map(n => n.id);
function renderNav() {
  $('#topNav').innerHTML = NAV.map(n => `<button class="tn-item" data-action="nav" data-view="${n.id}" data-label="${esc(tr(n.label))}">${esc(tr(n.label))}</button>`).join('');
  $('#railItems').innerHTML = NAV.map(n => `<button class="rail-btn" data-action="nav" data-view="${n.id}" aria-label="${esc(tr(n.label))}" title="${esc(tr(n.label))}">${ic(n.icon)}<span class="rail-label">${esc(tr(n.label))}</span></button>`).join('');
  markNav();
}
function markNav() {
  $$('.tn-item, .rail-btn[data-view]').forEach(b => { const on = b.dataset.view === state.view; b.classList.toggle('active', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
}
const RENDER = { home: renderHome, industries: renderIndustries, learning: renderLearning, ask: renderAskSide };
function navigate(view) {
  if (!VIEWS.includes(view)) view = 'home';
  state.view = view; document.body.dataset.view = view;
  $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + view));
  markNav();
  RENDER[view]();
  const sc = $('#view-' + view + ' .view-scroll'); if (sc) sc.scrollTop = 0;
  window.scrollTo(0, 0);
  scrollChat();
}
const pageHead = (kicker, title, text) => `<header class="xp-head"><p class="xp-kicker">${esc(kicker)}<b aria-hidden="true"></b></p><h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ''}</header>`;

/* =====================================================================
   HOME: exactly three primary sections
   ===================================================================== */
function renderHome() {
  $('#homeSections').innerHTML = DATA.sections.map((s, i) => `<button class="ep-card" data-action="open-section" data-view="${s.view}" style="--i:${i}">
      <span class="ep-card-ic">${iconOrSpark(s.icon)}</span>
      <span class="ep-card-go">${ic('arrow')}</span>
      <span class="ep-card-title">${esc(tr(s.title))}</span>
      <span class="ep-card-text">${esc(tr(s.text))}</span>
    </button>`).join('');
}
/* a home card opens its section by growing into the page from the card's own shape */
let revealing = false;
function openSection(view, card) {
  if (revealing) return;
  if (REDUCED || !card) { navigate(view); return; }
  revealing = true;
  const r = card.getBoundingClientRect(), W = innerWidth, H = innerHeight;
  const v = document.createElement('div'); v.className = 'ep-reveal'; v.setAttribute('aria-hidden', 'true');
  v.style.clipPath = `inset(${r.top}px ${W - r.right}px ${H - r.bottom}px ${r.left}px round ${getComputedStyle(card).borderTopLeftRadius})`;
  document.body.appendChild(v); v.getBoundingClientRect();
  v.style.clipPath = 'inset(0px 0px 0px 0px round 0px)';
  setTimeout(() => {
    navigate(view); v.classList.add('out');
    setTimeout(() => { v.remove(); revealing = false; }, 450);
  }, 600);
}

/* =====================================================================
   EXPLORE INDUSTRIES
   ===================================================================== */
/* the selection page and every industry page come from one data-driven template (industry.js,
   content in data/industries.js and data/industry-<id>.js) */
function renderIndustries() { window.EP_INDUSTRY.render($('#industriesRoot')); }

/* =====================================================================
   EXPLORE LEARNING PATHS
   ===================================================================== */
/* the paths page and the four path pages come from one data-driven template (learning.js,
   content in data/learning.js and data/path-<id>.js) */
function renderLearning() { window.EP_LEARN.render($('#learningRoot')); }

/* =====================================================================
   ASK AI COPILOT (side panel; the chat itself is a shared component)
   ===================================================================== */
function renderAskSide() {
  $('#askSide').innerHTML = `<div class="glass topic-group"><h4>${ic('spark')}${esc(tr('Start here'))}</h4>${DATA.copilot.suggestions.map(q => `<button class="topic-q" data-action="ask" data-q="${esc(q)}">${esc(tr(q))}</button>`).join('')}</div>
    <div class="glass topic-group"><h4>${ic('info')}${esc(tr('How this assistant works'))}</h4><p class="small">${esc(tr(LIVE() ? 'The AI Copilot answers from the content of this experience: the industries, use cases, architectures, customer stories and learning paths. It is AI-generated, so please confirm important details with the Everpure team. Please do not share personal or confidential information. Nothing is stored.' : 'The AI Copilot is offline. It shows the pages of this experience that match your question, without AI-generated answers. Nothing is stored.'))}</p></div>`;
}

/* =====================================================================
   OVERLAYS
   ===================================================================== */
let lastFocus = null;
function showOverlay(id) { const o = $('#' + id); if (!o.classList.contains('open')) { lastFocus = document.activeElement; o.classList.add('open'); } const f = o.querySelector('.modal-close, [data-autofocus], .btn-primary, .btn'); if (f) setTimeout(() => f.focus({ preventScroll: true }), 30); }
function hideOverlay(id) { const o = $('#' + id); if (!o.classList.contains('open')) return; o.classList.remove('open'); if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true }); }
function openModal({ icon, title, body, tag }) {
  $('#modalBox').innerHTML = `<button class="icon-btn modal-close" data-action="close-modal" aria-label="${esc(tr('Close'))}">${ic('close')}</button>
    <div class="modal-art"><div class="ma-content"><div class="ma-ic">${ic(icon)}</div><div>${tag === undefined ? placeholderTag() : tag}<h2 id="modalTitle">${esc(title)}</h2></div></div></div>
    <div class="modal-body">${body}</div>`;
  showOverlay('modal');
}

/* =====================================================================
   AI COPILOT CHAT (GDRFA chat framework; engine from copilot.js)
   ===================================================================== */
function chatInit() {
  const node = $('#chatTpl').content.firstElementChild.cloneNode(true); hydrateIcons(node); $('#chatLarge').appendChild(node); applyStatic(node);
  $('#chatForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#chatInput').value; if (state.chat.busy) { toast(tr('One moment, the assistant is still answering.')); return; } $('#chatInput').value = ''; updateSend(); sendQuestion(v); });
  $('#chatInput').addEventListener('input', updateSend);
  chatWelcome();
}
const LIVE = () => CONFIG.served && CONFIG.copilot && CONFIG.copilot.mode === 'live';
function chatStatus() { const el = $('#chatStatus'); if (el) el.textContent = tr(LIVE() ? 'Grounded in the Everpure Industry Navigator content' : 'Offline guide · AI answers are not available'); }
function updateSend() { $('#chatSend').disabled = state.chat.busy || !$('#chatInput').value.trim(); }
function scrollChat() { const l = $('#chatLog'); if (l) l.scrollTop = l.scrollHeight; }
/* New conversation (and the kiosk reset): stop any answer in progress and forget the conversation */
function chatWelcome() {
  if (state.chat.ctrl) { state.chat.ctrl.abort(); state.chat.ctrl = null; }
  state.chat.epoch++; state.chat.busy = false; state.chat.history = []; state.chat.sources = [];
  $('#chatLog').innerHTML = ''; chatStatus();
  appendBot(COPILOT.welcome(LIVE() ? 'live' : 'offline'), false, state.chat.epoch); setSuggestions(DATA.copilot.suggestions); updateSend();
}
/* suggestions: the four starters (English keys shown in the current language) or the copilot's own follow-up questions */
function setSuggestions(list) { state.chat.follow = list || []; $('#chatSuggest').innerHTML = state.chat.follow.map(q => `<button class="chip" data-action="ask" data-q="${esc(q)}" data-label="${esc(tr(q))}" data-inchat="1">${esc(tr(q))}</button>`).join(''); }
async function streamInto(el, text, animate, epoch) {
  if (!animate || REDUCED) { el.textContent = text; return; }
  for (let i = 0; i < text.length; i += 4) { if (epoch !== state.chat.epoch) return; el.textContent = text.slice(0, i + 4); scrollChat(); await wait(14); }
  el.textContent = text;
}
async function appendBot(reply, animate, epoch) {
  const b = document.createElement('div'); b.className = 'msg bot'; $('#chatLog').appendChild(b);
  for (const [type, val] of reply.blocks) {
    if (epoch !== state.chat.epoch) return;
    if (type === 'p') { const p = document.createElement('p'); b.appendChild(p); await streamInto(p, val, animate, epoch); }
    else if (type === 'ul') { const ul = document.createElement('ul'); b.appendChild(ul); for (const it of val) { const li = document.createElement('li'); ul.appendChild(li); await streamInto(li, it, animate, epoch); } }
    else if (type === 'note') { const n = document.createElement('div'); n.className = 'note'; n.textContent = val; b.appendChild(n); }
  }
  if (reply.actions && reply.actions.length) {
    const wrap = document.createElement('div'); wrap.className = 'msg-actions';
    reply.actions.forEach(a => { const btn = document.createElement('button'); btn.className = 'btn btn-sm ' + (a.gold ? 'btn-primary' : 'btn-ghost'); btn.dataset.action = a.action; if (a.view) btn.dataset.view = a.view; btn.textContent = a.label; wrap.appendChild(btn); });
    b.appendChild(wrap);
  }
  scrollChat();
}

/* the copilot's short markdown: paragraphs, "- " bullets and **bold**, always escaped */
function mdHTML(text) {
  const inline = t => esc(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const out = []; let list = null;
  for (const raw of String(text).split('\n')) {
    const line = raw.trim(); if (!line) { list = null; continue; }
    const m = line.match(/^[-•*]\s+(.*)$/) || line.match(/^\d+[.)]\s+(.*)$/);
    if (m) { if (!list) { list = []; out.push(list); } list.push(inline(m[1])); }
    else { list = null; out.push(`<p>${inline(line.replace(/^#+\s*/, ''))}</p>`); }
  }
  return out.map(x => (Array.isArray(x) ? `<ul>${x.map(li => `<li>${li}</li>`).join('')}</ul>` : x)).join('');
}
/* navigation cards: what kind of page it is, and where it opens */
const CARD = {
  industry: { icon: 'globe', label: _t('Explore Industry') }, usecase: { icon: 'target', label: _t('View Use Case') },
  architecture: { icon: 'hub', label: _t('Explore Interactive Architecture') }, story: { icon: 'award', label: _t('View Customer Success Story') },
  path: { icon: 'book', label: _t('Open Learning Path') }, module: { icon: 'openbook', label: _t('Open Learning Module') }, scenario: { icon: 'hub', label: _t('Explore Learning Scenario') }
};
const KIND = { proposed: _t('Proposed use case'), documented: _t('Documented customer story'), illustrative: _t('Illustrative scenario') };
function cardHTML(c) {
  const k = CARD[c.type]; if (!k) return '';
  const icon = window.EP_FLOW ? window.EP_FLOW.icon(k.icon) : ic(k.icon);
  return `<button class="cp-card" data-action="go" data-nav="${esc(JSON.stringify(c.nav))}"><span class="cp-card-ic">${icon}</span><span class="cp-card-txt"><small>${esc(tr(k.label))}${KIND[c.kind] ? ` · ${esc(tr(KIND[c.kind]))}` : ''}</small><b>${esc(ctxText(c.title))}</b></span>${ic('arrow', 'cp-go')}</button>`;
}
function sourcesHTML(list) {
  if (!list || !list.length) return '';
  return `<div class="cp-srcs"><small>${esc(tr('Sources'))}</small>${list.map(s => { state.chat.sources.push(s); return `<button class="cp-src" data-action="cp-src" data-i="${state.chat.sources.length - 1}">${ic('link')}<span>${esc(ctxText(s.title) || ctxText(s.publisher))}</span></button>`; }).join('')}</div>`;
}
function openSourceQR(s) {
  openModal({ icon: 'link', tag: `<span class="ph-tag">${esc(ctxText(s.publisher))}</span>`, title: ctxText(s.title),
    body: `<div class="cp-qr"><canvas id="cpQr" width="300" height="300" aria-hidden="true"></canvas><div><p>${esc(tr('Scan to open the source on your phone'))}</p><p class="small" dir="ltr">${esc(s.url)}</p></div></div>` });
  try { const x = $('#cpQr').getContext('2d'); x.fillStyle = '#FFF5E3'; x.fillRect(0, 0, 300, 300); window.EP_QR.draw(x, window.EP_QR.encode(s.url), 0, 0, 300, '#0F0E0D'); } catch (e) { const c = $('#cpQr'); if (c) c.remove(); }
}
const CP_ERR = {
  rate_limited: _t('The AI service is busy right now. Please try again in a moment.'), timeout: _t('The answer took too long. Please try again.'),
  unreachable: _t('The AI service cannot be reached right now.'), not_authorised: _t('The AI service is not available right now.'), api_error: _t('The AI service is not available right now.'),
  error: _t('Something went wrong. Please try again.'), interrupted: _t('The answer was interrupted. Please ask again.'), declined: _t('I can’t help with that here. Please ask about Everpure, data infrastructure, the industries or the learning paths.'),
  busy: _t('Many visitors are asking at once. Please try again in a moment.'), limit: _t('You have asked many questions in a short time. Please wait a moment.')
};
const OFFLINE_NOTE = { not_configured: _t('AI answers are not available right now. These pages of the experience match your question.') };

/* one question: streamed from POST /api/copilot/chat (Server-Sent Events); the local guide if the server is unreachable */
async function sendQuestion(raw, label) {
  const q = cleanText(raw, 600);
  if (!q) return;
  if (state.chat.busy) { toast(tr('One moment, the assistant is still answering.')); return; }
  const epoch = state.chat.epoch; state.chat.busy = true; updateSend();
  const u = document.createElement('div'); u.className = 'msg user'; u.textContent = cleanText(label, 600) || q; $('#chatLog').appendChild(u);
  setSuggestions([]);
  const typing = document.createElement('div'); typing.className = 'msg bot typing'; typing.setAttribute('aria-label', tr('The assistant is typing')); typing.innerHTML = '<i></i><i></i><i></i>'; $('#chatLog').appendChild(typing); scrollChat();
  const finish = follow => { if (epoch !== state.chat.epoch) return; state.chat.busy = false; state.chat.ctrl = null; updateSend(); setSuggestions(follow && follow.length ? follow : DATA.copilot.suggestions); scrollChat(); };
  const local = async () => { typing.remove(); const reply = COPILOT.answer(q); await appendBot(reply, true, epoch); finish(reply.follow); };
  if (!CONFIG.served) { await wait(REDUCED ? 100 : 500); if (epoch === state.chat.epoch) await local(); return; }

  const ctrl = new AbortController(); state.chat.ctrl = ctrl;
  const history = state.chat.history.slice(-8);
  let res;
  try {
    res = await fetch('api/copilot/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal, cache: 'no-store',
      body: JSON.stringify({ message: q, history, context: state.context, lang: I18N.lang }) });
  } catch (e) { if (epoch === state.chat.epoch) await local(); return; }
  if (epoch !== state.chat.epoch) return;
  if (!res.ok || !res.body) {
    typing.remove();
    const code = res.status === 429 ? 'limit' : res.status === 503 ? 'busy' : 'error';
    await appendBot({ blocks: [['p', tr(CP_ERR[code])]] }, false, epoch); finish(); return;
  }

  /* the answer bubble, filled as the text arrives */
  const b = document.createElement('div'); b.className = 'msg bot cp';
  b.innerHTML = `<div class="cp-body"></div><details class="cp-more" hidden><summary>${ic('info')}<span>${esc(tr('Technical detail'))}</span></summary><div class="cp-more-body"></div></details><div class="cp-cards"></div><div class="cp-foot"></div>`;
  const text = { answer: '', details: '' }; let shown = false, raf = 0, offline = false;
  const paint = () => { raf = 0; if (epoch !== state.chat.epoch) return; b.querySelector('.cp-body').innerHTML = mdHTML(text.answer); if (text.details.trim()) { const d = b.querySelector('.cp-more'); d.hidden = false; d.querySelector('.cp-more-body').innerHTML = mdHTML(text.details); } scrollChat(); };
  const show = () => { if (shown) return; shown = true; typing.remove(); $('#chatLog').appendChild(b); };
  let follow = [];
  const handle = (event, data) => {
    if (epoch !== state.chat.epoch) return;
    if (event === 'delta' && (data.section === 'answer' || data.section === 'details')) { show(); text[data.section] += data.text; if (!raf) raf = requestAnimationFrame(paint); }
    else if (event === 'meta') {
      show(); paint();
      b.querySelector('.cp-cards').innerHTML = (data.actions || []).map(cardHTML).join('');
      b.querySelector('.cp-foot').innerHTML = sourcesHTML(data.sources) + `<p class="cp-ai">${ic('info')}<span>${esc(tr('AI-generated from Everpure Industry Navigator content. Please confirm important details with the Everpure team.'))}</span></p>`;
      follow = data.follow || [];
    } else if (event === 'offline') {
      offline = true; show(); b.classList.add('cp-offline');
      const why = data.reason === 'not_configured' ? OFFLINE_NOTE.not_configured : CP_ERR[data.reason] || CP_ERR.error;
      b.querySelector('.cp-body').innerHTML = `<p class="cp-offline-tag">${ic('alert')}<span>${esc(tr('Offline guide'))}</span></p><p>${esc(tr(why))}</p>${data.reason !== 'not_configured' ? `<p>${esc(tr('These pages of the experience match your question.'))}</p>` : ''}`;
      b.querySelector('.cp-cards').innerHTML = (data.items || []).map(cardHTML).join('') || `<p class="small">${esc(tr('Please explore the industries or the learning paths, or ask the Everpure team at the stand.'))}</p>`;
    } else if (event === 'error') {
      show(); const n = document.createElement('div'); n.className = 'note'; n.textContent = tr(CP_ERR[data.code] || CP_ERR.error); b.querySelector('.cp-foot').appendChild(n);
    }
    scrollChat();
  };
  try {
    const reader = res.body.getReader(), dec = new TextDecoder(); let buf = '';
    for (;;) {
      const { value, done } = await reader.read(); if (done) break;
      buf += dec.decode(value, { stream: true });
      let i; while ((i = buf.indexOf('\n\n')) >= 0) {
        const block = buf.slice(0, i); buf = buf.slice(i + 2);
        const ev = (block.match(/^event: (.*)$/m) || [])[1], dl = (block.match(/^data: (.*)$/m) || [])[1];
        if (ev && dl) { try { handle(ev, JSON.parse(dl)); } catch (e) { /* ignore a malformed event */ } }
      }
    }
  } catch (e) { if (epoch !== state.chat.epoch) return; handle('error', { code: 'interrupted' }); }
  if (epoch !== state.chat.epoch) return;
  if (!shown) { typing.remove(); await appendBot({ blocks: [['p', tr(CP_ERR.error)]] }, false, epoch); }
  if (raf) { cancelAnimationFrame(raf); paint(); }
  if (!offline && text.answer.trim()) state.chat.history.push({ role: 'user', text: q }, { role: 'assistant', text: (text.answer + (text.details.trim() ? '\n\n' + text.details : '')).slice(0, 2400) });
  finish(follow);
}
/* a navigation card from the copilot: open the page, checked against the content that is loaded */
function goTo(nav) {
  if (!nav || typeof nav !== 'object') return;
  if (['industry', 'usecase', 'architecture', 'story'].includes(nav.type)) {
    if (!window.EP_INDUSTRY.ready().includes(nav.industry)) return;
    const tab = { industry: 'challenges', usecase: 'usecases', architecture: 'architecture', story: 'stories' }[nav.type];
    if (!window.EP_INDUSTRY.goto({ id: nav.industry, tab, open: nav.useCase || null, story: nav.story || null })) return;
    navigate('industries'); window.EP_INDUSTRY.focus();
  } else if (['path', 'module', 'scenario'].includes(nav.type)) {
    if (!window.EP_LEARN.goto({ id: nav.path, sec: nav.section || 'm0' })) return;
    navigate('learning'); window.EP_LEARN.focus();
  }
}

/* the copilot context: what is on screen, handed to the copilot with every question. Industries:
   { industryId, industry: {en, ar}, useCaseId, useCase: {en, ar} | null, tab }. Learning paths:
   { kind: 'learning', pathId, path: {en, ar}, moduleId, module: {en, ar} | null, section, sectionTitle }.
   The configured copilot backend receives the same object (see copilot.js). */
const ctxText = o => (o ? (I18N.lang === 'ar' ? o.ar || o.en : o.en) : '');
function setCopilotContext(ctx) { state.context = ctx || null; renderChatContext(); }
function renderChatContext() {
  const el = $('#chatCtx'); if (!el) return;
  const c = state.context;
  el.hidden = !c;
  const main = c && (c.industry || c.path), sub = c && (c.useCase || c.module || c.sectionTitle);
  el.innerHTML = c ? `${ic(c.kind === 'learning' ? 'openbook' : 'target')}<span><small>${esc(tr('Context'))}</small>${esc(ctxText(main))}${sub ? ` · ${esc(ctxText(sub))}` : ''}</span>
    <button class="icon-btn" data-action="ctx-clear" aria-label="${esc(tr('Clear context'))}" title="${esc(tr('Clear context'))}">${ic('close')}</button>` : '';
}
/* "Ask AI Copilot about this" on an industry or learning path page */
function askWithContext(ctx) {
  if (!ctx) return;
  setCopilotContext(ctx);
  if (ctx.kind === 'learning') {
    const what = ctx.module || ctx.sectionTitle;
    navigate('ask'); sendQuestion('Tell me more about this learning path', what ? tr('Tell me more about “{m}”', { m: ctxText(what) }) : tr('Tell me more about {p}', { p: ctxText(ctx.path) })); return;
  }
  const q = ctx.useCase ? 'Tell me how Everpure supports this use case' : 'Tell me how Everpure supports this industry';
  const label = ctx.useCase ? tr('How does Everpure support “{u}”?', { u: ctxText(ctx.useCase) }) : tr('How does Everpure support {i}?', { i: ctxText(ctx.industry) });
  navigate('ask'); sendQuestion(q, label);
}

/* =====================================================================
   LANGUAGE: English / Arabic (right to left)
   ===================================================================== */
let START_LANG = 'en';
function applyStatic(root = document) {
  $$('[data-i18n]', root).forEach(el => { el.textContent = tr(el.dataset.i18n); });
  $$('[data-i18n-aria]', root).forEach(el => el.setAttribute('aria-label', tr(el.dataset.i18nAria)));
  $$('[data-i18n-title]', root).forEach(el => el.setAttribute('title', tr(el.dataset.i18nTitle)));
  $$('[data-i18n-placeholder]', root).forEach(el => el.setAttribute('placeholder', tr(el.dataset.i18nPlaceholder)));
  const other = I18N.lang === 'ar' ? 'en' : 'ar', hint = tr(other === 'ar' ? 'Switch to Arabic' : 'Switch to English');
  $$('[data-action="lang"]').forEach(b => { b.textContent = other === 'ar' ? 'العربية' : 'English'; b.lang = other; b.title = hint; b.setAttribute('aria-label', hint); });
}
function setLang(lang, opts = {}) {
  lang = lang === 'ar' ? 'ar' : 'en';
  const changed = lang !== I18N.lang;
  I18N.setLang(lang);
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  applyStatic();
  if (changed && HOME_FX) HOME_FX.layout(); // the emblem and honeycomb mirror with the reading direction
  if ((!changed && !opts.force) || opts.render === false) return;
  renderNav(); RENDER[state.view](); NEWS.html = ''; renderTicker(); renderChatContext(); chatStatus();
  if (!$('#chatLog .msg.user')) chatWelcome(); else setSuggestions(state.chat.follow);
  tickClock();
}

/* =====================================================================
   RESET + INACTIVITY (public kiosk: clear the visit for the next visitor)
   ===================================================================== */
function resetExperience(silent) {
  ['modal', 'confirm', 'idle'].forEach(hideOverlay);
  if (state.chat.ctrl) state.chat.ctrl.abort(); // stop an answer in progress
  state = freshState();
  window.EP_INDUSTRY.reset(); window.EP_LEARN.reset(true); renderChatContext();
  if (I18N.lang !== START_LANG) { setLang(START_LANG, { render: false }); NEWS.html = ''; renderTicker(); }
  renderNav();
  $('#chatInput').value = ''; chatWelcome();
  navigate('home');
  if (!silent) toast(tr('Experience reset. Ready for the next visitor.'));
}
let lastActivity = Date.now();
['pointerdown', 'keydown', 'wheel', 'touchstart', 'input'].forEach(ev => document.addEventListener(ev, () => { lastActivity = Date.now(); if ($('#idle').classList.contains('open')) hideOverlay('idle'); }, { passive: true, capture: true }));
const isPristine = () => $('#chatLog').querySelectorAll('.msg.user').length === 0;
function idleTick() {
  const idle = (Date.now() - lastActivity) / 1000, WARN = CONFIG.idleWarnSeconds, RESET = CONFIG.idleResetSeconds;
  if (isPristine()) {
    if (idle >= RESET && (state.view !== 'home' || $('#modal').classList.contains('open') || I18N.lang !== START_LANG)) { resetExperience(true); lastActivity = Date.now(); }
    return;
  }
  if (idle >= RESET) { resetExperience(true); lastActivity = Date.now(); toast(tr('Session cleared after inactivity.')); }
  else if (idle >= WARN) { $('#idleCount').textContent = Math.ceil(RESET - idle); if (!$('#idle').classList.contains('open')) showOverlay('idle'); }
}

/* =====================================================================
   ACTIONS (event delegation: every button maps to one entry here)
   ===================================================================== */
let toastTimer = 0;
function toast(msg) { const t = $('#toast'); t.innerHTML = ic('info') + '<span></span>'; t.querySelector('span').textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3600); }
function confirmDialog({ icon = 'alert', title, text, ok, onOk }) {
  $('#confirmBox').innerHTML = `<div class="dialog-ic">${ic(icon)}</div><h3 id="confirmTitle">${esc(title)}</h3><p>${esc(text)}</p><div class="modal-actions"><button class="btn btn-ghost" data-action="confirm-cancel">${esc(tr('Cancel'))}</button><button class="btn btn-primary" data-action="confirm-ok" data-autofocus>${esc(ok)}</button></div>`;
  confirmDialog.onOk = onOk; showOverlay('confirm');
}
const ACTIONS = {
  nav: d => { hideOverlay('modal'); if (d.view === 'industries' && state.view === 'industries') window.EP_INDUSTRY.reset(); if (d.view === 'learning' && state.view === 'learning') window.EP_LEARN.reset(); navigate(d.view); },
  'open-section': (d, el) => { if (d.view === 'industries') window.EP_INDUSTRY.reset(); if (d.view === 'learning') window.EP_LEARN.reset(); openSection(d.view, el); },
  'ctx-clear': () => setCopilotContext(null),
  'close-modal': () => hideOverlay('modal'),
  ask: d => { const label = d.label || tr(d.q); if (d.inchat) { sendQuestion(d.q, label); return; } hideOverlay('modal'); if (state.view !== 'ask') navigate('ask'); sendQuestion(d.q, label); },
  'chat-clear': () => chatWelcome(),
  go: d => { let nav = null; try { nav = JSON.parse(d.nav); } catch (e) { return; } goTo(nav); },
  'cp-src': d => { const s = state.chat.sources[+d.i]; if (s) openSourceQR(s); },
  lang: () => setLang(I18N.lang === 'ar' ? 'en' : 'ar'),
  mic: () => toast(tr('Voice input is not enabled yet. Please type your question or tap a suggestion.')),
  reset: () => confirmDialog({ icon: 'reset', title: tr('Reset the experience?'), text: tr('This clears the conversation and returns to the start screen.'), ok: tr('Reset'), onOk: () => resetExperience(false) }),
  'reset-now': () => resetExperience(false),
  'idle-continue': () => { lastActivity = Date.now(); hideOverlay('idle'); },
  'confirm-ok': () => { const fn = confirmDialog.onOk; confirmDialog.onOk = null; hideOverlay('confirm'); if (fn) fn(); },
  'confirm-cancel': () => { confirmDialog.onOk = null; hideOverlay('confirm'); }
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) { if (e.target.id === 'modal') hideOverlay('modal'); else if (e.target.id === 'confirm') ACTIONS['confirm-cancel'](); return; }
  if (el.disabled) return;
  const fn = ACTIONS[el.dataset.action]; if (fn) { e.preventDefault(); fn(el.dataset, el, e); }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('#confirm').classList.contains('open')) ACTIONS['confirm-cancel']();
  else if ($('#modal').classList.contains('open')) hideOverlay('modal');
});

/* =====================================================================
   INIT
   ===================================================================== */
/* clock: the header and the home stage each show the time and date in the kiosk's time zone */
function tickClock() {
  const d = new Date(), tz = CONFIG.timezone || undefined;
  const time = `${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz })}<small>${String(d.getSeconds()).padStart(2, '0')}</small>`;
  const date = d.toLocaleDateString(LOCALE(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: tz });
  $$('.js-clock-time').forEach(el => { el.innerHTML = time; });
  $$('.js-clock-date').forEach(el => { el.textContent = date; });
}

/* news bar: live headlines from GET /api/news (publishers' feeds, read server-side by server/news.js).
   Nothing is made up: with no live or cached headlines the bar says so and tries again. */
const NEWS = { data: null, loading: CONFIG.served, timer: 0, html: '' };
const fmtNewsDate = (iso, lang) => { const d = new Date(iso), o = { day: 'numeric', month: 'short', timeZone: CONFIG.timezone || undefined }; if (d.getFullYear() !== new Date().getFullYear()) o.year = 'numeric'; return d.toLocaleDateString(lang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB', o); };
const fmtNewsUpdated = iso => { const d = new Date(iso), tz = CONFIG.timezone || undefined, same = d.toLocaleDateString('en-GB', { timeZone: tz }) === new Date().toLocaleDateString('en-GB', { timeZone: tz }); return d.toLocaleString(LOCALE(), { ...(same ? {} : { day: 'numeric', month: 'short' }), hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: tz }); };
function tickerHTML() {
  const run = inner => hidden => `<div class="tk-run"${hidden ? ' aria-hidden="true"' : ''}>${inner(hidden)}</div>`;
  const live = NEWS.data && NEWS.data.items && NEWS.data.items.length ? NEWS.data : null;
  if (live) {
    const note = live.status === 'live' && live.updatedAt ? `<span class="tk-note tk-note-live">${esc(tr('Live feed · updated {t}', { t: fmtNewsUpdated(live.updatedAt) }))}</span>`
      : `<span class="tk-note">${esc(tr('Cached headlines'))}${live.updatedAt ? ' · ' + esc(tr('last update {t}', { t: fmtNewsUpdated(live.updatedAt) })) : ''}</span>`;
    return run(hidden => `${live.items.map(n => `<a class="tk-item" href="${esc(n.url)}" target="_blank" rel="noopener noreferrer" lang="${n.lang === 'ar' ? 'ar' : 'en'}" dir="${n.lang === 'ar' ? 'rtl' : 'ltr'}"${hidden ? ' tabindex="-1"' : ''}><span class="tk-cat tk-c-${esc(n.category)}">${esc(n.label)}</span><span class="tk-h">${esc(n.title)}</span><span class="tk-meta">${esc(n.source)} · <time datetime="${esc(n.publishedAt)}">${esc(fmtNewsDate(n.publishedAt, n.lang))}</time></span></a><i class="tk-sep" aria-hidden="true"></i>`).join('')}${note}<i class="tk-sep" aria-hidden="true"></i>`);
  }
  const msg = NEWS.loading ? tr('Loading the latest headlines…') : tr('Headlines will appear here when the kiosk is online.');
  return run(() => `<span class="tk-note tk-note-wait">${esc(msg)}</span><i class="tk-sep" aria-hidden="true"></i>`);
}
// a constant, unhurried reading speed (about 3.9 rem a second) whatever the screen size or number of headlines
function tickerPace() { const track = $('#tickerTrack'), run = track.firstElementChild; if (!run) return; const w = run.getBoundingClientRect().width, rem = parseFloat(getComputedStyle(document.documentElement).fontSize); if (w) track.style.animationDuration = `${(w / (rem * 3.9)).toFixed(1)}s`; }
function renderTicker() {
  const run = tickerHTML(), html = run(false) + run(true);
  if (html === NEWS.html) return; // unchanged: keep the crawl running smoothly
  NEWS.html = html; $('#tickerTrack').innerHTML = html; tickerPace();
}
function initTicker() {
  renderTicker();
  new ResizeObserver(tickerPace).observe($('#tickerTrack'));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(tickerPace);
  loadNews();
}
/* the server refreshes its feeds every NEWS_REFRESH_MINUTES; the kiosk asks for the current result well within that */
async function loadNews() {
  clearTimeout(NEWS.timer);
  if (!CONFIG.served) { NEWS.loading = false; renderTicker(); return; }
  let next = 10 * 60000;
  const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch('api/news', { cache: 'no-store', signal: ctrl.signal });
    const d = res.ok ? await res.json() : null;
    if (d && d.items && d.items.length) { NEWS.data = d; NEWS.loading = false; next = Math.min(10, d.refreshMinutes || 30) * 60000; }
    else if (d && d.status === 'loading') next = 20000; // the server is fetching its first headlines
    else { NEWS.loading = false; next = 5 * 60000; } // nothing live or cached yet: keep what is shown and try again
  } catch { NEWS.loading = false; next = 5 * 60000; } finally { clearTimeout(t); }
  renderTicker();
  NEWS.timer = setTimeout(loadNews, next);
}
async function loadRuntimeConfig() {
  if (!CONFIG.served) return;
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 4000);
  try {
    const res = await fetch('api/config', { cache: 'no-store', signal: ctrl.signal });
    if (!res.ok) return;
    const c = await res.json();
    ['timezone', 'defaultLang', 'idleWarnSeconds', 'idleResetSeconds', 'copilot'].forEach(k => { if (c[k] !== undefined) CONFIG[k] = c[k]; });
    if (c.preview === true) { CONFIG.served = false; CONFIG.copilot = { mode: 'offline' }; } // static preview (GitHub Pages): no server, so no API calls
  } catch (e) { /* offline: keep defaults */ } finally { clearTimeout(timer); }
}
let HOME_FX = null;
async function init() {
  await loadRuntimeConfig();
  const asked = new URLSearchParams(location.search).get('lang');
  START_LANG = asked === 'ar' || asked === 'en' ? asked : CONFIG.defaultLang === 'ar' ? 'ar' : 'en';
  setLang(START_LANG, { render: false, force: true });
  renderNav();
  hydrateIcons(document);
  HOME_FX = window.EP_HOMEFX.create({ stage: $('#epStage'), bg: $('#epBg'), fx: $('#epFx'), reduced: REDUCED });
  chatInit();
  initTicker();
  navigate('home');
  tickClock(); setInterval(tickClock, 1000);
  setInterval(idleTick, 1000);
}
init();
