# Component Library — B and Beyond

Catalog of every UI component with its purpose, props, states, and variants. All components consume design tokens (`04`–`07`) — no hard-coded colors, radii, or easings.

Conventions: props shown as `name: type` (`?` = optional). States list interactive conditions. Variants list visual forms.

---

## 1. Button

Base action element. Pill radius (`9999px`), Inter 600.

**Props**
- `variant: "primary" | "secondary" | "ghost"`
- `size?: "sm" | "md" | "lg"` (default `md`)
- `href?: string` (renders as link/anchor) · `onClick?`
- `iconRight?: node` · `disabled?: boolean` · `fullWidth?: boolean`

**Variants**
| Variant | Fill | Text | Border |
|---------|------|------|--------|
| primary | signature gradient | white | none |
| secondary | glass `rgba(255,255,255,0.04)` | `--text` | `--glass-border` |
| ghost | transparent | `--text` | 1px `--glass-border` |

**States:** default · hover (scale 1.02, gradient/border shift, `--dur-micro`) · active (scale 0.98) · focus (blue ring) · disabled (opacity 0.5, no pointer).

---

## 2. MagneticButton

`Button` wrapped with magnetic pointer-follow (see `07 §7`). Used for Hero primary CTA, Navbar CTA, Contact submit.

**Props:** extends Button + `strength?: number` (0–1, default 0.3) · `radius?: number` (px trigger zone, default 100).
**States:** adds `magnetized` (pointer in zone) · reverts with spring on leave.
**Disable:** falls back to plain Button on touch / reduced-motion.

---

## 3. GlassCard

Foundational frosted surface. Base for ServiceCard/ProductCard and standalone panels.

**Props:** `radius?: 24 | 28` (default 24) · `padding?: scale` · `interactive?: boolean` · `glow?: boolean` (gradient edge) · `as?: element`.
**Style:** `bg rgba(255,255,255,0.04)`, `1px rgba(255,255,255,0.08)` border, `backdrop-blur`.
**States (interactive):** hover (border → `rgba(255,255,255,0.16)`, lift y −4px, fill +2%) · focus-within (blue ring).

---

## 4. ServiceCard

GlassCard specialization for the 18 services.

**Props:** `title: string` · `description?: string` · `icon?: node` · `group?: "Websites" | "Applications" | "Craft"` · `href?: string`.
**Layout:** icon top-left, H3 title, muted one-liner, hover reveals arrow.
**States:** default · hover (arrow slides in, border brighten) · focus.
**Variants:** `compact` (title + icon only) · `detailed` (with description).

---

## 5. ProductCard

Large card (radius 28px) for the 4 software products.

**Props**
- `name: string` · `tagline?: string`
- `features: string[]` (rendered as checked list)
- `icon?: node` · `ctaLabel?: string` (default "Request a Demo") · `onCta?`

**Example data**
- Auditorium Management → Booking, Hall Availability, Payment Tracking, Customer Management, Reports.
- Architectural Firm → Project Tracking, Client Management, Site Progress, Staff Management, Documents, Billing.
- Hifzul Quran College → Student Management, Attendance, Fees, Exams, Parent Portal, Reports.
- Madrasa → Student Management, Teacher Portal, Attendance, Fees, Exams, Result Publishing, Parent App, Homework, Notifications.

**States:** default · hover (glow edge, feature list subtle stagger) · focus.
**Variants:** `featured` (gradient edge glow) · `standard`.

---

## 6. ProcessStep

One node in the Development Process (Discovery→Support).

**Props:** `index: number` (01–08) · `title: string` · `description: string` · `active?: boolean`.
**States:** upcoming (muted) · active (full text, gradient number) · complete (progress line filled behind).
**Variants:** `horizontal` (pinned track, desktop) · `vertical` (stacked, mobile).

---

## 7. StatCounter

Animated count-up metric (Why Choose Us).

**Props:** `value: number` · `suffix?: string` (e.g., `+`, `%`) · `label: string` · `duration?: number` (default `--dur-reveal`) · `decimals?: number`.
**Behavior:** counts 0→value on reveal (ScrollTrigger, once); tabular numerals; respects reduced-motion (shows final value instantly).
**States:** pre-reveal (0 or hidden) · counting · settled.

---

## 8. Marquee

Infinite horizontal scroller (Trusted By, Technologies).

**Props:** `items: node[]` · `direction?: "left" | "right"` (default left) · `speed?: number` · `pauseOnHover?: boolean` (default true) · `gap?: scale`.
**Behavior:** duplicated track for seamless loop; GSAP `x` tween.
**States:** running · paused (hover) · disabled (reduced-motion → static wrapped row).
**Variants:** `text` (labels) · `logos` (tech grid).

---

## 9. Accordion

FAQ disclosure list.

**Props:** `items: { question, answer }[]` · `single?: boolean` (one open at a time, default true) · `defaultOpen?: number`.
**Behavior:** height auto reveal, chevron rotate, `--ease-in-out`, `--dur-standard`.
**States:** collapsed · expanded · focus (keyboard) · hover.
**A11y:** button + region pattern, `aria-expanded`, `aria-controls`, arrow-key navigation.

---

## 10. TestimonialCarousel

Rotating client quotes.

**Props:** `testimonials: { quote, name, role, company, country }[]` · `autoplay?: boolean` · `interval?: number`.
**Controls:** prev/next arrows, dot pagination, drag/swipe.
**States:** active slide · transitioning · paused (hover/focus) · dragging.
**A11y:** `aria-roledescription="carousel"`, live region politeness, pause control, keyboard arrows.

---

## 11. CustomCursor

Global pointer enhancement (see `07 §6`).

**Props:** `label?: string` (for morph states) · reads global hover context.
**States:** default dot · hover-interactive (ring scale) · hover-media (label pill) · hidden (touch / reduced-motion).

---

## 12. Preloader

First-paint brand gate (see `07 §8`).

**Props:** `onComplete: () => void` · `minDuration?: number` · `timeout?: number`.
**States:** loading (counter) · exiting (gradient sweep + wipe) · done (unmounted).

---

## 13. Navbar

Fixed glass navigation.

**Props:** `links: { label, anchor }[]` · `cta: { label, anchor }` · `condensed?: boolean` (auto after Hero).
**States:** top (transparent-ish) · condensed (stronger glass, shrunk) · mobile-open (drawer).
**Behavior:** active-link tracking via ScrollTrigger; anchor clicks use `lenis.scrollTo`.
**Variants:** `desktop` (inline links) · `mobile` (hamburger → full-screen drawer).

---

## 14. Footer

Site foot: brand + tagline, anchor nav, contact (`+91 9746117985`, `+91 8086645733`, `bandbeyondofficial@gmail.com`, Kozhikode, Kerala), socials, legal (Privacy/Terms), copyright.

**Props:** `nav: {label, anchor}[]` · `contact: {...}` · `socials: {...}[]`.
**States:** default · link hover (gradient underline wipe).

---

## 15. SectionLabel

The uppercase eyebrow (`0.75rem`, letter-spacing `0.2em`, uppercase), often dot-prefixed (`° WHAT WE DO`).

**Props:** `children: string` · `color?: "muted" | "gradient"` (default muted).
**States:** static; may reveal with its section.
**Rule:** orients the section but is never a heading — every section still has its H2.

---

## Component ↔ Section Map

| Section | Components |
|---------|-----------|
| Preloader | Preloader |
| Navbar/Footer | Navbar, Footer, MagneticButton, SectionLabel |
| Hero | SectionLabel, MagneticButton, Button, CustomCursor |
| Trusted By | SectionLabel, Marquee |
| About | SectionLabel, GlassCard |
| Services | SectionLabel, ServiceCard (×18) |
| Software Products | SectionLabel, ProductCard (×4) |
| Development Process | SectionLabel, ProcessStep (×8) |
| Why Choose Us | SectionLabel, StatCounter, GlassCard |
| Case Studies | SectionLabel, GlassCard, Button (filters) |
| Technologies | SectionLabel, Marquee |
| Testimonials | SectionLabel, TestimonialCarousel |
| FAQ | SectionLabel, Accordion |
| Contact | SectionLabel, MagneticButton, Button, form inputs |
