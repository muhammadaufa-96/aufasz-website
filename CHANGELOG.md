# Changelog

## Phase 2a: Estimator on real Enoxin data, WhatsApp live (December 2026, not deployed)

### Changed
- Rate table moved from `lib/rates.mock.ts` to `lib/rates.ts` (version `2026-12-r1`). Every rate, and every line of the breakdown, now carries its source: Enoxin project, adapted from an Enoxin project, blueprint illustrative, or mock.
- New job type "Makeover of an existing space", priced from a real 2026 Enoxin LOA & BQ (1,400 sqft aesthetic clinic makeover with CKAPS management, RM34,500 contract sum to RM43,500 BQ value, including SST). The reference project reproduces exactly. The client is not named anywhere.
- "Same type of business before" (a mock 5–20% discount on a full fit-out) is replaced by the makeover option, because the real project showed a makeover costs about a quarter of a new fit-out, not 80–95% of it.
- Makeover results show their own scope and exclusions, taken from the LOA (toilets, medical/IT equipment, CCTV/data, full rewiring and authority fees excluded), skip the finish level, and note when the room count is above the reference.
- Ranges round outward to RM500 (was RM1,000) so real totals are not distorted.
- Placeholder lines are tagged in the breakdown; the result says whether SST is included.

### Added
- WhatsApp 011-5854 7313 (`601158547313`): click-to-chat in the footer and on the contact page, "Send on WhatsApp" with the prepared brief, and "Ask about this estimate on WhatsApp" with the range prefilled. Nothing is sent automatically; the visitor's own WhatsApp opens.
- Unit tests: 24 (6 new for the makeover path). Playwright smoke: 61 checks (makeover reference range, WhatsApp links).

### Still pending
- Approved full fit-out rates per industry and finish; add-on (M&E) rates; commercial makeover confirmation. More past LOAs would turn the single makeover reference into a proper range by size.
- Blueprint rule: the RM3,500 promotion and RM35,000 makeover package stay unpublished. The estimator shows the RM1,500 design and RM2,000 CKAPS lines as parts of an estimate, not as a promotion; confirm this is acceptable before launch.

## Phase 1: Foundation (December 2026, development preview, not deployed)

### Added
- Next.js 16 / React 19 / TypeScript / Tailwind CSS 4 app, statically rendered (42 pages: 21 routes in English and BM).
- Language routing: English at `/`, Bahasa Malaysia at `/ms`, `/en/*` redirects to clean URLs. Canonical URLs and `hreflang` on every page, sitemap, robots (indexing blocked until launch is authorised).
- Brand system (draft): official Enoxin logos, midnight navy and metallic silver for the master site, a light "clinic" theme for ezclinic, Montserrat + IBM Plex Sans self-hosted.
- Commercial-first homepage with healthcare-led hierarchy: concept-plan hero, industry picker (clinics as flagship; retail, F&B, office, wellness one click away), clinic band with live rough range, project process with site-visit terms, e.cabinet band, honest project placeholders, consultation CTA.
- ezclinic by Enoxin hub with its own sub-navigation, four clinic-type pages and a CKAPS note that makes no approval claims.
- Clickable tool prototypes with labelled mock data: EZ Estimate, EZ Planner, EZ Check, EZ Assistant (scripted), commercial estimator, contact brief form (validated, prefilled from tools, nothing sent).
- Commercial industry pages (retail, F&B, office, wellness), projects placeholder, interim e.cabinet page, privacy placeholder, branded 404.
- Docs: `PROJECT_BLUEPRINT.md`, `CLAUDE.md`, `AGENTS.md`, `docs/ARCHITECTURE.md`, `BRAND_GUIDELINES.md`, `.env.example`.
- Tests: 18 unit tests (blueprint worked examples reproduce exactly), 60-check Playwright smoke test.

### Known limitations
- All rates, contact details, project evidence and the healthcare brand name are placeholders pending approval.
- No backend: forms and tools run in the browser only (CRM is Phase 3, AI is Phase 4).
- Lighthouse (mobile, simulated slow 4G, local production build): performance 93–96, accessibility 100, best practices 100. SEO 69 only because robots.txt blocks indexing on purpose. Lab LCP is 2.7–3.1 s against the 2.5 s target; FCP is 1.2 s and CLS is 0. Real-user p75 can only be measured after launch. Reducing hydration and route-prefetch work before LCP is logged for Phase 5.
