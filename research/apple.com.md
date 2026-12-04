# Design Map

Source: https://www.apple.com (1 page, captured at 1440×900, 4 Dec 2026)

## Spacing Scale
- Base unit: 4px
- Values: 4 · 6 (headline → subtitle) · 8 · 12 (tile gutter + section gap) · 15 · 24 · 40 · 60px
- Pill padding: 9.6px vertical (em-based)
- Section to section: 12px; no dividers

## Font Hierarchy
| Role | Size / line | Weight | Family | Tracking |
|---|---|---|---|---|
| Tile headline (h2) | 56 / 60px | 600 | SF Pro Display | -0.28px |
| Secondary headline (h3) | 40 / 44px | 600 | SF Pro Display | normal |
| h1 | 34 / 50px | 600 | SF Pro Text | -0.374px |
| Hero subtitle | 28 / 32px | 400 | SF Pro Display | normal |
| Tile subtitle | 21px | 400 | SF Pro Display | normal |
| Body / button | 17px | 400 | SF Pro Text | normal |
| Small | 14px | 400 | SF Pro Text | normal |
| Nav / footer / legal | 12px | 400 (headings 700) | SF Pro Text | -0.12px |

## Color Palette
| Role | Value | Share |
|---|---|---|
| Light tile surface | #F5F5F7 | 47.6% of area |
| Dark tile surface | #000000 | 38.9% of area |
| Page bed | #FFFFFF | remainder |
| Text primary | #1D1D1F | |
| Text secondary | rgba(0,0,0,0.72) | 73 nodes |
| Text on dark | #F5F5F7 | |
| Accent (CTA pill) | #0071E3 | 0.3% of area |
| Link on light / dark | #0066CC / #2997FF | |
| Nav bar | rgba(255,255,255,0.8) | 44px tall |

Neutrals are tinted cool: #F5F5F7 and #1D1D1F both carry +2 on blue.

## Image Ratios
- Hero product image: 4.35:1 (3008×692)
- Seasonal banner: 3.70:1 (2560×692)
- Promo tile image: 2.18:1 (1262×580); tile itself ≈ 1.21:1

## Component Tokens
- Radius: 0px tiles · 980px pills (34 uses) · 50% circular controls
- Shadows: none
- Grid: 2 columns × 702px, 12px gutter, 12px side inset, max-width 2560px
- Nav: 44px, centred 12px links
- Buttons: pair of filled #0071E3 pill + outline pill, 17px / 400
- Tile template: name (600) → one-line subtitle (400) → 1–2 pills → product image, all centred
- Footer: left-aligned, 12px, 5 link columns with 700 headings, hairline divider
- Motion: colour 0.32s and opacity 0.24s on cubic-bezier(0.4,0,0.6,1); some width/height/padding transitions at 1s ease-in-out
- Focus: :focus-visible present; no prefers-reduced-motion rule detected

---

# Taste DNA

### Blue is a verb
- **Trigger**: When deciding where the single brand accent may appear on a page full of colourful product photography
- **Decision**: Chose to put #0071E3 only on CTA pills and text links over using it for headlines, icons, section backgrounds or highlights
- **Reason**: Because a reader scanning ten products needs one instant signal for "this is clickable"; if blue also decorated, every blue patch would have to be tested by eye
- **Evidence**: #0071E3 covers 0.3% of page area (9 nodes); 34 pill elements at 980px radius; headlines only #1D1D1F or #F5F5F7; links #0066CC / #2997FF

### Grout instead of whitespace
- **Trigger**: When separating roughly ten unrelated product stories on one long homepage
- **Decision**: Chose full-bleed colour tiles with a fixed 12px gap over a single column with 80–120px of white padding between sections
- **Reason**: Because a visitor arriving for one product wants to find its room fast; tight tiles put several products in each viewport, and the colour change, not empty space, marks the border
- **Evidence**: section gaps 12px / 12px; promo grid 2 × 702px with 12px gap; no dividers in any screenshot; every tile repeats name → subtitle → pills → image, centred

### The photo is the only light source
- **Trigger**: When giving tiles and buttons a sense of depth next to rendered product images
- **Decision**: Chose flat, shadowless, square tiles and flat pills over card shadows, borders, gradients or glass on the interface
- **Reason**: Because rendered products already carry studio lighting; a second, invented light from UI shadows would argue with the photo and make the object look pasted on
- **Evidence**: zero box-shadows on the page; tile radius 0px, only pills rounded; no card components; flat #F5F5F7 / #000000 cover 86.5% of area

### Two optical cuts, not two typefaces
- **Trigger**: When building hierarchy between 56px headlines and 12px legal text
- **Decision**: Chose one superfamily split by optical size (SF Pro Display at headline sizes, SF Pro Text at 17px and below) with weights 400 and 600, over pairing a distinctive display face with a separate body face
- **Reason**: Because large type needs tighter spacing and finer detail to read as one shape, while small type needs open spacing to stay legible; the optical cut handles both without the page changing voice
- **Evidence**: Display 49 nodes vs Text 693; tracking -0.28px at 56px and -0.374px at 34px; weights 400 (162) and 600 (32), 700 only 7×; 8 sizes, steps widening from 1.17× to 1.43×
