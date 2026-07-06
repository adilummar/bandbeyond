# Information Architecture — B and Beyond

> **Building Beyond Expectations** — Web Solutions & Custom Software Development, Kozhikode, Kerala, India.

This document defines the sitemap, section hierarchy, per-section content inventory, navigation model, and anchor structure for the B and Beyond marketing website. The home page is a **single long cinematic scroll**; all primary content lives on one narrative page, with anchors driving in-page navigation.

---

## 1. Sitemap

```
/
├── #hero              (Hero)
├── #trusted           (Trusted By)
├── #about             (About — story / mission / vision)
├── #services          (Services)
├── #products          (Software Products)
├── #process           (Development Process)
├── #why-us            (Why Choose Us)
├── #work              (Case Studies)
├── #tech              (Technologies)
├── #testimonials      (Testimonials)
├── #faq               (FAQ)
└── #contact           (Contact — large CTA)

Secondary (future / progressive):
/case-studies/[slug]   (individual case study detail)
/services/[slug]       (service deep-dive)
/privacy               (Privacy Policy)
/terms                 (Terms of Service)
```

The launch scope is the **single-page cinematic scroll**. Secondary routes are reserved for phase 2 and are referenced by "View case" / "Learn more" affordances that gracefully degrade to anchors until built.

---

## 2. Section Hierarchy (scroll order)

| # | Section | Anchor | Role in narrative | Emotional intent |
|---|---------|--------|-------------------|------------------|
| 1 | Preloader | — | Brand entrance / asset gate | Anticipation |
| 2 | Hero | `#hero` | Positioning statement | Awe |
| 3 | Trusted By | `#trusted` | Social proof / reach | Trust |
| 4 | About | `#about` | Story, mission, vision | Connection |
| 5 | Services | `#services` | Capability breadth | Confidence |
| 6 | Software Products | `#products` | Proprietary IP | Credibility |
| 7 | Development Process | `#process` | How we work | Reassurance |
| 8 | Why Choose Us | `#why-us` | Differentiators + stats | Conviction |
| 9 | Case Studies | `#work` | Proof of outcomes | Desire |
| 10 | Technologies | `#tech` | Engineering depth | Respect |
| 11 | Testimonials | `#testimonials` | Human validation | Belonging |
| 12 | FAQ | `#faq` | Objection handling | Clarity |
| 13 | Contact | `#contact` | Conversion | Decision |
| — | Footer | `#footer` | Wayfinding / legal / contact | Closure |

---

## 3. Content Inventory (per section)

### 3.1 Preloader
- Brand mark "B and Beyond" (mask/split reveal).
- Percentage counter 0 → 100 (StatCounter behavior).
- Signature gradient sweep on exit.
- Exit transition to Hero (curtain / clip-path wipe).

### 3.2 Hero — `#hero`
- **Eyebrow / SectionLabel:** "Web Solutions & Custom Software"
- **Headline (Space Grotesk + Instrument Serif italic accent):** "Building *Beyond* Expectations"
- **Sub-copy (Body-lg):** Premium digital solutions for startups, businesses, educational institutions, and enterprises.
- **Primary CTA:** "Start a Project" (MagneticButton → `#contact`)
- **Secondary CTA:** "View Our Work" (ghost → `#work`)
- **Ambient:** parallax gradient orbs, custom cursor, scroll cue.

### 3.3 Trusted By — `#trusted`
- SectionLabel: "Global Reach"
- **Countries marquee:** India · Dubai · Qatar · Saudi Arabia · United Kingdom · United States
- **Client segments:** Startups · Businesses · Educational Institutions · Enterprises
- **Industries:** Auditoriums · Architecture · Islamic Education · E-commerce · SaaS
- Marquee component, dual-direction rows.

### 3.4 About — `#about`
- SectionLabel: "Who We Are"
- **Story:** Kozhikode-born studio building premium, scalable digital products.
- **Mission:** Deliver premium UI, performance, and scalability for long-term partners.
- **Vision:** Be the trusted engineering partner for ambitious brands across India, the Gulf, UK, and US.
- Split reveal headline; two/three column body; parallax portrait or abstract visual.

### 3.5 Services — `#services`
- SectionLabel: "What We Do"
- 18 services rendered as ServiceCards (GlassCard variant):
  Landing Pages · Business Websites · Static Websites · Dynamic Websites · Corporate Websites · Portfolio Websites · E-commerce Websites · Custom Web Applications · SaaS Platforms · CRM Systems · ERP Systems · Custom Software Development · UI/UX Design · API Integration · Website Redesign · Website Maintenance · Performance Optimization · SEO Ready Websites.
- Optional grouping: **Websites**, **Applications & Platforms**, **Craft & Optimization**.

### 3.6 Software Products — `#products`
- SectionLabel: "Our Products"
- Four ProductCards with feature lists:
  1. **Auditorium Management Software** — Booking Management, Hall Availability, Payment Tracking, Customer Management, Reports.
  2. **Architectural Firm Management Software** — Project Tracking, Client Management, Site Progress, Staff Management, Documents, Billing.
  3. **Hifzul Quran College Management Software** — Student Management, Attendance, Fees, Exams, Parent Portal, Reports.
  4. **Madrasa Management Software** — Student Management, Teacher Portal, Attendance, Fees, Exams, Result Publishing, Parent App, Homework, Notifications.

### 3.7 Development Process — `#process`
- SectionLabel: "How We Work"
- 8 ProcessSteps (pinned/sticky horizontal or stepped reveal):
  Discovery → Research → Planning → Design → Development → Testing → Deployment → Support.
- Each step: number, title, one-line description.

### 3.8 Why Choose Us — `#why-us`
- SectionLabel: "Why B and Beyond"
- **Value pillars:** Premium UI · Performance · Scalability · Clean Code · Security · SEO · Responsive Design · Long-term Support.
- **Timeline** of engagement lifecycle.
- **StatCounters:** projects delivered, countries served (6), avg. Lighthouse score (95+), support continuity.

### 3.9 Case Studies — `#work`
- SectionLabel: "Selected Work"
- **Filterable** grid (filters: Websites · Web Apps · SaaS · Products · E-commerce).
- Each card: thumbnail, client/industry, service tags, outcome metric, "View case".

### 3.10 Technologies — `#tech`
- SectionLabel: "Our Stack"
- Logo/label grid or marquee: React · Next.js · Node.js · Supabase · MongoDB · PostgreSQL · Tailwind CSS · Docker · AWS · Cloud.

### 3.11 Testimonials — `#testimonials`
- SectionLabel: "Client Voices"
- TestimonialCarousel: quote, name, role, company, country flag/label.

### 3.12 FAQ — `#faq`
- SectionLabel: "Good to Know"
- Accordion. Seed questions: pricing model, timelines, tech ownership, maintenance, international collaboration/timezones, support terms.

### 3.13 Contact — `#contact`
- SectionLabel: "Let's Build"
- Large gradient CTA headline: "Let's build *beyond* expectations."
- **Phone:** +91 9746117985 · +91 8086645733
- **Email:** bandbeyondofficial@gmail.com
- **Location:** Kozhikode, Kerala, India
- Form fields: Name, Email, Company, Service interest, Message.

### 3.14 Footer — `#footer`
- Brand + tagline, anchor nav, contact, socials, legal (Privacy/Terms), copyright.

---

## 4. Navigation Model

- **Navbar (fixed, glass):** logo left; anchor links center/right (About · Services · Products · Process · Work · Contact); primary "Start a Project" MagneticButton right.
- **Scroll behavior:** Lenis smooth scroll (lerp ~0.1). Anchor clicks call `lenis.scrollTo(target)` with expo-out easing.
- **Active state:** ScrollTrigger sets the active nav link as each section enters the viewport midpoint.
- **Condensed navbar:** shrinks / gains stronger glass blur after Hero scrolls past.
- **Mobile:** hamburger → full-screen drawer with the same anchor set (see `11-mobile-design.md`).
- **Progress:** optional thin gradient scroll-progress bar bound to document scroll.

---

## 5. Anchor Structure & Rules

| Anchor | Section | Scroll offset | Notes |
|--------|---------|---------------|-------|
| `#hero` | Hero | 0 | Top of page; also "logo click" target |
| `#trusted` | Trusted By | navbar height | — |
| `#about` | About | navbar height | — |
| `#services` | Services | navbar height | — |
| `#products` | Software Products | navbar height | — |
| `#process` | Development Process | navbar height | Pinned section: anchor targets its start |
| `#why-us` | Why Choose Us | navbar height | — |
| `#work` | Case Studies | navbar height | Filter state resets on anchor entry |
| `#tech` | Technologies | navbar height | — |
| `#testimonials` | Testimonials | navbar height | — |
| `#faq` | FAQ | navbar height | — |
| `#contact` | Contact | navbar height | Primary conversion anchor |
| `#footer` | Footer | 0 | — |

**Rules**
1. Every section root carries a stable `id` matching the anchor.
2. Scroll offset accounts for the fixed navbar height so headings are not clipped.
3. Anchors are real URL fragments (deep-linkable, shareable, SEO-friendly).
4. `prefers-reduced-motion` swaps Lenis smooth-scroll for native instant jumps (see `07-motion-system.md`).
5. Pinned sections (Process) expose their **entry** as the anchor target, never a mid-pin scroll position.
