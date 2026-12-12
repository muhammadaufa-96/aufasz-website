# Enoxin web

The Enoxin digital ecosystem: a commercial-first master website for **Enoxin Development Sdn. Bhd.**, with **ezclinic by Enoxin** (healthcare, the flagship) and a cross-link to **e.cabinet by Enoxin** (manufacturing).

> **Status: Phase 1 (Foundation), development preview.** Not deployed. Prices are mock figures, contact details are placeholders, and nothing typed into the forms is sent or stored. See [what is pending](#pending-inputs).

| Document | What it is |
|---|---|
| [`PROJECT_BLUEPRINT.md`](PROJECT_BLUEPRINT.md) | Strategy, the source of truth (Master Blueprint V2.0) |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Architecture, dependencies, skills, phased roadmap, missing inputs |
| [`BRAND_GUIDELINES.md`](BRAND_GUIDELINES.md) | Logo use, colour, type, voice (draft for approval) |
| [`CLAUDE.md`](CLAUDE.md) / [`AGENTS.md`](AGENTS.md) | Permanent instructions for AI developers |
| [`CHANGELOG.md`](CHANGELOG.md) | What each phase delivered |

## Run it locally

Requires Node 22.6 or newer.

```bash
npm install
npm run dev            # http://localhost:3000 (English) and http://localhost:3000/ms (Bahasa Malaysia)
```

Production build and tests:

```bash
npm run build && npm run start     # serve the production build on :3000
npm test                           # type-check + 18 unit tests (estimator, planner, readiness)
npm run test:e2e                   # 60 browser checks against the running server, screenshots in test-results/
```

## Routes

English has no prefix; the same page in Bahasa Malaysia is under `/ms`.

| Route | Page |
|---|---|
| `/` | Commercial master homepage (healthcare-led) |
| `/healthcare` | ezclinic by Enoxin hub |
| `/healthcare/gp`, `/dental`, `/aesthetic`, `/specialist` | Clinic-type pages |
| `/healthcare/calculator` | EZ Estimate (prototype, mock rates) |
| `/healthcare/planner` | EZ Planner (prototype, conceptual zoning) |
| `/healthcare/ckaps` | EZ Check (prototype, information readiness) |
| `/healthcare/assistant` | EZ Assistant (prototype, scripted, no AI) |
| `/retail`, `/fnb`, `/office`, `/wellness` | Commercial industry pages |
| `/estimate` | Commercial estimator |
| `/contact` | Project brief form (validated, not sent) |
| `/projects` | Portfolio (awaiting approved photography) |
| `/ecabinet` | e.cabinet by Enoxin: Aufa's standalone page, served as static HTML from `public/ecabinet/` with its own BM/EN switch (`?lang=ms`/`?lang=en`). `/ms/ecabinet` redirects there |
| `/privacy` | Privacy notice placeholder |

Tools accept query parameters so they can link to each other, e.g. `/healthcare/calculator?type=dental&area=1400`.

## Project structure

```
app/[lang]/        Pages (Next.js App Router). proxy.ts maps "/" → /en and serves /ms
components/        UI. components/tools/ holds the interactive tools
content/           All copy, English and BM, type-checked to the same shape
lib/               Pure logic with unit tests: estimator and pricing engine (no rates), planner, readiness, i18n, site facts
public/brand/      Official Enoxin logo files (unchanged)
tests/unit/        node:test unit tests
tests/e2e/         Playwright smoke test
```

## Pending inputs

Everything that needs management approval is labelled on screen and kept in one place:

- `lib/site.ts`: production domain, site-visit fee confirmation, healthcare brand name. Phone, email, social links and CIDB grade are set from enoxin.my; WhatsApp 011-5854 7313, SSM 202501038295 and the Puncak Alam address are confirmed
- `content/projects.ts`: 22 projects, 17 from the enoxin.my portfolio and 5 recent handovers from Enoxin's Drive (Luma Clinic PJ, MediQ Gombak, Pearl Care Dental Kulim, Klinik Rasa Sihat Desa Coalfields, Osel Clinic KL). Photos in `public/projects/`, EXIF stripped. Higher-resolution originals of the older photos, and floor areas would improve it
- Rate card: the estimator prices from Enoxin's rate card on the server only. It is **not** in this public repo. Supply it as `RATE_CARD_JSON` (JSON or base64) on the host, or as `data/ratecard.json` locally (git-ignored). See [`docs/ARCHITECTURE.md` §6.1](docs/ARCHITECTURE.md#61-estimator-rate-card-phase-2b)

The full list is in [`docs/ARCHITECTURE.md` §7](docs/ARCHITECTURE.md#7-missing-inputs-management-approval-gates).
