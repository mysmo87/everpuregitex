'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const DATA = require('../public/data/experience.js');
const I18N = require('../public/i18n.js');
const COPILOT = require('../public/copilot.js');

const PUBLIC = path.join(__dirname, '..', 'public');
const read = f => fs.readFileSync(path.join(PUBLIC, f), 'utf8');

test('the landing page has exactly three primary sections', () => {
  assert.deepStrictEqual(DATA.sections.map(s => s.title), ['Explore Industries', 'Explore Learning Paths', 'Ask AI Copilot']);
  const views = read('index.html').match(/<section class="view[^"]*" id="view-([a-z]+)"/g).map(m => m.match(/view-([a-z]+)/)[1]);
  assert.deepStrictEqual(views, ['home', 'industries', 'learning', 'ask']);
  for (const s of DATA.sections) assert.ok(views.includes(s.view), s.view);
});

test('the four learning paths are listed and none is a placeholder', () => {
  assert.deepStrictEqual(DATA.learningPaths.map(p => p.id), ['modern-data-infrastructure', 'ai-data-intelligence', 'cloud-native-kubernetes', 'cyber-resilience']);
  assert.ok(DATA.learningPaths.every(x => !x.placeholder));
  assert.strictEqual(DATA.industries, undefined); // industries moved to data/industries.js
  assert.strictEqual(DATA.copilot.knowledge, 'experience-content'); // the server's knowledge index reads the content files directly
  assert.deepStrictEqual(DATA.copilot.suggestions, ['Explore My Industry', 'Discover Technologies', 'Solve a Business Challenge', 'Learn Something New']);
});

test('no GDRFA, SAS, passport, aviation or journey concepts remain in the experience', () => {
  const files = ['index.html', 'app.js', 'copilot.js', 'i18n.js', 'styles.css', 'data/experience.js'];
  const banned = /gdrfa|\bsas\b|passport|boarding|stamp|destination|flight|aviation|fekra|create your own journey|session schedule|wizard/i; // GITEX 2026 is the event this kiosk is shown at (added on request)
  for (const f of files) {
    // provenance comments may name the source project; everything a visitor can see or run may not
    const code = read(f).replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\s\/\/ .*$/gm, '')
      .replace(/<script src="data\/industry-[a-z-]+\.js"><\/script>/g, ''); // the agreed industries (aviation is one of them) load their own content files
    const hit = code.match(banned);
    assert.strictEqual(hit, null, `${f} mentions "${hit && hit[0]}"`);
  }
});

test('every interface string has an Arabic entry', () => {
  const keys = new Set();
  const src = ['app.js', 'copilot.js'].map(read).join('\n');
  for (const m of src.matchAll(/\btr\('((?:[^'\\]|\\.)*)'/g)) keys.add(m[1]);
  for (const m of src.matchAll(/_t\('((?:[^'\\]|\\.)*)'\)/g)) keys.add(m[1]);
  for (const m of read('index.html').matchAll(/data-i18n(?:-aria|-title|-placeholder)?="([^"]+)"/g)) keys.add(m[1].replace(/&amp;/g, '&'));
  for (const s of DATA.sections) { keys.add(s.title); keys.add(s.text); }
  for (const p of DATA.learningPaths) keys.add(p.title);
  for (const q of DATA.copilot.suggestions) keys.add(q);
  keys.delete('{n}');
  const missing = [...keys].filter(k => !Object.prototype.hasOwnProperty.call(I18N.AR, k));
  assert.deepStrictEqual(missing, []);
});

test('the browser fallback guide is labelled offline and never imitates an AI answer', () => {
  I18N.setLang('en');
  const c = COPILOT.create({ tr: I18N.tr, data: DATA });
  const live = c.welcome('live'), off = c.welcome('offline');
  assert.match(live.blocks[0][1], /Hello/);
  assert.ok(live.blocks.every(b => b[0] !== 'note'));
  assert.match(off.blocks.at(-1)[1], /^Offline guide/);
  assert.deepStrictEqual(off.follow, DATA.copilot.suggestions);
  assert.strictEqual(c.answer('Show me the industries').actions[0].view, 'industries');
  assert.strictEqual(c.answer('Tell me about Kubernetes').actions[0].view, 'learning');
  const fb = c.answer('What is the throughput of your flagship array?');
  assert.ok(fb.blocks.some(b => b[0] === 'note' && /AI answers are not available/.test(b[1])));
  assert.doesNotMatch(JSON.stringify(fb), /throughput|GB\/s|IOPS/);
  I18N.setLang('ar');
  assert.strictEqual(c.answer('اعرض لي القطاعات').actions[0].view, 'industries');
  assert.match(c.welcome('live').blocks[0][1], /مرحباً/);
  I18N.setLang('en');
});

test('Portworx is endorsed only on the relevant learning paths, never on the landing page', () => {
  assert.deepStrictEqual(DATA.subBrands.portworx, { name: 'Portworx', endorsement: 'by Everpure' });
  const endorsed = DATA.learningPaths.filter(p => p.endorsedBy === 'portworx').map(p => p.id);
  assert.deepStrictEqual(endorsed, ['cloud-native-kubernetes']);
  assert.ok(DATA.sections.every(s => !s.endorsedBy));
  const home = read('index.html').match(/id="view-home"[\s\S]*?<\/section>/)[0];
  assert.doesNotMatch(home, /portworx/i);
});

test('brand assets are self-hosted so the kiosk renders offline', () => {
  for (const f of ['fonts/plex-arabic-400.woff2', 'fonts/plex-arabic-600.woff2', 'fonts/plex-arabic-700.woff2', 'fonts/IBMPlexSansArabic-OFL.txt', 'home-fx.js'])
    assert.ok(fs.existsSync(path.join(PUBLIC, f)), f);
  const html = read('index.html');
  assert.match(html, /<symbol id="ep-logo"/);
  assert.doesNotMatch(html, /fonts\.googleapis\.com/);
});

test('the GitHub Pages preview publishes only public/ with no secrets, and runs without server APIs', () => {
  const wf = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'pages.yml'), 'utf8');
  assert.match(wf, /cp -R public\/\. _site\//);
  assert.match(wf, /"preview":true/);
  assert.doesNotMatch(wf, /secrets\.|ANTHROPIC|COPILOT_|\.env/);
  assert.match(read('app.js'), /c\.preview === true\) \{ CONFIG\.served = false;/);
});
