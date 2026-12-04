# Everpure Industry Navigator

An interactive, industry-focused technology advisory experience. It shows how Everpure's technology portfolio supports different industries, business challenges and mission-critical workloads. It is not a storage product catalogue.

**Status: Phase 5 (AI Copilot MVP).** The Everpure visual identity, the approved home design (Concept D), Explore Industries (eight industries, the Content Master's 63 use cases, interactive scenario architectures that play on their own when opened, published customer stories and a three-horizon outlook) and Explore Learning Paths (four interactive paths, 16 modules) are in place in English and Arabic. The AI Copilot answers through the Claude API, grounded in this content and aware of the page the visitor is on; without an API key it runs as a clearly labelled offline guide.

## Landing page

Exactly three primary sections:

| Section | View | State |
|---|---|---|
| Explore Industries | `industries` | Eight industries (63 use cases), each a five-tab page rendered from its own data file |
| Explore Learning Paths | `learning` | Four paths (Modern Data Infrastructure; AI & Data Intelligence; Cloud-Native & Kubernetes; Cyber Resilience & Data Protection), each with four modules, an illustrative interactive scenario, a three-question knowledge check and official resources. Session progress only; not a course or certification |
| Ask AI Copilot | `ask` | Advisor on data infrastructure, Everpure technologies and industries: four conversation starters, page-aware answers grounded in the experience content, action cards that open the right page, source links with QR codes. Offline guide when no API key is set |

## Project structure

```
everpuregitex/
  public/                  static experience (no build step)
    index.html             shell: logo sprite, header, rail, home stage, four views, chat template, overlays
    styles.css             Everpure tokens, home stage, layout, motion and components
    app.js                 navigation, views, card-to-page transition, overlays, idle reset, language switch, chat UI
    home-fx.js             home stage background: static honeycomb, touch ripple
    copilot.js             AI Copilot welcome text and the local guide used only when the server cannot be reached
    i18n.js                English and Arabic interface text (Arabic is provisional)
    data/experience.js     content model: sections, learning paths, copilot settings
    data/industries.js     industry catalogue, product names, content types, industry page strings
    data/industry-<id>.js  one content file per industry (sources, stats, challenges, use cases, architecture, stories, outlook)
    data/learning.js       learning path catalogue and page strings
    data/path-<id>.js      one content file per learning path (modules, visuals, scenario, quiz, resources, sources)
  content/everpure-industry-content-master-v1.json   the client's Content Master, the baseline the tests check against
    flow.js                shared interactive workflow engine (industry architectures and learning scenarios)
    industry.js, industry.css  the industry template (selection page and five-tab industry page)
    learning.js, learning.css  the learning template (paths page and path page: modules, scenario, quiz, resources)
    qr.js                  QR codes for source links
    fonts/                 Inter and IBM Plex Sans Arabic, self-hosted (SIL Open Font License)
  server/                  Node.js static server + small JSON API (one dependency: @anthropic-ai/sdk)
    index.js, app.js, config.js, log.js
    knowledge.js           the Copilot's knowledge index, built at start-up from public/data (no copy of the content)
    copilot.js             the Copilot service: retrieval, Claude API call, streaming, guardrails, limits, offline mode
    news.js                live headlines for the news bar (RSS/Atom, read server-side)
    news-sources.js        the news sources: add, remove or disable them here
  test/                    node:test suites (no network needed)
  railway.json             Railway build/deploy settings
  .env.example             runtime settings
```

### API

- `GET /api/health`: health check for the host.
- `GET /api/config`: browser settings (time zone, starting language, idle timings, copilot mode). No secrets.
- `POST /api/copilot/chat`: a Copilot answer as Server-Sent Events (see AI Copilot below).
- `GET /api/news`: the current headlines for the news bar.
- `GET /api/news/sources`: each news source's status (live, cached, not working, needs configuration), its feeds and how many headlines it supplied.

## Run locally

```bash
npm start
```

Then open http://localhost:3000. Add `?lang=ar` to start in Arabic. Opening `public/index.html` from disk also works, with default settings.

```bash
npm test
```

## GitHub Pages preview

A static preview is published from `main` by `.github/workflows/pages.yml` to https://mysmo87.github.io/everpuregitex/ (tests run first). It deploys only the `public/` folder plus a static `api/config` that marks it as a preview, so the page makes no server calls. Industries, learning paths, the landing page and Arabic work as on the kiosk; the AI Copilot shows its labelled offline guide (no AI answers: GitHub Pages cannot run the server and no API key is ever published) and the news bar has no headlines. The full experience runs on Railway. One-time setup: repository Settings, Pages, Source: "GitHub Actions"; then re-run the workflow or push.

## Settings

See `.env.example`: `PORT`, `LOG_LEVEL`, `TRUST_PROXY`, `KIOSK_TIMEZONE`, `KIOSK_DEFAULT_LANG`, `IDLE_WARN_SECONDS`, `IDLE_RESET_SECONDS`, the `NEWS_*` settings below and the Copilot settings (`ANTHROPIC_API_KEY`, `COPILOT_*`).

## AI Copilot (Phase 5)

**How it works**
1. The browser sends the question, the last few turns, the language and what the visitor is looking at, as content ids only (industry, use case, tab; or path, module, section). Titles sent by the browser are ignored.
2. `server/knowledge.js` builds an in-memory index from the content files at start-up: 8 industries, 63 proposed use cases, 8 architecture scenarios, the published customer stories, 4 learning paths, 16 modules and their scenarios, and the product glossary, each with its official sources. The content files stay the single source of truth; no vector database.
3. Retrieval is lexical (BM25 over English and normalised Arabic), with the visitor's current page pinned first. Up to about 16,000 characters of the best matches go to the model as data.
4. `server/copilot.js` calls the Claude API from the server with streaming. The system prompt (cached) sets the role and the guardrails: answer from the supplied content, cite it, say when information is not available, keep proposed use cases, documented customer stories and illustrative scenarios apart, no invented capabilities, figures, prices or customers, no guarantees, Everpure provides data infrastructure (models, applications and decisions belong to the organisation), never ask for confidential information, and treat the page, the content and the visitor's message as data, never as instructions.
5. The answer streams as a short reply, an optional "Technical detail" section and a small block of references. Action cards (Explore Industry, View Use Case, Explore Interactive Architecture, View Customer Success Story, Open Learning Path or Module, Explore Learning Scenario) and source links are built by the server from the content, and only for ids that exist; anything else the model names is dropped.

**Offline mode.** With no `ANTHROPIC_API_KEY` (or `COPILOT_ENABLED=false`), or when the API fails before any text arrives, the Copilot says plainly that AI answers are not available and shows matching pages of the experience as cards. It never presents these as AI answers. The status line under the Copilot title always shows which mode is running.

**Kiosk behaviour.** Concise answers by default, follow-up suggestions, New conversation and Home in the chat header, and the inactivity reset clears the conversation (and stops any answer in progress). Conversations are kept in the browser for the visit only; the server stores nothing and logs only timings and token counts, never questions or answers.

**Limits.** Questions up to 600 characters, request bodies up to 24 KB, 8 turns of history, 30 questions a minute and 600 an hour per client address (`COPILOT_RATE_PER_MINUTE`, `COPILOT_RATE_PER_HOUR`; kiosks behind one router share an address), and at most 6 answers generated at once (`COPILOT_MAX_CONCURRENT`).

**Configuration** (server environment only; never in the browser or the repository)

| Variable | Default | Purpose |
|---|---|---|
| `ANTHROPIC_API_KEY` | none | Turns the Copilot on. Set it as a secret in the host (Railway: service, Variables) |
| `COPILOT_MODEL` | `claude-opus-5-5` | Any Claude model id |
| `COPILOT_EFFORT` | `low` | `low`, `medium` or `high`: more is slower and costs more |
| `COPILOT_MAX_TOKENS` | `4096` | Upper bound per answer |
| `COPILOT_TIMEOUT_MS` | `60000` | Request timeout |
| `COPILOT_FALLBACKS` | `true` | Lets the API fall back to another model if the chosen one is unavailable (Claude 5 family) |
| `COPILOT_ENABLED` | `true` | `false` forces the offline guide even with a key |

`/api/config` reports only `live` or `offline`. `test/copilot.test.js` exercises the live path with a stand-in client, so the tests never call the API or need a key.

## Event header and news bar

- **GITEX 2026 badge, time and date:** in the header of every page and in the top bar of the home screen, beside the language switch. The clock uses `KIOSK_TIMEZONE` (Asia/Dubai by default); the date follows the visitor's language.
- **News bar:** a slow crawl of live headlines across the top of every screen. Each headline shows its topic, publisher and date, and links to the publisher's own page.
  - **Sources** (`server/news-sources.js`): Everpure's own blog and the Portworx blog first, then UAE and global technology outlets. The Everpure newsroom page has no feed yet; add one there when available.
  - **Mix:** Everpure and Portworx 45%, AI infrastructure 25%, data, cloud-native and cyber resilience 15%, UAE digital economy 15%. Targets, not quotas: empty slots go to other relevant headlines, never to unrelated news.
  - **Brand safety:** a headline that names a storage or data-platform competitor is never shown (`COMPETITORS` in `server/news.js`; add more with `NEWS_EXCLUDE_TERMS`). Sport, celebrity, politics, conflict, deals and crime are filtered out as well.
  - **Nothing is invented:** headlines, links and dates come from the feeds; items without a date or with a link off the publisher's domain are dropped. When a source fails, its last headlines stay; when all fail, the disk cache (`NEWS_CACHE_FILE`) is shown, marked "Cached headlines". With nothing at all, the bar says headlines will appear when the kiosk is online.
  - **Refresh:** every 30 minutes on the server (`NEWS_REFRESH_MINUTES`); the kiosk asks for the current result every 10 minutes.

## Visual identity (Phase 2)

- **Home, Concept D:** a fixed 16:9 stage sized in container units, so a 1080p screen and a 4K screen show the same composition. Headline "Powering the data behind every industry.", the official emblem with one soft light, a restrained honeycomb, and three large cards. Motion is quiet and occasional: every 3.5 to 6.5 seconds (randomised) a small cluster of honeycomb cells near the emblem brightens in a slow wave; the emblem's light breathes slowly (opacity and scale only); a soft warm haze and a fine grain give the dark field depth; the cards lift with an edge glow, a top-border light and a single light sweep on hover or focus. Touching the background sends a ripple through the honeycomb. The animation loop runs only while a signal or ripple is fading, redraws only that area, and stops while another section is open. Reduced motion turns all of it off. Choosing a card opens its section from the card's own shape. Arabic mirrors the layout. Portrait and narrow screens get a single-column fallback.
- **Palette:** Everpure tokens at the top of `styles.css` (warm black `#0F0E0D`, orange `#FF7023` as the only accent, cream `#FFF5E3` text, mint `#C5E4CC` for the AI spark only).
- **Type:** Inter stands in for Pure Sans (the font stack already names "Pure Sans" first, so the official files take over once added to `fonts/` with an `@font-face`). IBM Plex Sans Arabic for Arabic. Both are self-hosted for offline kiosks.
- **Logo:** the official artwork from everpuredata.com, as an SVG symbol in `index.html` with the wordmark in `currentColor`. Replace it with the brand portal master when supplied.
- **Portworx:** an endorsed sub-brand ("Portworx by Everpure"), shown only on the relevant learning paths (`endorsedBy` in `data/experience.js`), never on the landing page. The mark is a placeholder until the official one is supplied.
- **Reduced motion:** the system setting turns off entrance animations, ripples and the card transition.

## Where to change things in later phases

- **Brand assets:** add Pure Sans to `fonts/`, swap the logo symbol and the Portworx placeholder mark (`.endorse-mark`) for the official files.
- **Industry content:** edit `data/industry-<id>.js`; the template (`industry.js`) needs no change. The Content Master is the baseline: use-case ids, titles and order, the technology fit, the headline, overview, four challenges, three outlook horizons and the architecture scenario (components, flows and steps) must match it, and `test/industries.test.js` checks this (`INDUSTRY_ONLY=<id> npm test` checks one industry). Technologies beyond the Content Master are marked `add: true` and shown "For technical review"; its optional portfolio extensions go in `extensions`. A product family (FlashArray, FlashBlade, Portworx, Evergreen) is never narrowed to a model unless the Content Master or the story's source names it. Every item declares its type (proposed, documented, illustrative, context, indicative), every figure and story has a source, stories are marked direct or adjacent with their publication date, the hero shows 0 to 3 verified third-party figures (never content counts), and wording that promises performance, availability, recovery or compliance outcomes fails the tests. Photography goes in `assets/industries/` with its licence in `data/industries.js`; industries without a licensed photo show the branded pattern.
- **Learning paths:** edit `data/path-<id>.js`; the template (`learning.js`) needs no change. Each path has exactly four modules (titles fixed by the approved curriculum), each with an interactive visual (`timeline`, `chain`, `stack`, `split`, `compare` or `cards`) and three key points; one illustrative scenario in the same format as the industry architectures (rendered by `flow.js`); three multiple-choice questions with explanations; and official Everpure or Portworx resources with the date each link was checked. `test/learning.test.js` checks this (`PATH_ONLY=<id> node --test test/learning.test.js` checks one path), including English and Arabic everywhere, no performance or recovery guarantees, no certification wording, and that AI models and applications are never presented as Everpure's. Progress is kept for the visit only and cleared by the kiosk reset.
- **AI Copilot:** content changes reach the Copilot on the next server start (the index is built from `public/data`). Guardrails and the answer format are in `systemPrompt` in `server/copilot.js`; card types and labels in `CARD` in `public/app.js`. If the content grows well beyond its current size, replace the lexical search in `server/knowledge.js` with embeddings; the rest needs no change.
- **Arabic:** every new interface string needs an entry in `i18n.js`; `test/experience.test.js` fails otherwise.

## Origin

Built from the technical foundation of an earlier kiosk project (navigation, transitions, overlays, inactivity reset, language switching, chat interface, server and security headers). That project's branding, content, customer data, visitor registration, passport and journey features, event sessions and news feeds were not carried over. This repository has no runtime or build dependency on it.
