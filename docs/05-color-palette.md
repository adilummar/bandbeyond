# Color Palette — B and Beyond

Dark, cinematic palette. Near-black foundations, frosted glass surfaces, and a restrained electric accent trio unified by one signature gradient. These are the **exact** production tokens — code and docs must match.

---

## 1. Backgrounds & Surfaces

| Token | Hex / Value | Usage |
|-------|-------------|-------|
| `--bg` | `#050505` | Global page base; the void behind all sections |
| `--surface-1` | `#0B0B0F` | Section backgrounds, base cards |
| `--surface-2` | `#0D0D12` | Raised cards, nested panels, input fields |
| `--glass` | `rgba(255,255,255,0.04)` | Glass surfaces (cards, navbar, overlays) |
| `--glass-border` | `rgba(255,255,255,0.08)` | 1px border on glass; applied with `backdrop-blur` |

**Glass recipe:** `background: rgba(255,255,255,0.04)` · `border: 1px solid rgba(255,255,255,0.08)` · `backdrop-filter: blur(16–24px)`. Use for Navbar, GlassCard, ServiceCard, and overlay panels.

---

## 2. Text

| Token | Hex | Usage | Contrast on `#050505` |
|-------|-----|-------|-----------------------|
| `--text` | `#F5F5F7` | Headings, primary copy | ~18.9:1 — AAA |
| `--text-muted` | `#9BA1AC` | Sub-copy, labels, secondary | ~7.6:1 — AAA (normal text) |
| `--text-faint` | `#6B7280` | Meta, captions, disabled, placeholders | ~4.4:1 — AA (large text) / borderline for small |

**Rule:** `--text-faint` is reserved for **large or non-essential** text (≥18.66px/24px bold, or captions). Never use it for body-size critical content.

---

## 3. Accents

| Token | Hex | Role |
|-------|-----|------|
| `--blue` | `#3B6EF6` | Primary accent — links, primary CTA base, focus |
| `--purple` | `#7B5CFF` | Secondary accent — gradient midpoint, highlights |
| `--cyan` | `#24D3EE` | Tertiary accent — gradient terminus, active/interactive glow |
| `--white` | `#FFFFFF` | Pure white — hairlines, top highlights, key emphasis |

**Accent contrast notes (on `#050505`):**
- `#3B6EF6` ≈ 4.0:1 — acceptable for large text/UI, **not** for small body text. Use white/`--text` for accent-colored small text; reserve blue for large type, icons, and fills.
- `#24D3EE` ≈ 9.5:1 — safe for text and UI.
- `#7B5CFF` ≈ 3.6:1 — decorative/large only; do not set small text in pure purple.

For any accent used behind white foreground (e.g., CTA fill), white on `#3B6EF6` ≈ 3.5:1 — pair with sufficient font weight/size (≥16px semibold) and rely on the gradient's lighter cyan zone for text-bearing areas.

---

## 4. Signature Gradient

```css
--gradient: linear-gradient(135deg, #3B6EF6 0%, #7B5CFF 50%, #24D3EE 100%);
```

| Property | Value |
|----------|-------|
| Angle | 135° |
| Stops | `#3B6EF6` 0% → `#7B5CFF` 50% → `#24D3EE` 100% |

**Applications**
- **Text clip:** italic accent words / hero emphasis via `background-clip: text`.
- **CTA fill:** primary MagneticButton background.
- **Edge light:** 1px gradient border on featured cards / active states.
- **Ambient orbs:** blurred radial derivatives in Hero (low opacity).
- **Progress:** scroll-progress bar and Process step-line.

**Discipline:** one gradient focal point per viewport. As large area fill it loses its premium punch — keep it for accents, text, and glows.

---

## 5. Functional / State Colors

| State | Suggested value | Notes |
|-------|-----------------|-------|
| Success | `#24D3EE` (cyan) or `#22C55E` | Reuse cyan to stay on-palette where possible |
| Error | `#F0546A` | Warm red tuned to sit against dark base; ~4.6:1 |
| Warning | `#F5A524` | Amber; large text/icons |
| Focus ring | `#3B6EF6` 2px + 2px offset | Visible on dark; meets AA non-text contrast |

Keep functional colors minimal and only in forms/validation — the brand story stays in the blue→purple→cyan trio.

---

## 6. Opacity Scale (for overlays & hairlines)

| Purpose | Value |
|---------|-------|
| Hairline / divider | `rgba(255,255,255,0.06–0.08)` |
| Glass fill | `rgba(255,255,255,0.04)` |
| Hover lift on glass | `rgba(255,255,255,0.06)` |
| Scrim over media | `rgba(5,5,5,0.6–0.8)` |

---

## 7. Accessibility Summary

- **Body text:** always `--text` (#F5F5F7) or `--text-muted` (#9BA1AC) — both AAA/AA on base.
- **Faint & pure accents:** large text, icons, or decoration only.
- **Never** rely on color alone for meaning (filters, validation): pair with icon/label.
- **Focus visible:** every interactive element shows the blue focus ring; do not remove outlines without a replacement.
- **Contrast targets:** 4.5:1 for normal text, 3:1 for large text and UI components — verified above.
