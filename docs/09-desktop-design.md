# Desktop Design — B and Beyond (≥1024px)

Layout specification for desktop. Container max-width **1440px**, centered, with gutter `clamp(1.25rem, 5vw, 6rem)`. Section vertical padding `clamp(6rem, 12vh, 12rem)`. Grid: 12 columns, column gap 24–32px (multiple of 8px base).

---

## 1. Global Grid

| Property | Value |
|----------|-------|
| Container max-width | 1440px |
| Columns | 12 |
| Gutter (outer) | `clamp(1.25rem, 5vw, 6rem)` |
| Column gap | 24px (32px on wide) |
| Section padding-y | `clamp(6rem, 12vh, 12rem)` |
| Baseline unit | 8px |

Content spans within the 12-col grid; full-bleed elements (marquees, orbs, pinned tracks) escape the container to the viewport edges.

---

## 2. Navbar

- Fixed top, full-bleed glass bar; inner content aligned to container.
- Height ~72–80px (top), condenses to ~60–64px after Hero.
- Layout: logo (cols 1–3) · anchor links (centered, cols 4–9) · CTA MagneticButton (cols 11–12, right).

---

## 3. Hero (`#hero`)

- Full viewport height (min-height 100svh).
- Content left-weighted: SectionLabel + Hero headline + lead + CTAs occupy cols 1–8; cols 9–12 breathe with parallax orbs.
- Headline `clamp(3rem, 9vw, 10rem)`, max 3 lines, italic accent on "Beyond".
- CTA row: primary MagneticButton + ghost secondary, 16px gap.
- Scroll cue bottom-left of content column.

---

## 4. Trusted By (`#trusted`)

- Three full-bleed marquee rows, vertical rhythm 24–32px between rows.
- SectionLabel within container above rows.
- Row heights ~64–80px; alternating direction; pause on hover.

---

## 5. About (`#about`)

- Two-column: text cols 1–6, media cols 8–12 (parallax visual).
- Split-reveal headline (H2), lead paragraph beneath.
- Mission / Vision as a 2-up beneath, each in its own column block (cols 1–5 / 7–11), GlassCard optional.

---

## 6. Services (`#services`)

- SectionLabel + H2 header block (cols 1–8).
- **4-column** ServiceCard grid (each card spans 3 of 12), 24–32px gaps.
- 18 cards → 5 rows (last row partial). Staggered reveal by row.
- Optional group headers (Websites / Applications / Craft) as Labels between clusters.

---

## 7. Software Products (`#products`)

- **2×2** ProductCard grid; each card spans 6 columns.
- Large radius 28px, generous internal padding (32–48px).
- Feature list as two sub-columns inside wide cards if list is long (e.g., Madrasa's 9 features).
- Per-card CTA "Request a Demo" bottom-left.

---

## 8. Development Process (`#process`) — pinned

- Section pins for the duration of the step sequence.
- Horizontal step track: 8 ProcessSteps advance with scroll; gradient progress line beneath.
- Active step detail panel (title + description) occupies cols 1–6; step index markers span full width.
- Total pinned scroll distance ≈ 8 × ~40vh (tunable); unpins into Why Choose Us.

---

## 9. Why Choose Us (`#why-us`)

- Two-column: value pillars (cols 1–5) · engagement timeline (cols 7–12).
- StatCounter row full-width beneath: 4 counters, each spanning 3 columns, count-up on reveal.

---

## 10. Case Studies (`#work`)

- Filter bar (chips) right-aligned in header row, H2 left.
- **3-column** grid of image-led GlassCards (each spans 4 columns).
- Filtering triggers FLIP reflow (`--dur-standard`).
- Card: media on top, client/industry, tag row, "View case" affordance (custom cursor morph on hover).

---

## 11. Technologies (`#tech`)

- **5-column** logo/label grid (2 rows for 10 items), or a single slow marquee.
- Monochrome default, color/gradient on hover.
- Centered within cols 1–12 with comfortable gaps.

---

## 12. Testimonials (`#testimonials`)

- Centered carousel, content max-width ~cols 3–10 (~60ch quote).
- Large quote (Body-lg → H3 scale), attribution beneath, dots + arrows.
- Arrows flank the quote (cols 1–2 / 11–12); drag enabled.

---

## 13. FAQ (`#faq`)

- Single-column accordion constrained to cols 3–10 (readability).
- H2 + SectionLabel header left-aligned above; each row full accordion width.

---

## 14. Contact (`#contact`)

- Large gradient headline spanning cols 1–10.
- Two-column body: form (cols 1–6) · contact details (cols 8–12).
- Form: stacked inputs, Service select, submit MagneticButton (fullWidth within its column).
- Contact details: click-to-call phones, mailto email, location.

---

## 15. Footer (`#footer`)

- 4-column layout: brand+tagline (cols 1–4), Explore nav (cols 6–8), Contact (cols 9–12).
- Divider hairline, then bottom row: copyright left, legal center/right, socials right.

---

## Spacing Cheat-Sheet (desktop)

| Context | Space |
|---------|-------|
| Section top/bottom padding | `clamp(6rem, 12vh, 12rem)` |
| Header block → content | 48–64px |
| Grid column gap | 24–32px |
| Card internal padding | 24px (32–48px for ProductCards) |
| CTA row gap | 16px |
| Stat/marquee row rhythm | 24–32px |
