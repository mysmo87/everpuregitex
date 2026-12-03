'use strict';
/* Runtime configuration, read from environment variables so the same build runs
   locally, in Docker or on Railway. Reused from the GDRFA project's server/config.js,
   reduced to the settings this experience uses today. See .env.example. */

function str(env, name, def) {
  const v = env[name];
  return v == null || String(v).trim() === '' ? def : String(v).trim();
}
function int(env, name, def, min, max) {
  const raw = str(env, name, null);
  if (raw == null) return def;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < min || n > max) throw new Error(`${name} must be an integer between ${min} and ${max} (got "${raw}")`);
  return n;
}
function bool(env, name, def) {
  const raw = str(env, name, null);
  if (raw == null) return def;
  if (/^(1|true|yes|on)$/i.test(raw)) return true;
  if (/^(0|false|no|off)$/i.test(raw)) return false;
  throw new Error(`${name} must be true or false (got "${raw}")`);
}
function oneOf(env, name, def, allowed) {
  const v = str(env, name, def);
  if (!allowed.includes(v)) throw new Error(`${name} must be one of ${allowed.join(', ')} (got "${v}")`);
  return v;
}
function list(env, name) {
  const raw = str(env, name, null);
  return raw == null ? [] : raw.split(',').map(s => s.trim()).filter(Boolean).slice(0, 100);
}
function timezone(env, name, def) {
  const v = str(env, name, def);
  try { new Intl.DateTimeFormat('en-GB', { timeZone: v }); } catch { throw new Error(`${name} must be an IANA time zone such as Asia/Dubai (got "${v}")`); }
  return v;
}

function loadConfig(env = process.env) {
  const copilotEnabled = bool(env, 'COPILOT_ENABLED', true);
  const onRailway = !!(env.RAILWAY_ENVIRONMENT_NAME || env.RAILWAY_ENVIRONMENT || env.RAILWAY_PROJECT_ID);
  const cfg = {
    port: int(env, 'PORT', 3000, 1, 65535),
    host: str(env, 'HOST', '0.0.0.0'),
    logLevel: oneOf(env, 'LOG_LEVEL', 'info', ['debug', 'info', 'warn', 'error']),
    trustProxy: bool(env, 'TRUST_PROXY', onRailway),
    kiosk: {
      timezone: timezone(env, 'KIOSK_TIMEZONE', 'Asia/Dubai'),
      defaultLang: oneOf(env, 'KIOSK_DEFAULT_LANG', 'en', ['en', 'ar']),
      idleWarnSeconds: int(env, 'IDLE_WARN_SECONDS', 75, 10, 3600),
      idleResetSeconds: int(env, 'IDLE_RESET_SECONDS', 90, 15, 3600)
    },
    // Live headlines for the news bar (server/news.js, sources in server/news-sources.js)
    news: {
      enabled: bool(env, 'NEWS_ENABLED', true),
      refreshMinutes: int(env, 'NEWS_REFRESH_MINUTES', 30, 5, 1440),
      maxItems: int(env, 'NEWS_MAX_ITEMS', 30, 5, 100),
      timeoutMs: int(env, 'NEWS_TIMEOUT_MS', 12000, 2000, 60000),
      verifyLinks: bool(env, 'NEWS_VERIFY_LINKS', true),
      cacheFile: str(env, 'NEWS_CACHE_FILE', require('path').join(require('os').tmpdir(), 'everpure-news-cache.json')),
      sourcesFile: str(env, 'NEWS_SOURCES_FILE', null),
      excludeTerms: list(env, 'NEWS_EXCLUDE_TERMS') // extra competitor or brand-safety terms, comma separated
    },
    // AI Copilot (server/copilot.js). Without ANTHROPIC_API_KEY it runs in offline mode:
    // it says so and offers matching pages of the experience. The key never reaches the browser.
    copilot: {
      apiKey: copilotEnabled ? str(env, 'ANTHROPIC_API_KEY', null) : null,
      model: str(env, 'COPILOT_MODEL', 'claude-opus-5-5'),
      effort: oneOf(env, 'COPILOT_EFFORT', 'low', ['low', 'medium', 'high', 'xhigh', 'max']),
      maxTokens: int(env, 'COPILOT_MAX_TOKENS', 4096, 512, 64000),
      timeoutMs: int(env, 'COPILOT_TIMEOUT_MS', 60000, 5000, 300000),
      fallbacks: bool(env, 'COPILOT_FALLBACKS', true),
      maxConcurrent: int(env, 'COPILOT_MAX_CONCURRENT', 6, 1, 100),
      ratePerMinute: int(env, 'COPILOT_RATE_PER_MINUTE', 30, 1, 1000),
      ratePerHour: int(env, 'COPILOT_RATE_PER_HOUR', 600, 1, 100000)
    }
  };
  if (cfg.kiosk.idleResetSeconds <= cfg.kiosk.idleWarnSeconds) throw new Error('IDLE_RESET_SECONDS must be greater than IDLE_WARN_SECONDS');
  if (!/^[a-z0-9][a-z0-9.-]{2,80}$/.test(cfg.copilot.model)) throw new Error('COPILOT_MODEL must be a model id such as claude-opus-5-5');
  return cfg;
}

module.exports = { loadConfig };
