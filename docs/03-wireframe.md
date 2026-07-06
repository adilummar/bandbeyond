# Wireframe — B and Beyond (Desktop, Low-Fidelity)

Low-fidelity block layouts for each home section at desktop (≥1024px, container max-width **1440px**, gutter `clamp(1.25rem, 5vw, 6rem)`). These describe **block placement only** — visual styling lives in `04`–`06`, layout math in `09`.

Legend: `[ ]` block · `====` marquee/track · `•` list item · `▓` media · `→` motion direction.

---

## Fixed — Navbar

```
┌──────────────────────────────────────────────────────────────────────┐
│  B and Beyond        About  Services  Products  Process  Work   [ Start ]│
└──────────────────────────────────────────────────────────────────────┘
   logo (left)         center anchor links               MagneticButton (right)
   glass surface, fixed top, condenses after Hero
```

---

## 1. Preloader (overlay)

```
┌──────────────────────────────────────────────────────────────────────┐
│                                                                        │
│                        B  a n d   B e y o n d                          │
│                          ───────── 87% ─────────                       │
│                                                                        │
└──────────────────────────────────────────────────────────────────────┘
 centered brand mark + counter · gradient sweep on exit → clip-path wipe up
```

---

## 2. Hero (`#hero`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  ° WEB SOLUTIONS & CUSTOM SOFTWARE            (orb ▓)        (orb ▓)   │
│                                                                        │
│     Building  *Beyond*  Expectations                                   │
│     (Space Grotesk display + Instrument Serif italic on "Beyond")      │
│                                                                        │
│     Premium digital solutions for startups, businesses,                │
│     educational institutions & enterprises.                            │
│                                                                        │
│     [ Start a Project ]   ( View Our Work )                            │
│                                                                        │
│                          ↓ scroll                                      │
└──────────────────────────────────────────────────────────────────────┘
 left-weighted content · parallax orbs behind · custom cursor active
```

---

## 3. Trusted By (`#trusted`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  ° GLOBAL REACH                                                        │
│  ====  India · Dubai · Qatar · Saudi Arabia · UK · US · India →  ==== │
│  ====  ← Startups · Businesses · Institutions · Enterprises  ←    ==== │
│  ====  Auditoriums · Architecture · Islamic Ed · E-com · SaaS →   ==== │
└──────────────────────────────────────────────────────────────────────┘
 three marquee rows, alternating direction
```

---

## 4. About (`#about`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  ° WHO WE ARE                                                          │
│                                                                        │
│   We build premium,          ┌───────────────┐                        │
│   scalable products          │      ▓        │  parallax visual       │
│   from Kozhikode to          │   abstract    │                        │
│   the world.                 └───────────────┘                        │
│                                                                        │
│   [ Mission ]        [ Vision ]                                        │
│   copy…              copy…                                             │
└──────────────────────────────────────────────────────────────────────┘
 split-reveal headline left · media right · mission/vision two-col below
```

---

## 5. Services (`#services`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  ° WHAT WE DO                                                          │
│   Services that scale with you.                                        │
│                                                                        │
│   [ Landing ] [ Business ] [ Static ] [ Dynamic ]                      │
│   [ Corporate] [ Portfolio] [ E-com  ] [ Web Apps]                     │
│   [ SaaS    ] [ CRM     ] [ ERP    ] [ Custom SW]                      │
│   [ UI/UX   ] [ API     ] [ Redesign] [ Maint.  ]                      │
│   [ Perf.   ] [ SEO     ]                                              │
└──────────────────────────────────────────────────────────────────────┘
 responsive 4-col GlassCard grid · staggered reveal · 18 cards
```

---

## 6. Software Products (`#products`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  ° OUR PRODUCTS                                                        │
│                                                                        │
│  ┌────────────────────┐   ┌────────────────────┐                      │
│  │ Auditorium Mgmt    │   │ Architectural Firm │                      │
│  │ • Booking          │   │ • Project Tracking │                      │
│  │ • Availability     │   │ • Client Mgmt      │                      │
│  │ • Payments …       │   │ • Site Progress …  │                      │
│  │ [ Request Demo ]   │   │ [ Request Demo ]   │                      │
│  └────────────────────┘   └────────────────────┘                      │
│  ┌────────────────────┐   ┌────────────────────┐                      │
│  │ Hifzul Quran Coll. │   │ Madrasa Mgmt       │                      │
│  │ • Students …       │   │ • Students, Parent │                      │
│  │ [ Request Demo ]   │   │   App, Homework …  │                      │
│  └────────────────────┘   └────────────────────┘                      │
└──────────────────────────────────────────────────────────────────────┘
 2×2 large ProductCards (radius 28px) · feature lists · per-card CTA
```

---

## 7. Development Process (`#process`) — pinned

```
┌──────────────────────────────────────────────────────────────────────┐
│  ° HOW WE WORK                          (section pins; steps slide →)  │
│                                                                        │
│   01 Discovery   02 Research   03 Planning   04 Design                 │
│   ───────────────●──────────────────────────────────────  progress    │
│   05 Development 06 Testing    07 Deployment 08 Support                │
│                                                                        │
│   [ active step detail panel — title + one-line description ]          │
└──────────────────────────────────────────────────────────────────────┘
 sticky pin · horizontal step track advances with scroll · progress line
```

---

## 8. Why Choose Us (`#why-us`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  ° WHY B AND BEYOND                                                    │
│                                                                        │
│   Pillars                         Timeline                             │
│   • Premium UI                    │ Discover ─ Build ─ Launch ─ Support│
│   • Performance                   │                                    │
│   • Scalability · Clean Code      │                                    │
│   • Security · SEO · Responsive   │                                    │
│   • Long-term Support             │                                    │
│                                                                        │
│   [ 150+ ]   [ 6 ]        [ 95+ ]        [ 24/7 ]                      │
│   projects   countries    Lighthouse     support                      │
└──────────────────────────────────────────────────────────────────────┘
 pillars left · timeline right · StatCounter row (count-up on reveal)
```

---

## 9. Case Studies (`#work`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  ° SELECTED WORK      ( All · Websites · Web Apps · SaaS · Products )  │
│                                                                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                             │
│  │   ▓      │  │   ▓      │  │   ▓      │                             │
│  │ Client   │  │ Client   │  │ Client   │                             │
│  │ tags · → │  │ tags · → │  │ tags · → │                             │
│  └──────────┘  └──────────┘  └──────────┘                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                             │
│  │   ▓ …    │  │   ▓ …    │  │   ▓ …    │                             │
│  └──────────┘  └──────────┘  └──────────┘                             │
└──────────────────────────────────────────────────────────────────────┘
 filter bar top · 3-col image-led cards · filtered animated reflow
```

---

## 10. Technologies (`#tech`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  ° OUR STACK                                                          │
│   React  Next.js  Node.js  Supabase  MongoDB                          │
│   PostgreSQL  Tailwind  Docker  AWS  Cloud                            │
└──────────────────────────────────────────────────────────────────────┘
 logo/label grid (5-col) or slow marquee · monochrome → color on hover
```

---

## 11. Testimonials (`#testimonials`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  ° CLIENT VOICES                                                       │
│                                                                        │
│     ‹    "Quote from a client that reads warm and specific."   ›       │
│          — Name, Role, Company · 🇦🇪 Dubai                             │
│                       ● ○ ○ ○                                          │
└──────────────────────────────────────────────────────────────────────┘
 centered carousel · prev/next arrows · dot pagination · drag/swipe
```

---

## 12. FAQ (`#faq`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  ° GOOD TO KNOW                                                        │
│   ▸ How do you price projects?                              +         │
│   ▾ What are typical timelines?                            (open)     │
│      answer copy…                                          −         │
│   ▸ Who owns the code and IP?                               +         │
│   ▸ Do you offer long-term maintenance?                     +         │
│   ▸ Can you work across timezones (Gulf/UK/US)?             +         │
└──────────────────────────────────────────────────────────────────────┘
 single-column accordion · one-open pattern · smooth height reveal
```

---

## 13. Contact (`#contact`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  ° LET'S BUILD                                                         │
│                                                                        │
│     Let's build *beyond* expectations.   (large gradient headline)     │
│                                                                        │
│   ┌── Form ───────────────┐     Reach us                              │
│   │ Name                  │     ☎ +91 9746117985                      │
│   │ Email                 │     ☎ +91 8086645733                      │
│   │ Company               │     ✉ bandbeyondofficial@gmail.com        │
│   │ Service ▾             │     ⚲ Kozhikode, Kerala, India            │
│   │ Message               │                                           │
│   │ [ Send → ]            │                                           │
│   └───────────────────────┘                                           │
└──────────────────────────────────────────────────────────────────────┘
 two-column: form left · contact details right
```

---

## Footer (`#footer`)

```
┌──────────────────────────────────────────────────────────────────────┐
│  B and Beyond                  Explore        Contact                 │
│  Building Beyond Expectations  About          +91 9746117985          │
│                                Services       +91 8086645733          │
│                                Products       bandbeyondofficial@…     │
│                                Work           Kozhikode, Kerala        │
│  ────────────────────────────────────────────────────────────────    │
│  © 2026 B and Beyond      Privacy · Terms          [social icons]     │
└──────────────────────────────────────────────────────────────────────┘
```
