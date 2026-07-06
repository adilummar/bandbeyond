# Tablet Design — B and Beyond (768–1023px)

Tablet adapts the desktop system: grids collapse, type continues to scale fluidly via `clamp()`, spacing tightens one step. Motion is largely retained but parallax and cursor effects soften. Container gutter resolves toward the lower/middle of `clamp(1.25rem, 5vw, 6rem)`.

---

## 1. Global Adjustments

| Property | Tablet value |
|----------|--------------|
| Grid columns | 8 (from 12) |
| Column gap | 20–24px |
| Section padding-y | `clamp(6rem, 12vh, 12rem)` resolves lower (~6–8rem) |
| Container gutter | ~32–48px |
| Custom cursor | Disabled (touch-first); pointer:fine tablets keep a simplified dot |
| Magnetic buttons | Disabled on touch; hover-capable tablets keep light effect |

Type sizes need no manual override — `clamp()` handles the smaller viewport. Hero lands mid-scale (~5–7rem), H2 ~3–3.5rem.

---

## 2. Navbar
- Inline links may remain if they fit; otherwise collapse to hamburger drawer (same set) once links crowd the CTA.
- Height ~64–72px; glass condense retained.

## 3. Hero (`#hero`)
- Content spans cols 1–7 (near full); orbs reduce in count/intensity.
- Headline max 3 lines; CTAs may wrap to two rows if needed (still 16px gap).

## 4. Trusted By (`#trusted`)
- Marquee rows retained (full-bleed), speed slightly increased for shorter viewport; still 3 rows.

## 5. About (`#about`)
- Collapses to stacked: headline + lead full width, media below (or beside at 8-col if space allows).
- Mission / Vision become a **2-up** (each 4 of 8 cols) or stack if copy is long.

## 6. Services (`#services`)
- ServiceCard grid **4 → 2 columns** (each card spans 4 of 8). 18 cards → 9 rows.
- Staggered reveal retained; group labels remain between clusters.

## 7. Software Products (`#products`)
- ProductCards **2×2 → single column** stacked OR 2-up if cards remain legible (each 4 of 8).
- Madrasa's long feature list stays two sub-columns inside the card.
- Radius 28px unchanged; internal padding steps down to 24–32px.

## 8. Development Process (`#process`)
- Pin retained but shortened; if horizontal track crowds, switch ProcessStep to `vertical` variant with a scrubbed progress line down the side.
- Active detail panel spans full content width.

## 9. Why Choose Us (`#why-us`)
- Pillars and timeline **stack** (pillars first, timeline below) if two columns feel tight; otherwise 4/4 split.
- StatCounter row **4 → 2×2** grid.

## 10. Case Studies (`#work`)
- Grid **3 → 2 columns** (each 4 of 8). Filter chips wrap below the H2 on their own row.
- FLIP reflow retained.

## 11. Technologies (`#tech`)
- Logo grid **5 → 4 (or 3) columns**; or keep the marquee (preferred on tablet for simplicity).

## 12. Testimonials (`#testimonials`)
- Carousel content widens toward full container; arrows move closer to the quote; swipe/drag primary.

## 13. FAQ (`#faq`)
- Accordion spans cols 2–7 (near full); touch-friendly 48px+ tap rows.

## 14. Contact (`#contact`)
- Two-column **form / details** may hold at 8-col (form 5 / details 3) or **stack** (form then details) on the narrow end.
- Inputs grow to comfortable touch height (≥48px).

## 15. Footer (`#footer`)
- 4-column **→ 2-column** (brand+nav / contact+legal), or stacked at the narrow end.

---

## Motion on Tablet

| Effect | Status |
|--------|--------|
| Lenis smooth scroll | Retained |
| Reveals / split text | Retained |
| Parallax | Softened (reduced factor) |
| Marquee | Retained |
| Pinned Process | Retained (may switch to vertical) |
| Custom cursor / magnetic | Off on touch; light on hover-capable |
| Counters | Retained |

All motion still honors `prefers-reduced-motion` (see `07 §9`).

---

## Spacing Cheat-Sheet (tablet)

| Context | Space |
|---------|-------|
| Section padding-y | ~6–8rem |
| Header → content | 40–48px |
| Grid gap | 20–24px |
| Card padding | 24px (28–32px ProductCards) |
| Touch target min | 48×48px |
