'use strict';
/* HTTP layer: static experience files + a small JSON API.
     GET  /api/health   liveness/readiness for health checks
     GET  /api/config   runtime settings for the browser (no secrets)
     GET  /api/news     live headlines for the news bar (see server/news.js)
     GET  /api/news/sources  which news sources are working, cached or need configuration
     POST /api/copilot/chat  AI Copilot answer, streamed as Server-Sent Events (see server/copilot.js)
   Reused from the GDRFA project's server/app.js (static serving, security headers,
   gzip, path-traversal guard), without its passport, proposal, avatar and
   recommender endpoints. No framework: Node's http module; the only dependency is the
   official Anthropic SDK, used server-side by the copilot. */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { MAX_BODY } = require('./copilot');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8'
};
const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.json', '.svg', '.txt']);

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'"
].join('; ');

function securityHeaders(req, res, trustProxy) {
  res.setHeader('Content-Security-Policy', CSP);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('X-Frame-Options', 'DENY');
  if (trustProxy && req.headers['x-forwarded-proto'] === 'https') res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
}

function sendJson(res, status, body, extraHeaders = {}) {
  const data = JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Length': Buffer.byteLength(data), ...extraHeaders });
  res.end(data);
}

/* read a small JSON body; anything larger than `max` bytes is refused */
function readJson(req, max) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    let over = false;
    req.on('data', c => { if (over) return; size += c.length; if (size > max) { over = true; chunks.length = 0; reject(Object.assign(new Error('too large'), { status: 413 })); } else chunks.push(c); }); // drained, not stored, so the 413 reaches the visitor
    req.on('end', () => { if (over) return; try { const v = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error('not an object'); resolve(v); } catch { reject(Object.assign(new Error('bad json'), { status: 400 })); } });
    req.on('error', reject);
  });
}
function clientKey(req, trustProxy) {
  const fwd = trustProxy && String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || req.socket.remoteAddress || 'unknown';
}

function createApp({ config, logger, news = null, copilot = null, publicDir, version }) {
  const root = path.resolve(publicDir);

  function notFound(res) { sendJson(res, 404, { error: 'Not found' }); }

  function serveStatic(req, res, pathname) {
    let rel;
    try { rel = decodeURIComponent(pathname); } catch { return sendJson(res, 400, { error: 'Bad path' }); }
    if (rel.endsWith('/')) rel += 'index.html';
    if (rel.split('/').some(seg => seg.startsWith('.'))) return notFound(res);
    const file = path.resolve(root, '.' + rel);
    if (file !== root && !file.startsWith(root + path.sep)) return notFound(res);
    fs.stat(file, (err, st) => {
      if (err || !st.isFile()) return notFound(res);
      const ext = path.extname(file).toLowerCase();
      const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'Last-Modified': st.mtime.toUTCString() };
      if (req.headers['if-modified-since'] && new Date(req.headers['if-modified-since']) >= new Date(st.mtime.toUTCString())) {
        res.writeHead(304, headers); return res.end();
      }
      const gzip = COMPRESSIBLE.has(ext) && /\bgzip\b/.test(String(req.headers['accept-encoding'] || '')) && st.size > 1024;
      if (gzip) { headers['Content-Encoding'] = 'gzip'; headers.Vary = 'Accept-Encoding'; } else headers['Content-Length'] = st.size;
      res.writeHead(200, headers);
      if (req.method === 'HEAD') return res.end();
      const stream = fs.createReadStream(file);
      stream.on('error', () => res.destroy());
      (gzip ? stream.pipe(zlib.createGzip()) : stream).pipe(res);
    });
  }

  return function handler(req, res) {
    const started = Date.now();
    securityHeaders(req, res, config.trustProxy);
    let pathname;
    try { pathname = new URL(req.url, 'http://localhost').pathname; } catch { return sendJson(res, 400, { error: 'Bad request' }); }
    res.on('finish', () => {
      if (pathname.startsWith('/api/')) logger.info('http', { method: req.method, path: pathname, status: res.statusCode, ms: Date.now() - started });
    });
    try {
      if (pathname === '/api/health') return sendJson(res, 200, { status: 'ok', version, news: news ? news.stats() : { enabled: false } });
      if (pathname === '/api/news' || pathname === '/api/news/sources') {
        if (!news) return sendJson(res, 200, { status: 'disabled', items: [] });
        return sendJson(res, 200, pathname === '/api/news' ? news.snapshot() : news.sourceReport());
      }
      if (pathname === '/api/config') {
        const k = config.kiosk;
        return sendJson(res, 200, {
          timezone: k.timezone, defaultLang: k.defaultLang,
          idleWarnSeconds: k.idleWarnSeconds, idleResetSeconds: k.idleResetSeconds,
          copilot: { mode: copilot ? copilot.mode : 'offline' }
        });
      }
      if (pathname === '/api/copilot/chat') {
        if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' }, { Allow: 'POST' });
        if (!copilot) return sendJson(res, 503, { error: 'Copilot not available' });
        if (!/^application\/json\b/i.test(String(req.headers['content-type'] || ''))) return sendJson(res, 415, { error: 'JSON expected' });
        return readJson(req, MAX_BODY)
          .then(body => copilot.chat(req, res, body, clientKey(req, config.trustProxy)))
          .then(r => { if (r && !res.headersSent) sendJson(res, r.status, { error: r.error }); })
          .catch(err => { if (!res.headersSent) sendJson(res, err.status || 500, { error: err.status === 413 ? 'Request too large' : err.status === 400 ? 'Bad request' : 'Internal error' }); else res.end(); if (!err.status) logger.error('copilot_unhandled', { detail: String(err && err.name) }); });
      }
      if (pathname.startsWith('/api/')) return notFound(res);
      if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { error: 'Method not allowed' }, { Allow: 'GET, HEAD' });
      return serveStatic(req, res, pathname);
    } catch (err) {
      logger.error('unhandled', { path: pathname, detail: String(err && err.message).slice(0, 300) });
      if (!res.headersSent) sendJson(res, 500, { error: 'Internal error' }); else res.destroy();
    }
  };
}

module.exports = { createApp, CSP };
