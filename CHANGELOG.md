# Changelog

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
