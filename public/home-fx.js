'use strict';
/* =====================================================================
   HOME STAGE BACKGROUND (Concept D, "The Connected Data Universe", approved)
   - a warm field with a restrained honeycomb that fades out from the emblem,
     rendered once per resize onto a static canvas
   - a quiet signal: every 3.5 to 6.5 seconds (randomised) a small cluster of
     cells near the emblem brightens in a slow wave and fades; only while the
     home screen is visible, never with reduced motion
   - a honeycomb ripple where a visitor touches the background
   - the animation loop runs only while a signal or ripple is fading, so the
     idle screen costs nothing in between
   - static atmosphere drawn once per resize: a warm haze behind the emblem side
     and a very fine grain, so the dark field reads as a surface, not flat black
   The emblem and its light are positioned in CSS (styles.css, .ep-emblem); the
   centre used here must match: 66.5% / 38.5% of the stage, mirrored in Arabic.
   ===================================================================== */
(function () {
  const CX = 0.665, CY = 0.385;

  function create({ stage, bg, fx, reduced }) {
    const bx = bg.getContext('2d'), x = fx.getContext('2d');
    let W = 0, H = 0, D = 1, C = { x: 0, y: 0 }, HX = 0, cells = [], ripples = [], raf = 0, timer = 0, grain = null;
    const view = stage.closest('.view');

    function hexPath(c, cx, cy, r) {
      c.moveTo(cx + r * Math.cos(-Math.PI / 6), cy + r * Math.sin(-Math.PI / 6));
      for (let k = 1; k <= 6; k++) { const a = Math.PI / 3 * k - Math.PI / 6; c.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); }
    }
    function buildCells() {
      cells = []; const w = Math.sqrt(3) * HX;
      for (let row = -1; row * 1.5 * HX < H + HX; row++) for (let col = -1; col * w < W + w; col++) {
        const cx = col * w + (row & 1 ? w / 2 : 0), cy = row * 1.5 * HX, d = Math.hypot(cx - C.x, (cy - C.y) * 1.15);
        const fade = Math.max(0, 1 - d / (W * 0.42)) * Math.max(0, Math.min(1, (H * 0.7 - cy) / (H * 0.25)));
        if (fade > 0.02) cells.push({ x: cx, y: cy, f: fade });
      }
    }
    function drawBackground() {
      bx.setTransform(D, 0, 0, D, 0, 0);
      const g = bx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0F0E0D'); g.addColorStop(.62, '#151312'); g.addColorStop(1, '#1C1816');
      bx.fillStyle = g; bx.fillRect(0, 0, W, H);
      const l = bx.createRadialGradient(C.x, C.y, 0, C.x, C.y, W * 0.5);
      l.addColorStop(0, 'rgba(213,93,29,.16)'); l.addColorStop(.45, 'rgba(213,93,29,.05)'); l.addColorStop(1, 'rgba(213,93,29,0)');
      bx.fillStyle = l; bx.fillRect(0, 0, W, H);
      // atmospheric depth: a soft, low warm haze on the emblem side, below and beyond it
      const side = C.x > W / 2 ? 1 : -1, hx = C.x + side * W * 0.16, hy = H * 0.86;
      const hz = bx.createRadialGradient(hx, hy, 0, hx, hy, W * 0.38);
      hz.addColorStop(0, 'rgba(150,62,22,.11)'); hz.addColorStop(.5, 'rgba(120,50,20,.045)'); hz.addColorStop(1, 'rgba(120,50,20,0)');
      bx.fillStyle = hz; bx.fillRect(0, 0, W, H);
      // a fine grain, barely visible, to keep large dark areas from banding
      if (!grain) {
        const g2 = document.createElement('canvas'); g2.width = g2.height = 160; const gx = g2.getContext('2d'), img = gx.createImageData(160, 160);
        for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
        gx.putImageData(img, 0, 0); grain = g2;
      }
      bx.save(); bx.globalAlpha = 0.022; bx.globalCompositeOperation = 'overlay'; bx.fillStyle = bx.createPattern(grain, 'repeat'); bx.fillRect(0, 0, W, H); bx.restore();
      bx.lineWidth = Math.max(1, W / 1900); bx.lineJoin = 'round';
      for (const c of cells) { bx.beginPath(); hexPath(bx, c.x, c.y, HX * 0.94); bx.strokeStyle = `rgba(255,184,145,${(0.1 * c.f).toFixed(3)})`; bx.stroke(); }
    }
    let dirty = [];
    function draw(now) {
      x.setTransform(D, 0, 0, D, 0, 0);
      // clear only what the last frame drew, so a small signal never repaints the whole screen
      if (dirty === null) x.clearRect(0, 0, W, H); else for (const b of dirty) x.clearRect(b[0], b[1], b[2], b[3]);
      x.lineWidth = Math.max(1.2, W / 1500); x.lineJoin = 'round';
      ripples = ripples.filter(r => now - r.t0 < r.span + r.dur + 500);
      dirty = ripples.map(r => { const m = r.reach + HX * 1.2; return [r.x - m, r.y - m, m * 2, m * 2]; });
      for (const r of ripples) for (const c of cells) {
        const d = Math.hypot(c.x - r.x, c.y - r.y); if (d > r.reach) continue;
        const age = (now - r.t0 - d / r.speed) / r.dur; if (age < 0 || age > 1) continue;
        const a = Math.sin(age * Math.PI) * (1 - d / r.reach) * r.amp * (0.4 + c.f);
        x.beginPath(); hexPath(x, c.x, c.y, HX * 0.94);
        x.strokeStyle = `rgba(255,136,72,${a.toFixed(3)})`; x.stroke();
        x.fillStyle = `rgba(255,112,35,${(a * 0.12).toFixed(3)})`; x.fill();
      }
    }
    function frame(now) { raf = 0; if (document.hidden) { ripples = []; draw(now); return; } draw(now); if (ripples.length) raf = requestAnimationFrame(frame); }

    function layout() {
      const r = stage.getBoundingClientRect(); if (!r.width || !r.height) return;
      D = Math.min(window.devicePixelRatio || 1, 2); W = r.width; H = r.height;
      for (const c of [bg, fx]) { c.width = Math.round(W * D); c.height = Math.round(H * D); }
      const rtl = document.documentElement.dir === 'rtl';
      C = { x: W * (rtl ? 1 - CX : CX), y: H * CY }; HX = W * 0.026;
      buildCells(); drawBackground(); ripples = []; dirty = null; draw(performance.now());
    }

    const homeVisible = () => !document.hidden && (!view || view.classList.contains('active'));
    function start() { if (!raf) raf = requestAnimationFrame(frame); }
    /* the quiet signal: a cell picked near the emblem, weighted to where the grid is visible */
    function signal() {
      timer = setTimeout(signal, 3500 + Math.random() * 3000);
      if (!homeVisible() || !cells.length || ripples.length) return;
      const pool = cells.filter(c => c.f > 0.35 && Math.hypot(c.x - C.x, c.y - C.y) > HX * 4.4);
      const c = pool[Math.floor(Math.random() * pool.length)]; if (!c) return;
      ripples.push({ x: c.x, y: c.y, t0: performance.now(), reach: HX * 3.4, speed: W * 0.00018, span: (HX * 3.4) / (W * 0.00018), dur: 1700, amp: 0.42 });
      start();
    }
    if (!reduced) timer = setTimeout(signal, 1800 + Math.random() * 1200);

    stage.addEventListener('pointerdown', e => {
      if (reduced || e.target.closest('button, a, input')) return;
      const r = stage.getBoundingClientRect();
      ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: performance.now(), reach: W * 0.22, speed: W * 0.0011, span: 600, dur: 900, amp: 0.85 });
      start();
    });
    new ResizeObserver(layout).observe(stage);
    return { layout };
  }

  window.EP_HOMEFX = { create };
})();
