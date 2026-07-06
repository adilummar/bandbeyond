# Development Plan — B and Beyond

Engineering plan for the single-page cinematic marketing site: stack, structure, phased build, performance budget, SEO/schema, accessibility, and deployment.

---

## 1. Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | **Next.js 15** (App Router), React |
| Styling | **Tailwind CSS** (design tokens mapped to theme) |
| Animation | **GSAP + ScrollTrigger** |
| Smooth scroll | **Lenis** (lerp ~0.1) |
| Fonts | Space Grotesk (display), Inter (body), Instrument Serif (italic accent) via `next/font` |
| Forms | Server action / API route → email (Resend/Nodemailer) |
| Hosting | Vercel (recommended for Next.js 15) |
| Language | TypeScript |

Tokens from `04`–`07` are declared once as CSS variables + Tailwind theme extensions; components never hard-code values.

---

## 2. Folder Structure

```
app/
  layout.tsx            # fonts, <html> lang, metadata, providers
  page.tsx              # single-page composition (all sections)
  globals.css           # tokens (CSS vars), base, Tailwind layers
  sitemap.ts
  robots.ts
  api/contact/route.ts  # form submission handler

components/
  layout/     Navbar, Footer, Preloader
  sections/   Hero, TrustedBy, About, Services, Products,
              Process, WhyChooseUs, CaseStudies, Technologies,
              Testimonials, Faq, Contact
  ui/         Button, MagneticButton, GlassCard, ServiceCard,
              ProductCard, ProcessStep, StatCounter, Marquee,
              Accordion, TestimonialCarousel, CustomCursor, SectionLabel

lib/
  motion/     lenis.ts, scrollTriggerSetup.ts, useReveal.ts,
              useMagnetic.ts, useReducedMotion.ts
  data/       services.ts, products.ts, process.ts,
              testimonials.ts, faq.ts, caseStudies.ts, tech.ts
  utils/      cn.ts, splitText.ts

public/       fonts (if self-hosted), images, og, favicon
tailwind.config.ts
```

Content (services, products, process, FAQ, testimonials) lives in typed `lib/data/*` files so copy is edited in one place.

---

## 3. Build Phases & Milestones

| Phase | Milestone | Scope |
|-------|-----------|-------|
| 0 — Setup | Foundations | Next.js 15 + TS + Tailwind; tokens as CSS vars + theme; fonts; base layout, lint/format |
| 1 — System | Component library | Build `ui/` primitives (Button, MagneticButton, GlassCard, SectionLabel, cards, Accordion, StatCounter, Marquee) with states/variants per `08` |
| 2 — Motion core | Scroll engine | Lenis + ScrollTrigger sync, `useReveal`, `useMagnetic`, `useReducedMotion`, CustomCursor, Preloader |
| 3 — Sections | Content assembly | Compose all 13 sections + Footer in scroll order using data files |
| 4 — Choreography | Cinematic pass | Split-text reveals, pinned Process, parallax, marquees, counters, carousel |
| 5 — Responsive | Breakpoints | Desktop/tablet/mobile per `09`–`11`; drawer nav; touch targets |
| 6 — Integrate | Forms + wiring | Contact form → email; click-to-call/mailto; anchor + active-link nav |
| 7 — Quality | Perf/SEO/A11y | Meet budget below; schema; a11y audit; cross-browser/device QA |
| 8 — Launch | Deploy | Vercel production, domain, analytics, monitoring |

---

## 4. Performance Budget (target 95+ Lighthouse, all categories)

| Metric | Target |
|--------|--------|
| Performance / Best Practices / SEO / A11y | ≥ 95 |
| LCP | < 2.5s (mobile 4G) |
| CLS | < 0.1 |
| INP | < 200ms |
| Total JS (initial) | < 200KB gzipped |
| Fonts | ≤ 4 files, subset Latin, `display: swap`, preload critical |
| Images | `next/image`, AVIF/WebP, responsive `sizes`, lazy below fold |

**Tactics:** code-split GSAP/section timelines; dynamic-import Preloader/heavy sections; `will-change` only while animating; animate transform/opacity only; cap blur radius; avoid layout thrash; tree-shake; defer third-party scripts.

---

## 5. SEO & Schema

- Per-page `metadata` (title, description, canonical); `metadataBase` set.
- **Open Graph + Twitter cards** with branded OG image.
- Semantic landmarks: one `<h1>` (Hero), `<section>` per block with `aria-labelledby`, `<nav>`, `<main>`, `<footer>`.
- `app/sitemap.ts` + `app/robots.ts`.
- Anchors are real, deep-linkable fragments (`01 §5`).
- **JSON-LD structured data:**
  - `Organization` — name "B and Beyond", tagline "Building Beyond Expectations", logo, `sameAs` socials.
  - `LocalBusiness` — Kozhikode, Kerala; phones `+91 9746117985`, `+91 8086645733`; email `bandbeyondofficial@gmail.com`; `areaServed`: India, Dubai/UAE, Qatar, Saudi Arabia, United Kingdom, United States.
  - `Service` / `OfferCatalog` — the 18 services and 4 software products.
  - `FAQPage` — mirrors the FAQ accordion.
  - `BreadcrumbList` — where secondary routes exist.
- Fast, mobile-first, crawlable content (text is real DOM, not images).

---

## 6. Accessibility Checklist (WCAG 2.1 AA)

- [ ] `<html lang="en">`; logical heading order (single H1).
- [ ] Color contrast per `05` (faint/pure accents large-text only).
- [ ] Visible focus ring on all interactive elements (blue, `05`).
- [ ] Full keyboard operability: nav, drawer, accordion, carousel, form.
- [ ] `prefers-reduced-motion` honored globally (`07 §9`).
- [ ] Custom cursor never hides system cursor on touch/keyboard.
- [ ] Accordion: `aria-expanded`/`aria-controls`, button+region.
- [ ] Carousel: roledescription, pause control, live-region politeness, keyboard.
- [ ] Marquee pausable; not the sole conveyor of info.
- [ ] Forms: labels tied to inputs, error text + `aria-describedby`, no color-only errors.
- [ ] Touch targets ≥48px (`11`); ≥8px spacing.
- [ ] Images have meaningful `alt`; decorative marked `alt=""`.
- [ ] Skip-to-content link for keyboard users.

---

## 7. Deployment Notes

- **Platform:** Vercel; preview deploys per PR, production on `main`.
- **Env:** email provider key, form recipient, analytics IDs — as encrypted env vars (never committed).
- **Domain:** custom domain + HTTPS (auto); `www`→apex redirect.
- **Caching:** static/ISR where applicable; immutable hashed assets; edge CDN.
- **Monitoring:** Vercel Analytics / Speed Insights; error tracking (e.g., Sentry) optional.
- **Pre-launch gate:** Lighthouse CI ≥95 across categories; a11y audit clean; cross-browser (Chrome, Safari, Firefox, Edge) + real-device (iOS/Android) QA; forms deliver end-to-end.
- **Post-launch:** submit sitemap to Search Console; verify structured data; monitor Core Web Vitals.

---

## 8. Definition of Done
A section is done when it: matches the wireframe/layout specs (`03`, `09`–`11`), uses only tokens (`04`–`07`), implements its components per `08`, animates with reduced-motion fallback, is keyboard-accessible, and holds the performance budget on a mid-tier mobile device.
