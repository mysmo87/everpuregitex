# Everpure Experience

An interactive, industry-focused technology advisory experience. It shows how Everpure's technology portfolio supports different industries, business challenges and mission-critical workloads. It is not a storage product catalogue.

**Status: Phase 2 (brand and visual identity).** The Everpure visual identity and the approved home design, Concept D "The Connected Data Universe", are in place. Industry content, learning materials and Copilot knowledge are still placeholders and come in later phases.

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
    index.html             shell: logo sprite, header, rail, home stage, four views, chat template, overlays
    styles.css             Everpure tokens, home stage, layout, motion and components
    app.js                 navigation, views, card-to-page transition, overlays, idle reset, language switch, chat UI
    home-fx.js             home stage background: static honeycomb, touch ripple
    copilot.js             AI Copilot engine (placeholder; same reply format the chat UI expects)
    i18n.js                English and Arabic interface text (Arabic is provisional)
    data/experience.js     content model: sections, industry slots, learning paths, copilot settings
    fonts/                 Inter and IBM Plex Sans Arabic, self-hosted (SIL Open Font License)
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

## Visual identity (Phase 2)

- **Home, Concept D:** a fixed 16:9 stage sized in container units, so a 1080p screen and a 4K screen show the same composition. Headline "Powering the data behind every industry.", the official emblem with one soft light, a restrained honeycomb, and three large cards. Nothing moves while the screen is idle; touching the background sends a ripple through the honeycomb, and the ripple loop stops when it fades. Choosing a card opens its section from the card's own shape. Arabic mirrors the layout. Portrait and narrow screens get a single-column fallback.
- **Palette:** Everpure tokens at the top of `styles.css` (warm black `#0F0E0D`, orange `#FF7023` as the only accent, cream `#FFF5E3` text, mint `#C5E4CC` for the AI spark only).
- **Type:** Inter stands in for Pure Sans (the font stack already names "Pure Sans" first, so the official files take over once added to `fonts/` with an `@font-face`). IBM Plex Sans Arabic for Arabic. Both are self-hosted for offline kiosks.
- **Logo:** the official artwork from everpuredata.com, as an SVG symbol in `index.html` with the wordmark in `currentColor`. Replace it with the brand portal master when supplied.
- **Portworx:** an endorsed sub-brand ("Portworx by Everpure"), shown only on the relevant learning paths (`endorsedBy` in `data/experience.js`), never on the landing page. The mark is a placeholder until the official one is supplied.
- **Reduced motion:** the system setting turns off entrance animations, ripples and the card transition.

## Where to change things in later phases

- **Brand assets:** add Pure Sans to `fonts/`, swap the logo symbol and the Portworx placeholder mark (`.endorse-mark`) for the official files.
- **Industry content:** fill the `industries` slots in `data/experience.js` and extend `renderIndustries` / `openIndustry` in `app.js`.
- **Learning paths:** add modules to `learningPaths` in `data/experience.js` and extend `renderLearning` / `openPath`.
- **AI Copilot:** replace `create().answer` in `copilot.js` with a knowledge-backed engine (for example a new server endpoint) that returns the same `{ blocks, actions, follow }` shape. The chat interface needs no change.
- **Arabic:** every new interface string needs an entry in `i18n.js`; `test/experience.test.js` fails otherwise.

## Origin

Built from the technical foundation of an earlier kiosk project (navigation, transitions, overlays, inactivity reset, language switching, chat interface, server and security headers). That project's branding, content, customer data, visitor registration, passport and journey features, event sessions and news feeds were not carried over. This repository has no runtime or build dependency on it.
