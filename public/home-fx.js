'use strict';
/* =====================================================================
   HOME STAGE BACKGROUND (Concept D, "The Connected Data Universe", approved)
   - a warm field with a restrained honeycomb that fades out from the emblem,
     rendered once per resize onto a static canvas
   - a honeycomb ripple where a visitor touches the background; the animation
     loop runs only while a ripple is fading, so the idle screen costs nothing
   The emblem and its light are positioned in CSS (styles.css, .ep-emblem); the
   centre used here must match: 66.5% / 38.5% of the stage, mirrored in Arabic.
   ===================================================================== */
(function () {
  const CX = 0.665, CY = 0.385;

  function create({ stage, bg, fx, reduced }) {
    const bx = bg.getContext('2d'), x = fx.getContext('2d');
    let W = 0, H = 0, D = 1, C = { x: 0, y: 0 }, HX = 0, cells = [], ripples = [], raf = 0;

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
      bx.lineWidth = Math.max(1, W / 1900); bx.lineJoin = 'round';
      for (const c of cells) { bx.beginPath(); hexPath(bx, c.x, c.y, HX * 0.94); bx.strokeStyle = `rgba(255,184,145,${(0.1 * c.f).toFixed(3)})`; bx.stroke(); }
    }
    function draw(now) {
      x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
      x.lineWidth = Math.max(1.2, W / 1500); x.lineJoin = 'round';
      ripples = ripples.filter(r => now - r.t0 < r.span + 1400);
      for (const r of ripples) for (const c of cells) {
        const d = Math.hypot(c.x - r.x, c.y - r.y); if (d > r.reach) continue;
        const age = (now - r.t0 - d / r.speed) / 900; if (age < 0 || age > 1) continue;
        const a = Math.sin(age * Math.PI) * (1 - d / r.reach) * 0.85 * (0.4 + c.f);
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
      buildCells(); drawBackground(); ripples = []; draw(performance.now());
    }

    stage.addEventListener('pointerdown', e => {
      if (reduced || e.target.closest('button, a, input')) return;
      const r = stage.getBoundingClientRect();
      ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: performance.now(), reach: W * 0.22, speed: W * 0.0011, span: 600 });
      if (!raf) raf = requestAnimationFrame(frame);
    });
    new ResizeObserver(layout).observe(stage);
    return { layout };
  }

  window.EP_HOMEFX = { create };
})();
