# ENOXIN Group Brand Architecture & Digital Ecosystem

> Strategy / V2.0 / December 2026. Source: *Enoxin Master Blueprint V2.0* (management proposal).
> This file is the strategic source of truth for the whole Enoxin digital ecosystem.
> It is a faithful Markdown transcription. Do not edit its meaning without management approval.
> Implementation decisions taken from it live in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

**One company. Three specialist brands. One centralised operating system.**

Management proposal and implementation brief for website developers and Claude Code. The commercial master brand remains broad, while healthcare receives the strongest digital and marketing emphasis.

```
ENOXIN DEVELOPMENT SDN. BHD.
        ↓
enoxin.fitout  |  ezclinic by Enoxin*  |  e.cabinet by Enoxin
        ↓
Shared ENOXIN OS: CRM, costing, projects, factory and automation
```

### Strategic decision

Build a commercial-first corporate homepage with a healthcare-led content hierarchy. Visitors selecting Healthcare enter a dedicated specialist experience with its own AI assistant, clinic estimator, planner and CKAPS readiness tools. Keep retail, boutique, cafe, office and other commercial services visible and easy to access.

\* *ezclinic is a working name, pending owner approval, trademark and domain checks. All architecture and design examples in this document are proposals, not deployed features.*

---

## 01 / Brand strategy: Three brands, one business

| Brand | Role and positioning |
|---|---|
| **enoxin.fitout** | Commercial design & build: retail, boutique, F&B, office, showroom, gym and wellness. Master tagline: *Renovate Like Corporate. Price Like DIY.* |
| **ezclinic by Enoxin** | Healthcare design & build: GP, dental, aesthetic, ENT and specialist clinics. *Your Clinic. Made Easy.* / *Your CKAPS Renovation Specialist.* |
| **e.cabinet by Enoxin** | *Custom Built. Factory Direct.* Commercial cabinetry first, exhibition second, trade/OEM manufacturing, residential last. |

Operate as divisions under the existing registered company initially; do not imply separate legal entities. Use the registered company on contracts and invoices. Share staff, uniforms, finance and procurement, but keep brand-specific marketing and lead attribution.

### Recommended initial emphasis

| Healthcare | Retail / boutique | F&B | Office | Other commercial |
|---|---|---|---|---|
| **60%** | 15% | 10% | 10% | 5% |

This is a proposed marketing allocation and homepage editorial direction, not a rigid pixel ratio or revenue forecast.

Do not launch extra sub-brands until demand and operational capacity justify them. Preserve existing healthcare search equity during any migration.

---

## 02 / Visual preference: Homepage concept, commercial first

Design preference: Apple-style cinematic storytelling, Porsche-style configuration, premium architectural photography and restrained motion. Use official Enoxin logo assets, midnight navy and metallic silver; exact colours and typography require approval. No generic contractor template.

Illustrative wireframe (not final artwork):

```
┌──────────────────────────────────────────────────────────────┐
│ ENOXIN            Expertise  Projects  Plan your space  Contact│
├──────────────────────────────────────────────────────────────┤
│  We Build Spaces.                                            │
│  You Build Business.                                         │
│  Commercial design & build | Healthcare specialist           │
│  Explore our expertise >                                     │
├───────────────────────────────────┬──────────────────────────┤
│ HEALTHCARE / FLAGSHIP             │ Retail & Boutique >      │
│ ezclinic by Enoxin                │ Cafe & F&B >             │
│ AI consultant | Clinic calculator │ Corporate Office >       │
│ Clinic planner | CKAPS readiness  │ Other Commercial >       │
│ Explore healthcare >              │                          │
└───────────────────────────────────┴──────────────────────────┘
```

Healthcare receives the largest industry feature; other industries retain clear entry points. Below: real projects, before/after, manufacturing, process, reviews and consultation CTA.

---

## 03 / Navigation: Website flow and routing

```
Google / AI search / Meta / direct traffic
  → Enoxin homepage or relevant industry landing page
  → Healthcare flagship OR commercial industry OR e.cabinet
  → Industry tools / portfolio / AI consultation
  → Qualified enquiry → CRM → human sales team
```

### Recommended route structure

| Route (proposed) | Purpose |
|---|---|
| `/` | Commercial master homepage |
| `/healthcare` | ezclinic-branded specialist hub; later optional standalone domain |
| `/healthcare/gp`, `/dental`, `/aesthetic`, `/specialist` | Dedicated healthcare pages (under /healthcare) |
| `/healthcare/planner`, `/calculator`, `/ckaps`, `/assistant` | Healthcare tools (under /healthcare) |
| `/retail`, `/fnb`, `/office`, `/wellness` | Commercial industry pages |
| `/projects`, `/estimate`, `/contact` | Shared portfolio, estimator and lead capture |
| e.cabinet website | Independent manufacturing and trade funnel; cross-linked |

Start with the healthcare hub on the main domain to consolidate SEO and reduce maintenance. A standalone ezclinic domain can follow after validation; use canonical URLs and redirects, not duplicate pages.

---

## 04 / Healthcare experience: Click Healthcare → enter ezclinic

The visitor enters a dedicated healthcare environment without losing Enoxin endorsement. Suggested hero: **Your Clinic. Made Easy.** Supporting line: *Plan, design and build your clinic with specialist renovation support.*

```
Healthcare landing page
  → Choose GP / dental / aesthetic / specialist
  → EZ Estimate | EZ Planner | EZ Check | EZ Assistant
  → Generate project brief / Free initial assessment
  → Preliminary estimate → paid site visit → final quotation
```

| Signature tool | Expected behaviour |
|---|---|
| **EZ Estimate** | Clinic type, area, condition, specification, rooms and M&E scope; return indicative range and exclusions. |
| **EZ Planner** | Conceptual room zoning, reception, consultation, treatment, utility and circulation; never construction-ready. |
| **EZ Check** | Identify missing planning information and readiness for consultation; no regulatory pass/fail. |
| **EZ Assistant** | AI answers from approved company and official CKAPS knowledge; asks relevant questions and escalates uncertainty. |
| **EZ Track** | Future secure client portal: milestones, photos, documents and payments. |

---

## 05 / Consultation examples: Interactive tools that convert

**Healthcare example.** A doctor selects a 1,400 sqft GP clinic with three consultation rooms, one treatment room, reception and utility. The planner returns conceptual zoning and flags missing dimensions, accessibility, toilet and technical details for professional review. EZ Assistant asks whether the premise is vacant and whether a floor plan is available.

**Estimator example.** A 1,000 sqft GP clinic at an illustrative RM85–120/sqft produces RM85,000–120,000. Display scope, exclusions and uncertainty before asking for contact details. Production pricing must use approved costing, fixed costs, complexity, location, labour, materials, margin and contingency.

**Commercial example: premium office.** 1,500 sqft corporate office, Signature specification, indicative RM132,000–243,000. Ask premise condition, visual style (luxury corporate, minimalist, industrial or biophilic), employee count, reception, director office, meeting room, workstations, pantry, M&E, furniture, location and timeline. Generate a structured project brief, not a binding quote.

**Other industry paths.** Retail: display racks, fitting rooms, cashier and brand concept. Cafe: seating, bar, kitchen and utilities. Office: headcount, meeting rooms, workstations and access control. Each uses industry-specific questions and approved costing rules.

**Sales handoff.** Show free initial assessment and optional preliminary estimate before paid site visit. Current policy: RM100 Klang Valley, RM250 outside KL/Selangor; non-refundable if not proceeding, credited to renovation invoice if proceeding. Confirm geographical edge cases and current terms before launch.

---

## 06 / Manufacturing: e.cabinet and the trade funnel

Independent manufacturing identity, with commercial cabinetry as the primary website category, exhibition fabrication second, trade partnerships and factory capability next, residential last.

```
Business owner OR contractor / interior designer
  → Custom quote OR trade partner registration
  → Design / specification / manufacturing quotation
  → Production scheduling → installation → handover
```

**Trade partner proposition.** *Your Client. Your Brand. Our Factory.* Proposed trade pricing, white-label manufacturing, confidentiality, non-solicitation and priority production subject to approved terms. Keep trade partner data separate from direct renovation sales.

**Shared factory workflow.** A healthcare project creates an internal cabinetry work order. e.cabinet schedules fabrication, tracks material and labour, and coordinates installation with the project manager. Internal orders must not be double-counted as external group revenue.

**Visual preference.** Scroll-driven cabinet assembly, material selection, genuine factory footage, commercial cabinetry gallery and exhibition transformation. Use original assets; distinguish AI-generated concept imagery from actual project evidence.

---

## 07 / Systems: ENOXIN OS, shared backend

```
Three branded customer experiences
  → Shared API / authentication / database
  → CRM + AI knowledge + costing + project management
  → Manufacturing + client portal + management reporting
```

| Module | Implementation requirements |
|---|---|
| **CRM** | Brand, industry, lead source, consent, requirements, budget, stage, owner, next action. |
| **Costing** | Versioned approved rates and scope rules; server-side calculation; estimate vs quotation distinction. |
| **AI** | Retrieval from approved brand-specific knowledge, source references, human escalation and no invented pricing. |
| **Project / factory** | Milestones, variations, work orders, progress photos, documents and role-based access. |
| **Finance** | Keep Niagawan as accounting system; integrate only through supported interfaces or approved export. |

Follow-up proposal: 4 hours, another 2 days, another 3 days for eligible unanswered leads; stop on reply, opt-out or stage change. Respect messaging consent and platform rules.

---

## 08 / Engineering: Implementation architecture

**Recommended stack.** Next.js, React, TypeScript, Tailwind CSS, shadcn/ui; GSAP/ScrollTrigger for purposeful animation; Three.js/R3F only when 3D adds value; React Hook Form and Zod; Supabase/PostgreSQL; server-side AI API with retrieval; n8n and official WhatsApp Business Platform; GitHub and Vercel; Playwright and Lighthouse.

**Repository structure (proposed).** `apps/web` (master and healthcare hub); `apps/cabinet` (optional independent frontend); `packages/ui`, `packages/estimator`, `packages/knowledge`, `packages/db`; `docs/PROJECT_BLUEPRINT.md`, `AGENTS.md`, `BRAND_GUIDELINES.md`, `CHANGELOG.md`; `.env.example`; `tests/`. Start simpler if a monorepo is unnecessary.

**Data and security.** Use `leads`, `brands`, `industries`, `estimate_versions`, `projects`, `work_orders`, `knowledge_documents` and `consent_events`. Apply role-based access and database row-level security. Keep secrets server-side. Validate inputs, rate-limit public endpoints, restrict uploads, isolate customer records and avoid sending private documents to ad platforms.

**SEO and analytics.** Server-rendered content, unique metadata, canonical URLs, sitemap, structured data, EN/BM routes and hreflang, genuine service/location pages, internal links and reviewed educational articles. Track calculator completion, planner completion, assessment requests, WhatsApp clicks, qualified leads and won projects. No guaranteed search ranking.

**Performance.** Target LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at the 75th percentile. Mobile-first, keyboard-accessible forms, reduced-motion fallback, compressed imagery, lazy-loaded 3D and reliable error states.

---

## 09 / Roadmap: Build in phases, not all at once

| Phase | Deliverables and acceptance |
|---|---|
| **1. Foundation** | Official assets, responsive bilingual homepage, healthcare hub, commercial pages and e.cabinet links. All navigation works. |
| **2. Conversion** | Industry estimator, clinic planner, readiness assessment, lead brief and approved WhatsApp contact. Validate calculations and form errors. |
| **3. CRM** | Persist leads, consent, attribution, assignment and follow-up. Test duplicate prevention and opt-out. |
| **4. AI** | Approved knowledge base, retrieval, citations, escalation, answer accuracy and safety tests. |
| **5. Growth** | SEO content, real portfolio, analytics, cinematic enhancements and trade partner flow. |
| **6. Operations** | Client portal, manufacturing work orders and approved finance integration. Test cross-customer access isolation. |

### Management approval gates

Confirm healthcare name, trademark/domain, official logos, contact numbers, actual project photography, service coverage, package pricing and warranties, calculator rates, CKAPS sources, privacy terms, CRM ownership and budget. The prior RM3,500 promotion and RM35,000 makeover package require current approval before publication.

### Reference documentation

Official resources to consult: medicalprac.moh.gov.my (CKAPS); developers.google.com/search/docs; web.dev/vitals; nextjs.org/docs; gsap.com/docs/v3; supabase.com/docs; playwright.dev; owasp.org. These are suggested reference destinations, not newly verified research.

---

## 10 / Copy-ready AI brief: Claude Code master instruction

You are the senior product architect and full-stack developer for Enoxin Development Sdn. Bhd. Treat this blueprint as the strategic source of truth. Build a commercial-first master website with healthcare as the flagship (approximately 60% editorial and marketing emphasis), not an exclusively healthcare corporate brand.

When a visitor selects Healthcare, route them into an ezclinic by Enoxin branded hub with EZ Estimate, EZ Planner, EZ Check and EZ Assistant. Keep retail, boutique, cafe, office and other commercial journeys visible. Connect e.cabinet as the separate manufacturing brand and trade funnel. Share backend infrastructure where appropriate.

Preserve approved official brand assets. Use original premium architecture-led visuals, restrained cinematic motion and mobile-first EN/BM design. Never fabricate project evidence, testimonials, prices, regulatory requirements or company facts. Mark placeholders clearly. Concept layouts are not approved drawings; AI cannot guarantee CKAPS approval or make contractual commitments.

Inspect existing code and assets first. Propose the architecture, identify missing inputs, then implement Phase 1 as actual working code. Add tools incrementally, with approved rate tables and knowledge sources. Use the minimum dependencies necessary. Do not deploy or make external changes without authorisation.

For every phase, report files changed, functionality completed, tests run, failures, limitations and next steps. Test mobile navigation, forms, calculator math, language switching, accessibility, performance and data isolation. Maintain README, AGENTS.md, project blueprint and changelog. Ask only for essential missing inputs; use labelled placeholders otherwise.

### First task to execute

Create a development branch and implement the master homepage plus healthcare hub routing and clickable tool prototypes. Use mock data explicitly labelled as such. Provide a local preview, screenshots and test results before proceeding to live integrations.
