# Everpure Experience

An interactive, industry-focused technology advisory experience. It shows how Everpure's technology portfolio supports different industries, business challenges and mission-critical workloads. It is not a storage product catalogue.

**Status: Phase 1 (foundation).** Structure, navigation, motion and the AI Copilot interface are in place. Branding, visual identity, industry content, learning materials and Copilot knowledge are placeholders and come in later phases.

## Landing page

Exactly three primary sections:

| Section | View | Phase 1 state |
|---|---|---|
| Explore Industries | `industries` | 6 placeholder industry slots, each opening a placeholder detail panel |
| Explore Learning Paths | `learning` | 7 agreed topics (Enterprise Storage, AI Infrastructure, Cloud-Native Technologies, Kubernetes, Data Protection, Disaster Recovery, Business Continuity), no materials yet |
| Ask AI Copilot | `ask` | Chat interface live; placeholder engine that guides visitors and claims no product knowledge |

## Project structure

```
everpuregitex/
  public/                  static experience (no build step)
    index.html             shell: header, rail, four views, chat template, overlays
    styles.css             layout, motion and components on placeholder colour tokens
    app.js                 navigation, views, overlays, idle reset, language switch, chat UI
    copilot.js             AI Copilot engine (placeholder; same reply format the chat UI expects)
    i18n.js                English and Arabic interface text (Arabic is provisional)
    data/experience.js     content model: sections, industry slots, learning paths, copilot settings
    fonts/                 Inter, self-hosted (SIL Open Font License, see Inter-OFL.txt)
  server/                  Node.js static server + small JSON API, zero dependencies
    index.js, app.js, config.js, log.js
  test/                    node:test suites (no network needed)
  railway.json             Railway build/deploy settings
  .env.example             runtime settings
```

### API

- `GET /api/health`: health check for the host.
- `GET /api/config`: browser settings (time zone, starting language, idle timings, copilot mode). No secrets.

## Run locally

```bash
npm start
```

Then open http://localhost:3000. Add `?lang=ar` to start in Arabic. Opening `public/index.html` from disk also works, with default settings.

```bash
npm test
```

## Settings

See `.env.example`: `PORT`, `LOG_LEVEL`, `TRUST_PROXY`, `KIOSK_TIMEZONE`, `KIOSK_DEFAULT_LANG`, `IDLE_WARN_SECONDS`, `IDLE_RESET_SECONDS`.

## Where to change things in later phases

- **Branding:** replace the colour tokens at the top of `styles.css`, the `.brand-mark` placeholder in `index.html`, and the typography variables.
- **Industry content:** fill the `industries` slots in `data/experience.js` and extend `renderIndustries` / `openIndustry` in `app.js`.
- **Learning paths:** add modules to `learningPaths` in `data/experience.js` and extend `renderLearning` / `openPath`.
- **AI Copilot:** replace `create().answer` in `copilot.js` with a knowledge-backed engine (for example a new server endpoint) that returns the same `{ blocks, actions, follow }` shape. The chat interface needs no change.
- **Arabic:** every new interface string needs an entry in `i18n.js`; `test/experience.test.js` fails otherwise.

## Origin

Built from the technical foundation of an earlier kiosk project (navigation, transitions, overlays, inactivity reset, language switching, chat interface, server and security headers). That project's branding, content, customer data, visitor registration, passport and journey features, event sessions and news feeds were not carried over. This repository has no runtime or build dependency on it.
