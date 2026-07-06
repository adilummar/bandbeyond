# Motion System — B and Beyond

Motion makes the page cinematic. It is choreographed, token-driven, and always respectful of user preferences. Built with **Lenis** (smooth scroll) + **GSAP + ScrollTrigger** (reveals, pins, parallax, counters).

---

## 1. Easing Curves

| Token | Curve | Use |
|-------|-------|-----|
| `--ease-expo` (primary) | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveals, scroll-to, most transitions (expo-out) |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Neutral UI transitions (hover, small state) |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Symmetric moves (accordion open/close) |
| Lenis lerp | `~0.1` | Smooth-scroll interpolation factor |

Default to `--ease-expo`. It produces the fast-start, slow-settle feel that reads as "expensive."

---

## 2. Duration Tokens

| Token | Duration | Use |
|-------|----------|-----|
| `--dur-micro` | `0.3s` | Hover, focus, button press, cursor morph |
| `--dur-standard` | `0.6s` | Card reveals, section transitions, accordion |
| `--dur-reveal` | `0.9s` | Hero/large text mask reveals, pinned entrances |

Stagger children by **60–120ms** within a group.

---

## 3. Core Reveal Pattern

The signature entrance, applied to most on-scroll content:

```
from: { opacity: 0, y: 40 }
to:   { opacity: 1, y: 0 }
ease: cubic-bezier(0.16, 1, 0.3, 1)   // --ease-expo
duration: 0.6–0.9s
stagger: 0.08s
trigger: element enters ~80% viewport (ScrollTrigger start "top 80%")
once: true
```

### Text mask / split reveals
- Split headlines into lines (or words) via a splitting utility.
- Wrap each line in an `overflow: hidden` mask; translate the inner line from `110%`→`0` (Y) with `--ease-expo`, `--dur-reveal`, staggered per line.
- Used for Hero, About headline, Contact headline. The italic accent word reveals with its line.

---

## 4. Scroll Behaviors

| Behavior | Where | Spec |
|----------|-------|------|
| Smooth scroll | Global | Lenis, lerp ~0.1; drives GSAP ticker via ScrollTrigger.update |
| Scroll-driven reveals | Most sections | ScrollTrigger `once`, start `top 80%` |
| Pinned / sticky | Development Process | Pin section; scrub step track + progress line |
| Parallax | Hero orbs, About media, Case Study thumbs | translateY on scroll, factor 0.1–0.3, scrubbed |
| Marquee | Trusted By, Technologies | Infinite `x` loop; pause on hover; direction alternates per row |
| Counters | Why Choose Us stats | Count-up on reveal, tabular numerals, `--dur-reveal` |
| Scroll progress | Global (optional) | Gradient bar bound to scroll 0→1 |
| Navbar condense | Global | Shrinks / stronger glass after Hero passes |

**Integration note:** Lenis and ScrollTrigger must be synchronized — register `lenis.on('scroll', ScrollTrigger.update)` and drive Lenis from `gsap.ticker` so scrubbed animations track the smoothed scroll position.

---

## 5. Micro-interactions

| Element | Interaction | Spec |
|---------|-------------|------|
| Button | Hover | Background/gradient shift + subtle scale 1.0→1.02, `--dur-micro`, `--ease-standard` |
| Button | Press | Scale 0.98, `--dur-micro` |
| GlassCard | Hover | Border brightens to `rgba(255,255,255,0.16)`, glass fill +2%, slight lift (y −4px) |
| Link | Hover | Underline wipe (gradient) left→right, `--dur-micro` |
| Accordion | Toggle | Height auto + rotate chevron 0→45°/90°, `--ease-in-out`, `--dur-standard` |
| Filter chip | Active | Fill → gradient; layout reflow with FLIP, `--dur-standard` |
| Input | Focus | Blue focus ring fade-in, label lift, `--dur-micro` |

---

## 6. Custom Cursor

| Aspect | Spec |
|--------|------|
| Base | Small dot (8–10px) `--white`, `mix-blend-mode: difference` |
| Follower ring | 32–40px outline, lags cursor with lerp ~0.15 |
| Hover (interactive) | Ring scales to ~1.6–2×; may fill low-opacity glass |
| Hover (media/case) | Morphs into a labeled pill ("View", "Drag") |
| Motion | Position lerped every frame; `--ease-expo` for scale morphs |
| Disable | Hidden on touch devices and when `prefers-reduced-motion: reduce` |

Native cursor is hidden (`cursor: none`) only on pointer:fine devices; always keep a visible cursor for touch/keyboard.

---

## 7. Magnetic Button

| Aspect | Spec |
|--------|------|
| Trigger zone | Pointer within ~80–120px of button center |
| Pull | Button translates toward pointer up to ~30% of offset (clamped ~12–16px) |
| Label pull | Inner label moves at a smaller factor for parallax depth |
| Return | Springs back on mouse-leave, `--ease-expo`, `--dur-micro` |
| Pairing | Combined with hover scale + gradient fill on the primary CTA |
| Disable | Effect off on touch and reduced-motion; button remains fully functional |

---

## 8. Preloader Motion

1. Brand mark mask-reveals (lines translate up from mask).
2. Counter 0→100 (`--dur-reveal` × pacing), tabular numerals.
3. Signature gradient sweep across the mark.
4. Exit: clip-path/curtain wipe upward (`--ease-expo`), handing off to Hero, whose first reveal begins as the curtain clears.

Preloader must not block interactivity longer than necessary; gate on critical font + hero asset load, with a hard timeout fallback.

---

## 9. Reduced-Motion Strategy

When `@media (prefers-reduced-motion: reduce)`:

- **Disable:** Lenis smooth scroll (use native scroll), parallax, marquees auto-scroll, custom cursor, magnetic effect, pinned scrubbing, counters count-up (show final value).
- **Simplify reveals:** replace translate+mask with a short opacity fade (≤200ms) or show content immediately.
- **Preloader:** show final state briefly, skip sweep/wipe.
- **Keep:** all content accessible, all anchors as instant jumps, focus states intact.

Implement as a single guard checked at init; every motion module reads it and no-ops or degrades gracefully. Motion is an enhancement — the site is fully usable without any of it.

---

## 10. Performance Guardrails

- Animate only `transform` and `opacity` (GPU-friendly); avoid layout-triggering properties.
- Use `will-change` sparingly on actively animating elements; remove after.
- Kill/clean ScrollTriggers on route change; batch reveals with `ScrollTrigger.batch`.
- Cap parallax and blur intensity on lower-end devices; test against the performance budget in `12`.
