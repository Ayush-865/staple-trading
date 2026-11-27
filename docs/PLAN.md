# Staple Trading Academy — Build Plan

## Palette

| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| `--brand` | `#2BB5D3` | `#2BB5D3` | Primary accent, links, CTAs |
| `--brand-dark` | `#1E8FA8` | `#5DD4EC` | Hover states |
| `--emerald` | `#19D3A2` | `#19D3A2` | Secondary accent |
| `--gold` | `#E8B84A` | `#E8B84A` | Sparingly, opulence touches |
| `--bg` | `#F6F4EE` | `#050B0D` | Page background |
| `--surface` | `#FFFFFF` | `#0B1619` | Cards, elevated surfaces |
| `--surface-alt` | `#EDE9E0` | `#111F24` | Alternate surface |
| `--text` | `#1A1A1A` | `#E8E6E0` | Body text |
| `--text-muted` | `#6B6B6B` | `#8A9BA0` | Secondary text |
| `--chart-green` | `#22C55E` | `#22C55E` | Bullish candle |
| `--chart-red` | `#EF4444` | `#EF4444` | Bearish candle |

## Type Scale (clamp-based fluid)

- **Display**: Instrument Serif — hero headings
- **Heading**: Instrument Serif — section headings
- **Body**: Inter Tight — paragraphs, UI
- **Mono**: JetBrains Mono — data labels, stats, numbers

| Step | Min (360) | Max (1440) |
| --- | --- | --- |
| display | 2.5rem | 5.5rem |
| h1 | 2rem | 4rem |
| h2 | 1.75rem | 3rem |
| h3 | 1.25rem | 1.75rem |
| body | 1rem | 1.125rem |
| small | 0.75rem | 0.875rem |
| mono | 0.75rem | 0.875rem |

## Motion Principles

1. **Performance**: animate only `transform` and `opacity`
2. **Respect `prefers-reduced-motion`**: disable Lenis, parallax, cursor, marquees; use simple fades
3. **Tokens**: `--ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1)`, `--duration-fast: 200ms`, `--duration-normal: 500ms`, `--duration-slow: 800ms`
4. **Scroll-driven**: intersection-observer triggers, stagger children
5. **Meaningful**: every animation communicates state or draws attention to content

## Component List

### UI Primitives (`components/ui/`)
- Button (CVA variants: primary, secondary, outline, ghost, magnetic)
- LinkButton
- Badge / Chip
- Card (with spotlight hover)
- BentoGrid / BentoTile
- Marquee
- SplitText / TextReveal
- CountUp
- Accordion
- Tabs
- Dialog (Radix)
- Tooltip (Radix)
- Skeleton
- SectionHeading (numbered + eyebrow)
- StarRating
- Avatar (photo + initials fallback)
- MapEmbed (lazy iframe)
- ThemeToggle (sun/moon morph)
- Container
- Prose (legal page wrapper)
- Input / Textarea / Checkbox (floating label)
- ChipSelect

### Layout (`components/layout/`)
- Navbar (floating pill, glass blur, hide-on-scroll)
- MobileMenu (full-screen overlay)
- Footer (editorial wordmark, columns, map, regulatory)
- AnnouncementBar
- StickyContactBar (mobile only)
- PageTransition (curtain wipe)
- Preloader (session-gated)
- CustomCursor
- SmoothScroll (Lenis)
- ScrollProgress
- SkipToContent

### Sections (`components/sections/`)
- Hero
- MarqueeStrip
- GapStats
- WhyStaple (bento grid)
- RoadmapTeaser (pinned horizontal scroll)
- MentorsPreview
- FinalCTA
- FAQ

### Reviews (`components/reviews/`)
- ReviewSummary
- ReviewCard
- ReviewMarquee (desktop)
- ReviewCarousel (mobile)
- ReviewDialog

## Route Map

| Route | Page Component | Title |
| --- | --- | --- |
| `/` | HomePage | Staple Trading Academy · Learn the Market |
| `/course` | CoursePage | The Course · Staple Trading Academy |
| `/about` | AboutPage | About · Staple Trading Academy |
| `/contact` | ContactPage | Contact · Staple Trading Academy |
| `/terms-and-conditions` | TermsPage | Terms & Conditions · Staple Trading Academy |
| `/privacy-policy` | PrivacyPage | Privacy Policy · Staple Trading Academy |
| `*` | NotFoundPage | Page Not Found · Staple Trading Academy |

## Folder Structure

```
staple-trading/
├── api/
│   └── reviews.ts              # Vercel serverless function
├── docs/
│   └── PLAN.md
├── public/
│   ├── brand/                  # Logo files
│   ├── favicon.svg
│   ├── og-image.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/
│   │   ├── App.tsx             # Router + providers
│   │   ├── providers.tsx       # Theme, Lenis, analytics
│   │   └── routes.tsx          # Route definitions
│   ├── assets/
│   │   └── team/               # Team photos
│   ├── components/
│   │   ├── layout/
│   │   ├── reviews/
│   │   ├── sections/
│   │   └── ui/
│   ├── config/
│   │   └── site.ts             # Env parsing, single source
│   ├── content/
│   │   ├── course.ts
│   │   ├── team.ts
│   │   ├── faqs.ts
│   │   ├── principles.ts
│   │   ├── reviews.fallback.ts
│   │   └── legal/
│   │       ├── terms.ts
│   │       └── privacy.ts
│   ├── hooks/
│   │   ├── useGoogleReviews.ts
│   │   ├── useReducedMotion.ts
│   │   ├── useScrollDirection.ts
│   │   └── useInView.ts
│   ├── lib/
│   │   ├── utils.ts            # cn(), formatPhone(), etc.
│   │   ├── analytics.ts        # trackEvent wrapper
│   │   └── seo.ts              # JSON-LD builders
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── CoursePage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── TermsPage.tsx
│   │   ├── PrivacyPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── styles/
│   │   └── globals.css         # Tailwind, tokens, base styles
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── README.md
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vercel.json
└── vite.config.ts
```

## Build Phases

1. **Foundation**: deps, config, tokens, Tailwind, fonts, theme
2. **UI primitives**: Button, Card, Container, etc.
3. **Layout shell**: Navbar, Footer, transitions, Lenis
4. **Home page**: all 9 sections
5. **Course page**: modules, pricing, FAQ
6. **About page**: story, principles, team
7. **Contact page**: form + contact cards
8. **Legal pages**: Terms, Privacy
9. **Reviews**: API function, hook, UI
10. **Polish**: animations, cursor, preloader, SEO, 404
11. **QA**: build, lint, type-check, responsive check
