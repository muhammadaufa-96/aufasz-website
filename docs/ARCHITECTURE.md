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

**One Next.js app at the repo root, not a monorepo yet.** The blueprint allows "start simpler if a monorepo is unnecessary". Phase 1 has one frontend and no backend. Pure-logic modules sit in `lib/` with no React imports, so they can move into `packages/estimator` and `packages/knowledge` when e.cabinet gets its own frontend (Phase 5) or the shared API arrives (Phase 3).

```
app/[lang]/                 EN at "/", BM at "/ms" (rewritten by proxy.ts)
  page.tsx                  /                    commercial master homepage
  healthcare/               /healthcare          ezclinic by Enoxin hub (light "clinic" theme)
    [clinic]/               /healthcare/gp|dental|aesthetic|specialist
    calculator/             EZ Estimate  (prototype, mock rates)
    planner/                EZ Planner   (prototype, conceptual zoning)
    ckaps/                  EZ Check     (prototype, information readiness)
    assistant/              EZ Assistant (prototype, scripted, no AI)
  [industry]/               /retail /fnb /office /wellness
  projects/ estimate/ contact/ ecabinet/ privacy/
components/                 UI (server components by default; "use client" only for tools, nav, forms)
content/                    All copy, EN + BM, typed. No copy hard-coded in components
lib/                        Pure logic: i18n, site config, estimator, planner, readiness, mock rates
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
| EZ Estimate | Inputs from the blueprint (type, area, condition, spec, rooms, M&E). Returns a range, scope, exclusions and an uncertainty note **before** asking for contact. GP Signature uses the blueprint's illustrative RM85–120/sqft; every other rate is mock | Approved rates, server-side calculation, rate versioning |
| EZ Planner | Proportional conceptual zoning diagram (public / clinical / support / circulation) and a list of missing information for professional review | Dimensions, compliance, drawings. Never construction-ready |
| EZ Check | Information-readiness score for a consultation and a missing-items list | Any regulatory pass/fail or CKAPS judgement |
| EZ Assistant | Scripted intake (vacant premise? floor plan? clinic type? area?) that hands off to the tools or a human | Any AI or free-text answering |
| Commercial estimate | Same engine; office Signature uses the blueprint's RM132,000–243,000 for 1,500 sqft (RM88–162/sqft); others mock | Approved rates |
| Contact | Client-side validated lead brief, pre-filled from tools, with consent. **Nothing is sent or stored** | CRM, WhatsApp, email |

### 6.1 Estimator rate sources (rate table `2026-12-r1`)

The estimator has three job types. Each result shows the source of its main rate, whether SST is included, and tags any placeholder line.

| Job type | Where the rate comes from | Status |
|---|---|---|
| Makeover of an existing clinic | Enoxin LOA & BQ, October 2026: retail-concept aesthetic clinic, about 1,400 sqft, six rooms, existing ceiling / wiring / air-con reused. BQ value RM43,500, contract sum after best discount RM34,500, both including SST. Split into makeover works (RM22.14–28.57/sqft), 2D/3D design RM1,500 and CKAPS management RM2,000 | Real data. One project only, so it scales linearly with area; more rooms than the reference (6 per 1,400 sqft) raise a note, not a made-up price. The client is never named on the site |
| Makeover of a shop, café, office or gym | The same project without the CKAPS line | Adapted. Labelled "not yet confirmed for this industry" |
| New fit-out (empty shell, or after strip-out) | GP and office Signature from the blueprint worked examples; everything else mock; strip-out factor and room-density factor mock | Mostly placeholder until management approves a rate card |
| Add-ons (dental chair services, kitchen exhaust, data cabling, air-con, electrical, wet points) | Mock | Tagged "placeholder" in the breakdown |

To add a real figure, put it in `lib/rates.ts` with its source, add a unit test that reproduces the source document's total, and bump `RATE_VERSION`.

## 7. Missing inputs (management approval gates)

Placeholders live in `lib/site.ts` (marked `PLACEHOLDER`) and `lib/rates.ts` (each rate has a `source`; `mock` ones are tagged on screen).

1. Healthcare brand name (ezclinic is a working name), trademark and domain
2. Vector (SVG) logo files and a wordmark-only lockup for small sizes; approved hex values and typefaces
3. Phone, email, address, SSM registration number (WhatsApp 011-5854 7313 confirmed December 2026)
4. e.cabinet website URL
5. Approved full fit-out rates per industry and finish, strip-out factor, add-on (M&E) rates, and commercial makeover rates (see §6.1)
6. Real project photography and before/after pairs, with client permission
7. Verified reviews (Google Business Profile link)
8. CKAPS source documents for the knowledge base
9. Privacy notice (PDPA 2010) wording and consent text
10. Confirmation of site-visit fee terms (RM100 Klang Valley / RM250 outside KL & Selangor) and geographical edge cases
11. Service coverage area
12. Status of the RM3,500 promotion and the RM35,000 makeover package (**not published** until approved)
