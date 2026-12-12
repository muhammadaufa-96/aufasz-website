# Enoxin web: architecture proposal and roadmap

Status: **proposal, accepted for Phase 1 development** (December 2026).
Strategy source: [`PROJECT_BLUEPRINT.md`](../PROJECT_BLUEPRINT.md). If this file and the blueprint disagree, the blueprint wins.

## 1. What existed before Phase 1

| Location | Contents | Use for the website |
|---|---|---|
| `aufasz-website` (this repo) | Only the `frontend-design` skill | Becomes the website repo |
| `Hyperframes/assets/brand/` | Official Enoxin logo (metallic silver lockup with tagline) and mark, white and grey PNG | Copied to `public/brand/` unchanged |
| `Hyperframes/compositions/` | Enoxin social video compositions (Montserrat, yellow `#f5c22e` social accent) | Montserrat carried over as the display face. The yellow is a social-video accent and is **not** used on the website. Midnight navy and silver follow the blueprint |
| `aufa-punya-files/enoxin/` | Empty folder structure (projek, loa-bq, layout-pelan, dokumen) | Nothing to reuse yet |

No contact numbers, project photography, reviews, approved rates or CKAPS source documents exist in any repository. All of them are placeholders (see §7).

## 2. Architecture decision

**One Next.js app at the repo root, not a monorepo yet.** The blueprint allows "start simpler if a monorepo is unnecessary". Phase 1 had one frontend and no backend; Phase 2b adds one server route, `POST /api/estimate`, so the rate card never leaves the server. Pure-logic modules sit in `lib/` with no React imports, so they can move into `packages/estimator` and `packages/knowledge` when e.cabinet gets its own frontend (Phase 5) or the shared API arrives (Phase 3).

```
app/[lang]/                 EN at "/", BM at "/ms" (rewritten by proxy.ts)
  page.tsx                  /                    commercial master homepage
  healthcare/               /healthcare          ezclinic by Enoxin hub (light "clinic" theme)
    [clinic]/               /healthcare/gp|dental|aesthetic|specialist
    calculator/             EZ Estimate  (Enoxin rate card, priced on the server)
    planner/                EZ Planner   (prototype, conceptual zoning)
    ckaps/                  EZ Check     (prototype, information readiness)
    assistant/              EZ Assistant (prototype, scripted, no AI)
  [industry]/               /retail /fnb /office /wellness
  projects/ estimate/ contact/ privacy/
public/ecabinet/            e.cabinet page (static HTML + assets, Aufa's design); proxy.ts rewrites /ecabinet to it
app/api/estimate/           POST: range + section totals from the rate card (server only)
components/                 UI (server components by default; "use client" only for tools, nav, forms)
content/                    All copy, EN + BM, typed. No copy hard-coded in components
lib/                        Pure logic: i18n, site config, estimator, pricing engine (no rates), planner, readiness
data/                       git-ignored: ratecard.json (never committed)
public/brand/               Official logo files (do not edit)
tests/unit/                 node:test on lib/ (calculator maths, planner, readiness)
tests/e2e/                  Playwright smoke: every route × language, nav, tools, screenshots
docs/                       This file, design notes
```

### Routing and language

- `proxy.ts` (Next 16 middleware) rewrites un-prefixed paths to the internal `/en` segment, serves `/ms/...` directly, and 308-redirects `/en/...` back to the clean URL. This keeps `/healthcare` (the blueprint route) canonical for English and gives BM its own crawlable URLs.
- Every page sets `alternates.canonical` and `hreflang` (`en-MY`, `ms-MY`, `x-default`).
- `lib/i18n.ts → href(lang, path)` is the only way to build internal links.

### Why the healthcare hub is a separate layout

`app/[lang]/healthcare/layout.tsx` switches the theme from the master "midnight" scheme to a light "clinic" scheme and adds the ezclinic sub-navigation (clinic types and the four EZ tools). Visitors feel the move from the Enoxin showroom into a clinic, while the Enoxin header and footer stay visible. That covers "without losing Enoxin endorsement".

## 3. Dependencies (minimum necessary)

| Package | Why | Phase |
|---|---|---|
| `next` 16, `react` 19, `typescript` 5 | Blueprint stack; SSR/SSG for SEO | 1 |
| `tailwindcss` 4 + `@tailwindcss/postcss` | Blueprint stack; design tokens in CSS `@theme` | 1 |
| *(no package)* Montserrat + IBM Plex Sans | Latin `woff2` files self-hosted in `public/fonts/` (taken from Fontsource, OFL), two preloaded. No Google Fonts request, no extra dependency | 1 |
| Playwright (pre-installed in the dev container) | E2E smoke and screenshots | 1 |
| *(dev-time only, not installed in the repo)* `pillow-heif` | Converting iPhone HEIC photos to JPEG when preparing `public/projects/`. Installed in a scratch folder, never a site dependency | 2d |
| *(dev-time only, not installed in the repo)* `opencv-python-headless` | Edge detection that traced the homepage hero line drawing from the Luma photo into `components/hero-lines.ts`. Installed in a scratch folder, never a site dependency | 2e |

Deliberately **not** added in Phase 1, with the reason:

| Deferred | Reason | Add in |
|---|---|---|
| shadcn/ui (Radix) | Phase 1 needs a menu, a disclosure and form controls. Native elements are enough. Add when dialogs, comboboxes and toasts arrive | 2 |
| GSAP / ScrollTrigger | The one orchestrated moment (the hero plan drawing) is pure CSS. Add for scroll-driven cabinet assembly | 5 |
| React Hook Form + Zod | Zod is needed when validation moves server-side; one schema then serves client and API | 2–3 |
| Supabase, n8n, WhatsApp Business Platform | Need approved data model, consent wording and business numbers | 3 |
| AI SDK / retrieval | Needs an approved knowledge base and CKAPS sources | 4 |
| Three.js / R3F | Only where 3D adds value (cabinet assembly, clinic walk-through) | 5 |

## 4. Skills to use during development

| Skill | When |
|---|---|
| `frontend-design` (repo skill) | Any new page, section or restyle |
| `humaniser` | All EN/BM copy: plain, specific, no filler, business BM |
| `clinic-layout-planner` | Source of room-programme knowledge when EZ Planner moves past mock zoning (Phase 2) |
| `enoxin-loa-bq` | Aligning estimator scope and exclusion wording with real LOA/BQ practice (Phase 2) |
| `dataviz` | Estimate range charts and the management dashboard (Phase 3+) |
| `ai-search-optimization`, `social-seo` | Phase 5 content, structured data, GEO |
| `claude-api` | Phase 4 EZ Assistant (server-side, retrieval, citations, escalation) |
| `security-review`, `code-review` | Before each phase merges, especially Phases 3, 4 and 6 |

## 5. Phased roadmap

| Phase | Scope in this repo | Acceptance (how we test it) |
|---|---|---|
| **1. Foundation** *(this delivery)* | Brand tokens, official logos, EN/BM homepage, healthcare hub + four clinic pages, four commercial pages, projects/estimate/contact/e.cabinet/privacy, **clickable tool prototypes with labelled mock data**, sitemap, robots, hreflang | Every route returns 200 in both languages; mobile menu opens, closes and traps nothing; language switch keeps the page; calculator maths unit-tested; no console errors; screenshots desktop + mobile |
| **2. Conversion** | Replace mock rates with approved, versioned rate tables; server-side estimate API; planner room programme from approved data; lead brief PDF/summary; approved WhatsApp click-to-chat; Zod validation | Calculation tests against management-approved worked examples; form error states; rate version shown on every estimate |
| **3. CRM** | Supabase: `leads`, `brands`, `industries`, `estimate_versions`, `consent_events`; attribution (UTM, brand, tool); assignment; n8n follow-up (4 h, +2 d, +3 d; stop on reply, opt-out or stage change) | Duplicate prevention, opt-out honoured, RLS denies cross-lead reads, rate-limited endpoints |
| **4. AI** | EZ Assistant on approved `knowledge_documents` with citations and human escalation; no invented pricing | Answer-accuracy set, refusal/escalation tests, prompt-injection tests |
| **5. Growth** | Real portfolio, reviewed articles, structured data, analytics events, GSAP/3D enhancements, e.cabinet trade-partner flow (possibly `apps/cabinet`) | Core Web Vitals at p75 (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1), Lighthouse budgets |
| **6. Operations** | EZ Track client portal, work orders, Niagawan export | Cross-customer isolation tests, role-based access |

## 6. Tool prototypes in Phase 1: what they are and are not

| Tool | Phase 1 behaviour | Not yet |
|---|---|---|
| EZ Estimate | Type, area, finish, removal works, rooms and per-type items. Returns a range, section split, scope, exclusions and an uncertainty note **before** asking for contact. Priced on the server from the Enoxin rate card (Phase 2b, §6.1) | Specialist and wellness templates; confirmed sample rates |
| EZ Planner | Proportional conceptual zoning diagram (public / clinical / support / circulation) and a list of missing information for professional review | Dimensions, compliance, drawings. Never construction-ready |
| EZ Check | Information-readiness score for a consultation and a missing-items list | Any regulatory pass/fail or CKAPS judgement |
| EZ Assistant | Scripted intake (vacant premise? floor plan? clinic type? area?) that hands off to the tools or a human | Any AI or free-text answering |
| Commercial estimate | Same API and rate card (office, retail, F&B; wellness uses the office template) | Confirmed retail / F&B sample rates |
| Contact | Client-side validated lead brief, pre-filled from tools, with consent. **Nothing is sent or stored** | CRM, WhatsApp, email |

### 6.1 Estimator rate card (Phase 2b)

**Source.** Enoxin's rate card from the staff calculator ("Kalkulator Anggaran Enoxin", artifact database key `config/card`), version `2026-10-15`, built from the BQs of past projects. Rates are net selling prices after the usual discount, including SST.

**Where it lives.** Never in git: the repository is public and the card is commercial data.

| Order | Source | Use |
|---|---|---|
| 1 | `RATE_CARD_JSON` env var, raw JSON or base64 | Hosting (set it in the platform's secret settings) |
| 2 | `data/ratecard.json` (git-ignored) | Local development |
| 3 | none | API returns 503, the tool says the estimate is unavailable |

To refresh it, export `config/card` from the staff calculator, keep `version`, `asasFactor`, `rounding`, `discount`, `benchmarks`, `types` and `items`, and replace the file or env value. Never copy the `admin/*` keys (cost factors, margins, discount history) or calibration projects into the site.

**How a price is made.** `lib/pricing/engine.ts` ports the staff calculator's engine (same Python-style rounding, item types, FOC items, finish factor, RM1,000 rounding). `lib/estimator.ts` builds the template quantities from the floor area, applies the visitor's choices, and turns the net figure into a range: 85% to 110%, rounded outward to RM1,000. Past standard projects landed inside that band; mixed-use, multi-lot and outstation jobs did not, and the page says so.

**What the browser gets.** Range, per-sqft range, section totals (rounded to RM100), names of free items, the template defaults, flags for "nearest template" and "sample rates", and the rate-card version. No unit rates.

| Website choice | Rate-card mapping |
|---|---|
| GP / dental / aesthetic clinic, office, retail, F&B | Same template |
| Specialist clinic | GP template, flagged "nearest template" |
| Wellness | Office template, flagged "nearest template" |
| Basic / Standard / Premium | `asas` / `mid` / `premium` |
| Nothing / some walls / full old fit-out | no demolition / light / heavy |

## 7. Missing inputs (management approval gates)

Placeholders live in `lib/site.ts` (marked `PLACEHOLDER`). Rates come from the server-side rate card (§6.1).

1. Healthcare brand name (ezclinic is a working name), trademark and domain
2. Vector (SVG) logo files and a wordmark-only lockup for small sizes; approved hex values and typefaces
3. ~~SSM number and official address~~ Done December 2026: SSM 202501038295, Puncak Alam office address, "more than 100 projects", all confirmed by Aufa. Phone, email and CIDB G3 are from enoxin.my, WhatsApp 011-5854 7313 confirmed
4. ~~e.cabinet website URL~~ Done December 2026: e.cabinet lives at `/ecabinet` on the Enoxin domain (static page in `public/ecabinet/`). Set `site.ecabinetUrl` only if it moves to its own domain
5. `RATE_CARD_JSON` set on the host at launch; confirmation that section totals may be shown publicly; confirmed retail / F&B sample rates; specialist and wellness templates (see §6.1)
6. Higher-resolution originals of the 17 enoxin.my project photos, floor areas per project, before/after pairs, and more Osel Clinic photos (22 projects live: 17 from enoxin.my in Phase 2c, 5 from Enoxin's Drive in Phase 2d)
7. Verified reviews (Google Business Profile link)
8. CKAPS source documents for the knowledge base
9. Privacy notice (PDPA 2010) wording and consent text
10. Confirmation of site-visit fee terms (RM100 Klang Valley / RM250 outside KL & Selangor) and geographical edge cases
11. Service coverage area (enoxin.my FAQ lists Selangor, KL, Johor, Kedah, Terengganu, Melaka and Pulau Pinang; confirm before publishing)
12. Status of the RM3,500 promotion and the RM35,000 makeover package (**not published** until approved)
