# Typography — B and Beyond

Typography carries the premium, cinematic voice. Three families, one fluid scale, disciplined usage.

---

## 1. Font Families

| Role | Family | Fallback stack | Notes |
|------|--------|----------------|-------|
| Display / Headings | **Space Grotesk** | `"Space Grotesk", "Inter", system-ui, sans-serif` | Geometric, technical character; all hero/section headings |
| Body / UI | **Inter** | `"Inter", system-ui, -apple-system, sans-serif` | Body copy, labels, buttons, form fields |
| Italic editorial accent | **Instrument Serif** | `"Instrument Serif", Georgia, serif` | Emphasized word(s) inside headlines only |

**Loading:** self-host via `next/font` (or Fontsource) with `display: swap`, preload the Space Grotesk + Instrument Serif weights used above the fold. Subset to Latin. See `12-development-plan.md`.

---

## 2. Fluid Type Scale

All heading and lead sizes are fluid via `clamp(min, preferred, max)` so breakpoints handle structure, not font math.

| Token | Family | `clamp()` | Weight | Line-height | Letter-spacing |
|-------|--------|-----------|--------|-------------|----------------|
| Hero | Space Grotesk | `clamp(3rem, 9vw, 10rem)` | 500–700 | 0.95–1.0 | −0.02em |
| H2 | Space Grotesk | `clamp(2.2rem, 5.5vw, 5rem)` | 500–600 | 1.02 | −0.015em |
| H3 | Space Grotesk | `clamp(1.5rem, 3vw, 2.5rem)` | 500 | 1.1 | −0.01em |
| Body-lg (lead) | Inter | `clamp(1.05rem, 1.4vw, 1.35rem)` | 400 | 1.6 | 0 |
| Body | Inter | `1rem` | 400 | 1.65 | 0 |
| Label | Inter | `0.75rem` | 500–600 | 1.2 | **0.2em**, `text-transform: uppercase` |

**Small print / meta:** `0.8125rem` (13px), Inter 400, `--text-faint`.

---

## 3. Weights

| Family | Weights used | Where |
|--------|--------------|-------|
| Space Grotesk | 400, 500, 600, 700 | Headings; 500–600 default, 700 for hero emphasis |
| Inter | 400, 500, 600 | Body 400; UI/labels 500; buttons 600 |
| Instrument Serif | 400 (italic) | Accent words only |

Keep the palette of weights tight. Contrast comes from size, family, and italic — not many weights.

---

## 4. Italic-Accent Rule (Instrument Serif)

The signature typographic move: **one emphasized word** in a headline is set in *Instrument Serif italic*, optionally with the signature gradient text-clip.

- Usage: `Building <em>Beyond</em> Expectations`, `Let's build <em>beyond</em> expectations.`
- Set the accent word in Instrument Serif, italic, at the **same optical size** as its heading (it will read slightly larger due to the serif's proportions — that is intentional).
- Maximum **one** accent word per headline. Never accent whole phrases.
- Optional gradient: apply `--gradient` via `background-clip: text` to the accent word only.
- The accent word must remain part of the real text node (selectable, in the DOM) for SEO/accessibility — never an image.

---

## 5. Usage Rules

- **Hierarchy:** one Hero per page; one H2 per section (the SectionLabel is a Label, not a heading). H3 for card titles / sub-sections.
- **SectionLabel:** the uppercase `0.2em` Label token, often prefixed with a small dot/degree glyph (e.g., `° WHAT WE DO`). It orients but never replaces the H2.
- **Measure:** body text max ~70ch; lead paragraphs max ~55ch for elegance.
- **Alignment:** left-aligned by default; centered only for Preloader, Testimonials, and the Contact headline.
- **Numerals:** use tabular figures for StatCounters so digits don't jitter during count-up.
- **Case:** sentence case for body and most headlines; UPPERCASE only for Labels.
- **Do not** justify text, letter-space body copy, or stack more than two type families in a single element.

---

## 6. Line-Height & Rhythm

| Context | Line-height |
|---------|-------------|
| Hero / large display | 0.95–1.0 (tight, cinematic) |
| H2 / H3 | 1.02–1.1 |
| Body-lg lead | 1.6 |
| Body | 1.65 |
| Label | 1.2 |

Vertical rhythm follows the 8px base (paragraph spacing 16–24px; heading-to-body 16–24px; section stacks per `04`).

---

## 7. Letter-Spacing Reference

| Token | Letter-spacing |
|-------|----------------|
| Hero | −0.02em |
| H2 | −0.015em |
| H3 | −0.01em |
| Body / Body-lg | 0 |
| Label | +0.2em (uppercase) |

Negative tracking on large display sizes tightens the premium look; positive tracking is reserved for uppercase Labels.

---

## 8. Accessibility

- Base body ≥16px; never below 13px for meaningful text.
- Respect user zoom — all sizes in `rem`, never `px`-locked heights on text.
- Color pairing per `05-color-palette.md` (faint text large-only).
- Line length capped for readability; sufficient line-height for dyslexia-friendly reading.
