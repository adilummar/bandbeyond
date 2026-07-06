# Mobile Design — B and Beyond (<768px)

Mobile is single-column, touch-first, and motion-simplified while preserving the premium feel. Type continues via `clamp()` (lands near the `min` values). Gutter resolves to `~1.25rem`. Everything is reachable with the thumb.

---

## 1. Global Adjustments

| Property | Mobile value |
|----------|--------------|
| Layout | Single column |
| Grid gutter | `~1.25rem` (20px) |
| Section padding-y | ~4–6rem (lower end of clamp) |
| Custom cursor | Off (touch) |
| Magnetic buttons | Off — plain, full-width buttons |
| Touch target min | 48×48px |
| Base font | 16px (prevents iOS input zoom) |

Hero headline lands near `3rem` (`clamp` min); H2 ~`2.2rem`. No manual font overrides needed.

---

## 2. Navigation — Drawer

- Navbar: logo left, hamburger right; glass bar, condenses on scroll.
- Tap hamburger → **full-screen drawer** (glass over `#050505` scrim):
  - Anchor list (About · Services · Products · Process · Work · Contact), large tap rows (≥56px), staggered reveal.
  - Primary "Start a Project" button pinned near bottom.
  - Contact quick links (call / email) at the foot.
- Close via X or backdrop tap; body scroll locked while open; focus trapped; `Esc`/back closes.

---

## 3. Section Specs (top → bottom)

**Hero (`#hero`)** — Full-height. Label, headline (italic accent on "Beyond"), lead, then **stacked full-width** CTAs (primary above secondary). Reduced/no orbs.

**Trusted By (`#trusted`)** — Marquee rows retained (great on mobile), 1–2 rows to limit height; auto-scroll, no hover.

**About (`#about`)** — Stacked: headline → lead → media → Mission → Vision, each full width.

**Services (`#services`)** — ServiceCards **single column** (or 2-up if compact variant stays legible). 18 cards stack; reveal on scroll. Consider a "show more" after the first 8–10 to shorten scroll (optional).

**Software Products (`#products`)** — ProductCards **stacked**, full width, radius 28px. Feature lists single column. Per-card "Request a Demo" full-width button.

**Development Process (`#process`)** — **Vertical** ProcessStep list; progress line runs down the left. Pin optional/removed on mobile — prefer simple scroll-reveal per step to avoid janky pins.

**Why Choose Us (`#why-us`)** — Pillars stacked list; timeline vertical; StatCounters **2×2** or single column, count-up on reveal.

**Case Studies (`#work`)** — Filter chips horizontally scrollable row; cards **single column**. Tap = view.

**Technologies (`#tech`)** — Marquee (preferred) or **2–3 column** compact grid.

**Testimonials (`#testimonials`)** — Full-width carousel, **swipe** primary; dots beneath; arrows optional.

**FAQ (`#faq`)** — Full-width accordion, 56px+ rows, one-open pattern.

**Contact (`#contact`)** — **Stacked**: gradient headline → contact details (tap-to-call, mailto, location) → form. Inputs full-width, ≥48px tall, 16px font. Submit full-width.

**Footer (`#footer`)** — Fully stacked: brand+tagline, nav list, contact, legal, socials, copyright.

---

## 4. Touch & Ergonomics

| Rule | Spec |
|------|------|
| Min tap target | 48×48px (56px for nav/FAQ rows) |
| Spacing between targets | ≥8px |
| Primary actions | Full-width pill buttons |
| Thumb zone | Key CTAs reachable in lower-mid screen; sticky "Start a Project" bar optional |
| Inputs | 16px font (no zoom), 48px height, clear focus ring |
| Horizontal scroll | Only for intentional chips/marquees — never the page |

---

## 5. Simplified Motion

| Effect | Mobile status |
|--------|---------------|
| Lenis smooth scroll | Retained (light) — or native if perf suffers |
| Reveals (opacity + y40) | Retained, shorter distance/duration |
| Split-text | Simplify to line/word fade to protect perf |
| Parallax | Minimal or off |
| Pinned Process | Off → scroll-reveal |
| Marquee | Retained |
| Custom cursor / magnetic | Off |
| Counters | Retained |
| Preloader | Retained, brief |

Reduced-motion (`07 §9`) further strips animation to opacity fades / instant. Performance budget (`12`) is stricter on mobile — throttle blur/parallax, lazy-load below-fold media.

---

## 6. Mobile Performance Notes
- Lazy-load Case Study and About imagery; use `next/image` responsive sizes.
- Defer non-critical GSAP timelines until section nears viewport.
- Cap `backdrop-blur` radius on glass to protect scroll FPS on mid-range Android.
- Preload only critical fonts (Space Grotesk display weight + Inter body); swap the rest.
- Target Largest Contentful Paint < 2.5s on 4G / mid-tier device.
