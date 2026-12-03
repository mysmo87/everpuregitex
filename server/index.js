'use strict';
/* Entry point: `npm start`. Binds to $PORT on 0.0.0.0. */

const http = require('http');
const path = require('path');
const { loadConfig } = require('./config');
const { createLogger } = require('./log');
const { createApp } = require('./app');
const { createNews } = require('./news');
const { version } = require('../package.json');

let config;
try {
  config = loadConfig();
} catch (err) {
  process.stderr.write(JSON.stringify({ level: 'error', msg: 'invalid_configuration', detail: err.message }) + '\n');
  process.exit(1);
}
const logger = createLogger(config.logLevel);
const news = createNews({ config, logger });
const handler = createApp({ config, logger, news, publicDir: path.join(__dirname, '..', 'public'), version });
const server = http.createServer(handler);
server.requestTimeout = 30000;
server.headersTimeout = 20000;
server.keepAliveTimeout = 65000;

server.listen(config.port, config.host, () => {
  logger.info('server_started', { port: config.port, version, copilot: config.copilot.mode, trustProxy: config.trustProxy, news: { enabled: config.news.enabled, refreshMinutes: config.news.refreshMinutes } });
  news.start(); // first refresh now, then every NEWS_REFRESH_MINUTES
});

function shutdown(signal) {
  logger.info('shutting_down', { signal });
  news.stop();
  server.close(() => process.exit(0));
  server.closeIdleConnections && server.closeIdleConnections();
  setTimeout(() => process.exit(0), 10000).unref();
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
