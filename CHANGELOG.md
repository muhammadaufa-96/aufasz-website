# Changelog

## Phase 2f: e.cabinet page at /ecabinet (December 2026, preview only)

### Added
- Aufa's e.cabinet design (cabinet-door concept, from his Claude artifact) now lives at `/ecabinet` on the Enoxin site, as a sub-brand page under the same domain. It is served as static HTML from `public/ecabinet/` with its own look and its own BM/EN switch; `proxy.ts` rewrites `/ecabinet` to it and redirects `/ms/ecabinet` to `/ecabinet?lang=ms`. The interim e.cabinet page and its copy are removed.
- Header, mobile menu, footer and the homepage e.cabinet card link to `/ecabinet?lang=en` or `?lang=ms`, so the page opens in the visitor's language. These are plain links, because the page is outside the Next router. `ecabinetHref()` in `lib/site.ts` builds them; `site.ecabinetUrl` still overrides it if e.cabinet ever gets its own domain.
- Sitemap lists `/ecabinet` once.

### Changed on the e.cabinet page
- Facts confirmed by Aufa: "more than 100 projects finished, more than 80 of them clinics" (was "50+ clinic renovations"); the warranty of up to 10 years is for cabinets only (meta description, Enoxin section and the warranty FAQ now say so); coverage of all 13 Peninsular states and territories confirmed.
- "Ask about a full renovation" now goes to the Enoxin site instead of WhatsApp. The Enoxin logo and a new footer link also lead back to it.
- Enoxin logo and favicon now use the official files in `public/brand/`. Asset paths are absolute (`/ecabinet/assets/...`); canonical, `og:url` and `og:image` use full enoxin.my URLs so link previews work.
- Assets copied unchanged from the artifact (hashes checked); no EXIF or GPS in the images, no audio or location tags in the videos.

### Tests
- E2E: `/ecabinet` loads with all images, shows the corrected facts in BM and EN, and links back to `/` or `/ms`; main-site header links carry the language; `/ms/ecabinet` returns 308 to `/ecabinet?lang=ms`.

### Notes
- A few e.cabinet photos and videos show people with their faces visible: a man in the MediQ and arch-corridor photos, and workers in the install photo and the countertop-cutting clip. Keep them only if those people agreed to be shown.

## Phase 2e: Homepage hero from a real Luma Clinic photo (December 2026, preview only)

### Added
- Homepage hero: a line drawing of the Luma Clinic waiting lounge draws itself, longest lines first, then the handover photo of the same room wipes in with a slow camera settle. It plays once when the hero is on screen; on phones it waits until the block is scrolled into view. With reduced motion the photo is shown straight away.
- The lines are traced from the photo by edge detection (`components/hero-lines.ts`, generated), so they sit exactly on the real room. The photo itself is unedited: cropped to 16:9, resized and saved without EXIF (`public/hero/luma-lounge-960.jpg`, `-1600.jpg`, 54 KB and 123 KB).
- Caption names the project and links to the projects page. No AI material is on the homepage.
- `components/HeroReveal.tsx` (server component, CSS animation) and `components/StartWhenSeen.tsx` (small client wrapper that holds the animation until 80% of the block is visible; without JavaScript it simply plays on load). No new package.

### Tried and dropped
- A Higgsfield AI clip (line drawing to a generated room) was built first. Aufa found it looked too much like AI, so it was replaced before going anywhere but the preview. Its files are removed.

### Changed
- The animated plan sketch is no longer on the homepage. `PlanSketch` and its labels stay in the repo for the ezclinic landing page.
- CLAUDE.md: AI visuals are allowed only as a labelled concept illustration, never as an Enoxin project or in the portfolio.

### Choices
- The lounge photo (IMG_5536) was picked because nobody is in it. The reception shots (IMG_5534, 5535, 5537) show staff in the corridor or behind the counter.
- Note: `public/projects/luma-clinic/1.jpg` (IMG_5535) shows the top of a staff member's head behind the counter. The face is not visible, so it was kept on the projects page; say if it should be swapped.

### Tests
- E2E: hero has the line drawing and names Luma Clinic, has no video or AI wording, and the photo finishes fully revealed; with reduced motion the photo is unclipped and the lines are hidden.

## Phase 2d: New clinic projects, SSM and project count (December 2026, preview only)

### Added
- Three recently finished clinics from Enoxin's Google Drive folders "Project yang dh siap" and "Luma clinic before & after": Luma Clinic (aesthetic, 7 photos), MediQ Clinics KL City Clinic (medical, 3 photos) and Klinik Pergigian Pearl Care Dental, Kulim (dental, 3 photos). Klinik Rasa Sihat, Desa Coalfields (medical, 3 photos) and Osel Clinic, Kuala Lumpur (1 photo) were added after Aufa named them. The projects page now lists 22 projects, 13 of them clinics.
- Luma Clinic leads the homepage "Spaces we have finished", with Sinaran and MediQ as the other two clinics (Aesthetic Royal and Nova stay on the projects page). The ezclinic hub now opens with Luma, MediQ and Pearl Care.
- SSM registration number 202501038295 in the footer (no longer "Pending").
- "More than 100 projects finished" on the homepage, projects page and footer, as confirmed by Aufa.

### Changed
- `place` is optional on a project; the homepage tile falls back to the clinic type. Towns confirmed by Aufa: Luma Clinic in Petaling Jaya, MediQ in Gombak.
- The Puncak Alam office stays the published address, as confirmed by Aufa.

### Sources and choices
- Only real site photos taken after handover were used: iPhone originals, converted from HEIC, resized to 960 x 1280 and saved without EXIF/GPS. Photos with identifiable people (including a staff member at the Rasa Sihat counter), a mirror reflection, unpacked furniture or a toilet were left out.
- Not used, although they are in the same Drive folder: 3D renders, design proposals and reference images from other studios (watermarks such as "FM DESIGN" and "VIEL STUDIO", Santerra, Aura Dental, boutique proposals). They are not finished Enoxin work, so showing them would misrepresent the portfolio. Photos of other projects whose names are not known yet were also left out.
- Names come from the clinics' own signage and Enoxin's Drive project folders. No LOA, BQ or price was read for this.

### Tests
- E2E: 22 projects; the projects check now scrolls through the page so lazy images load before counting; first homepage tile is Luma Clinic; footer shows the SSM number and the project count.

### Still pending
- Confirm that the arched corridor photo (IMG_1219) is Osel Clinic, and send more Osel photos if there are any.
- Name of the office with the dark rattan-panel cabinets, if it should be shown.
- Higher-resolution originals of the 17 enoxin.my photos and the warranty wording.

## Phase 2c: Real projects and company details from enoxin.my (December 2026, not deployed)

### Added
- Projects page with 17 finished Enoxin projects (8 clinics and healthcare, 6 shops/cafés/offices, 3 homes), grouped healthcare first, each with 1 to 4 photos and a thumbnail switcher. Data in `content/projects.ts`, photos in `public/projects/`.
- Homepage "Spaces we have finished": five real projects (three clinics, a boutique, a café). ezclinic hub: "Clinics we have built" with four clinic projects.
- Company details in `lib/site.ts`: office phone 03-8657 7987, info@enoxin.my, office address in Bandar Puncak Alam, Instagram and TikTok, CIDB G3 registration (B04, CE21, valid to 24 June 2028), "since 2015". Shown in the footer and on the contact page.

### Sources and choices
- Everything comes from Enoxin's own site, enoxin.my (project portfolio, contact, about, FAQ, CIDB certificate), read on 11 December 2026. Project names and places are the ones Enoxin already publishes there.
- Photos are the original uploads. The large "featured" versions on enoxin.my carry an AI-edit mark (Gemini sparkle), so they were not used. EXIF data was stripped.
- Not copied, because they are theme filler or contradict each other on enoxin.my: "Mixer M. Malox, Founder", "Since 1914, the New York Mutual Insurance Company…", "Trusted by over 6.000 brands across the US", "more than 60 clinic projects" vs "more than 20 projects including nine clinics", "30% savings, up to 5-year warranty".
- No floor areas, costs or dates are shown for projects: enoxin.my does not publish them.

### Tests
- E2E: footer contact details, 17 projects in healthcare-first order with all photos loading, thumbnail swap with `aria-pressed`, homepage and hub project photos.

### Still pending
- ~~SSM number, official address, project count~~ (settled in Phase 2d).
- Higher-resolution originals of the project photos (the uploads are 400 to 960 px wide) and the warranty wording.

## Phase 2b: Estimator runs on the Enoxin rate card (December 2026, not deployed)

### Changed
- EZ Estimate and the commercial estimate now price from Enoxin's own rate card (the one behind the staff "Kalkulator Anggaran Enoxin", version `2026-10-15`, built from the BQs of past clinic, office and F&B projects). The engine in `lib/pricing/engine.ts` is a straight port of the staff calculator and gives the same answer in all 2,322 parity cases tried.
- The rate card stays on the server. `POST /api/estimate` returns only the range, the per-sqft range, totals by work section and the names of items included at no charge. Unit rates, cost factors and margins never reach the browser; the e2e test checks the page bundles for rate-card strings.
- The rate card is not in this repository (it is public). The server reads it from the `RATE_CARD_JSON` environment variable (JSON or base64) or from the git-ignored `data/ratecard.json`. Without it the API answers 503 and the tool says the estimate is unavailable.
- The range runs from 15% below to 10% above the rate-card figure. Checked against past standard projects, which landed inside it. Mixed-use, multi-lot and outstation jobs can fall outside, and the page says so.
- New inputs: finish (Basic / Standard / Premium), what has to come out first, enclosed rooms, and per-type items (toilets, outdoor signboards, three-phase power, dental chairs, X-ray rooms, kitchen hood). Room and item counts are suggested from the floor area and can be changed.
- Specialist clinics use the GP template and wellness uses the office template; both are flagged "nearest template" on screen. A few F&B and retail rates are still marked as samples in the rate card, and the result says so.
- "Where the money goes" shows the middle of the range by work section, and "Included at no charge" lists the free items (for clinics: CKAPS submission management, access ramp, CCTV) by name only.
- Homepage clinic band now asks the same API for its rough range.

### Removed
- `lib/rates.ts` and the Phase 2a makeover anchor. The RM34,500–43,500 figure came from an example in the LOA template, not from a real project, so it should never have been used. The real project of that size sits inside the new range.
- The Phase 2a screenshot, which showed the wrong figures.

### Tests
- Unit: 19 (engine, rounding, templates, ranges, validation, against an invented fixture card in `tests/fixtures/`; one extra sanity check runs when the real card is present). E2E: 63 checks; estimator checks compare the page with the API instead of hard-coding prices.

### Still pending
- Set `RATE_CARD_JSON` on the hosting platform before launch (not done: no deployment without authorisation).
- Confirm that showing section totals publicly is fine, or show the range only.
- Confirm the sample F&B and retail rates; add proper specialist and wellness templates.
- The RM3,500 promotion and RM35,000 makeover package remain unpublished.

## Phase 2a: Estimator on real Enoxin data, WhatsApp live (December 2026, not deployed)

> Correction (Phase 2b): the makeover figures below came from the LOA template's worked example, not a real Enoxin price. They were removed in Phase 2b.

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
