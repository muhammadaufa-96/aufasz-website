# Enoxin brand guidelines for the web (draft)

> **Draft for approval.** The blueprint says exact colours and typography need management approval.
> Values below are the working set for development. Change them in one place: `app/globals.css` (`@theme`).

## Official assets

| File | Use |
|---|---|
| `public/brand/enoxin-logo-white.png` | Full lockup (mark, ENOXIN, tagline) on midnight backgrounds |
| `public/brand/enoxin-logo-grey.png` | Full lockup on light backgrounds (healthcare hub, print-like pages) |
| `public/brand/enoxin-mark-white.png` / `-grey.png` | Mark alone: favicon, small spaces |

Rules: never recolour, stretch, crop, re-type or redraw the logo. Keep clear space of at least the mark's height on every side.
**Needed from management:** SVG versions and a wordmark-only lockup (the tagline is unreadable below about 48 px tall).

## Brand architecture on screen

| Brand | Appears as | Theme |
|---|---|---|
| Enoxin (enoxin.fitout) | Official logo in header and footer, every page | Midnight (dark) |
| ezclinic by Enoxin *(working name)* | Text lockup "ezclinic" + "by Enoxin" inside `/healthcare` only | Clinic (light) |
| e.cabinet by Enoxin | Text lockup in its homepage band and `/ecabinet` | Midnight + timber accent line |

Do not imply separate legal entities. The footer always names **Enoxin Development Sdn. Bhd.**

## Colour (working values)

| Token | Hex | Role |
|---|---|---|
| `midnight` | `#161A38` | Master background, primary text on light. Taken from the blueprint's own navy |
| `midnight-2` | `#1F2550` | Raised panels on midnight |
| `silver` | `#C9CDD6` | Metallic highlights, rules on dark, secondary text on dark |
| `steel` | `#7E8498` | Tertiary text, hairlines |
| `mist` | `#EEF1F6` | Light surfaces, clinic background |
| `clinic` | `#2B7A99` | ezclinic interactive accent only (selected states, results). Never on the master pages |

Metallic silver is a **gradient** (`--metal`) matched to the logo, used for display type on midnight and for the plan drawing. Use it on one element per view, not on body text.

## Typography

- **Montserrat** (variable): display and headings. Already used across Enoxin social video, so the website matches the content people already see.
- **IBM Plex Sans**: body, forms, data. A technical sans that suits drawings, measurements and specifications.
- Sentence case everywhere. No all-caps labels and no tracked-out eyebrows.

## Voice

Follow the `humaniser` skill. Plain, specific and respectful. Business BM, not civil-service BM. Say what depends on CKAPS, council, Bomba or TNB in one honest line. Never promise approval, timelines or prices that are not approved.

## Imagery

Only real Enoxin project photos, with client permission. Until those arrive, use the line-drawing language (plans, elevations) rather than stock photography. Label any AI-generated concept image as a concept.
