# Design System — B and Beyond

> **Building Beyond Expectations.** A dark, cinematic, luxury design system for a premium web & software studio.

This is the connective document. It states the design principles, then ties together tokens (`05`, `06`, `07`), components (`08`), and layouts (`09`–`11`) into a single coherent system.

---

## 1. Design Principles

### 1.1 Minimalism with intent
Every element earns its place. Generous negative space (section padding `clamp(6rem, 12vh, 12rem)`) lets typography and motion carry the message. No decorative clutter — restraint reads as confidence.

### 1.2 Luxury through material and detail
The premium feel comes from **material** (deep near-black base `#050505`, frosted glass surfaces), **precision** (consistent 8px rhythm, 24/28px radii, pill buttons), and **finish** (custom cursor, magnetic buttons, gradient accents used sparingly). Luxury is quiet, not loud.

### 1.3 Cinematic motion
The page is one continuous film. Lenis smooth scroll, expo-out easing, split/mask text reveals, pinned sequences, and parallax create a directed, unhurried narrative. Motion is choreographed, never random.

### 1.4 Performance is a feature
Cinematic ≠ heavy. We target 95+ Lighthouse (see `12`). Motion respects `prefers-reduced-motion`. Premium and fast are non-negotiable together.

### 1.5 Systematic & scalable
Tokens drive everything. Components are composable and stateful. The system is documented so code and docs stay in lockstep.

---

## 2. Foundations at a Glance

### 2.1 Color (full detail → `05-color-palette.md`)
| Role | Token | Value |
|------|-------|-------|
| Base background | `--bg` | `#050505` |
| Surface 1 | `--surface-1` | `#0B0B0F` |
| Surface 2 | `--surface-2` | `#0D0D12` |
| Glass surface | `--glass` | `rgba(255,255,255,0.04)` |
| Glass border | `--glass-border` | `rgba(255,255,255,0.08)` |
| Text primary | `--text` | `#F5F5F7` |
| Text muted | `--text-muted` | `#9BA1AC` |
| Text faint | `--text-faint` | `#6B7280` |
| Accent blue | `--blue` | `#3B6EF6` |
| Accent purple | `--purple` | `#7B5CFF` |
| Accent cyan | `--cyan` | `#24D3EE` |
| White | `--white` | `#FFFFFF` |
| Signature gradient | `--gradient` | `linear-gradient(135deg, #3B6EF6 0%, #7B5CFF 50%, #24D3EE 100%)` |

### 2.2 Typography (full detail → `06-typography.md`)
- **Display / Headings:** Space Grotesk.
- **Body / UI:** Inter.
- **Italic editorial accent:** Instrument Serif (emphasized words in headlines).
- Fluid scale: Hero `clamp(3rem,9vw,10rem)` · H2 `clamp(2.2rem,5.5vw,5rem)` · H3 `clamp(1.5rem,3vw,2.5rem)` · Body-lg `clamp(1.05rem,1.4vw,1.35rem)` · Body `1rem` · Label `0.75rem` uppercase, letter-spacing `0.2em`.

### 2.3 Spacing & layout
- **Base unit:** 8px. All spacing is a multiple (4/8/12/16/24/32/48/64/96/128).
- **Section padding (vertical):** `clamp(6rem, 12vh, 12rem)`.
- **Container:** max-width `1440px`; gutter `clamp(1.25rem, 5vw, 6rem)`.

### 2.4 Radius
| Element | Radius |
|---------|--------|
| Cards | 24px |
| Large cards (Products) | 28px |
| Buttons | pill (`9999px`) |
| Inputs | 12–16px |

### 2.5 Motion (full detail → `07-motion-system.md`)
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out).
- **Durations:** micro `0.3s` · standard `0.6s` · reveal `0.9s`.
- **Reveal:** opacity 0→1 + translateY 40px→0, staggered.
- **Scroll:** Lenis (lerp ~0.1); GSAP + ScrollTrigger for reveals, pins, parallax, counters.

---

## 3. Elevation & Material Model

The dark theme uses **layered near-blacks + glass**, not shadows, for depth:

1. **Base** `#050505` — the void behind everything.
2. **Surface 1/2** `#0B0B0F` / `#0D0D12` — section and card backgrounds.
3. **Glass** `rgba(255,255,255,0.04)` + `1px rgba(255,255,255,0.08)` border + `backdrop-blur` — interactive/elevated cards, navbar.
4. **Accent glow** — signature gradient used as edge light, focus rings, and CTA fills; never as large flat fills.

Rule: at most one gradient focal point per viewport. Accents illuminate; they don't wallpaper.

---

## 4. Component System Overview (full catalog → `08`)

| Group | Components |
|-------|-----------|
| Actions | Button, MagneticButton |
| Surfaces | GlassCard, ServiceCard, ProductCard |
| Content | ProcessStep, StatCounter, Marquee, Accordion, TestimonialCarousel, SectionLabel |
| Chrome | Navbar, Footer, Preloader, CustomCursor |

All components consume the tokens above — no hard-coded colors, sizes, or easings in component code.

---

## 5. Responsive Strategy (full detail → `09`–`11`)

| Breakpoint | Range | Columns | Motion |
|------------|-------|---------|--------|
| Desktop | ≥1024px | up to 12 / 4-up cards | full cinematic |
| Tablet | 768–1023px | 6–8 / 2-up cards | reduced parallax, retained reveals |
| Mobile | <768px | single column | simplified: fewer pins, no custom cursor |

Type and spacing scale fluidly via `clamp()`, so breakpoints handle **structure**, not font math.

---

## 6. Voice & Tone
Confident, precise, warm. Short declarative headlines with a single italic-accented word (Instrument Serif) for emphasis. Body copy is plain and specific — no buzzword filler. The design system's tone mirrors the studio: premium, engineered, human.

---

## 7. Governance
- Tokens are the single source of truth; docs `05`–`07` are authoritative.
- Any new component must declare props, states, and variants in `08`.
- Changes to a token propagate to all consuming docs and code — keep this file's tables in sync.
