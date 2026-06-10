# Floww — Internship Assignment

A pixel-perfect, responsive React landing page built for the front-end internship assignment.

## Tech Stack

- **React 18** (Create React App)
- **Vanilla CSS** (no UI libraries — demonstrating raw CSS skills)
- **Google Fonts** — Syne (display) + Inter (body)

## Running Locally

```bash
npm install
npm start
```

Opens at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## Deploy to Vercel

### Option A — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option B — Vercel Dashboard
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo
4. Framework preset: **Create React App**
5. Click Deploy

## Sections

| Section | Description |
|---|---|
| Navbar | Sticky, scroll-aware, fully responsive with mobile hamburger menu |
| Hero | Parallax orbs, animated dashboard preview, social proof |
| Logos | Animated marquee of company logos |
| Features | 6-card grid with scroll-reveal animations |
| Testimonials | 6-card masonry-style grid |
| Pricing | Monthly/yearly toggle with three tiers |
| Stats + CTA | Key metrics bar + conversion section |
| Footer | Multi-column with social links |

## Design Decisions

- **Dark theme** — High contrast, appropriate for a fintech product
- **Syne × Inter** — Display/body pairing that's distinct but not try-hard
- **Accent color #6C63FF** — Trustworthy purple, associates with quality software
- **Zero dependencies** beyond React — shows CSS fundamentals clearly
- **`prefers-reduced-motion`** respected in animations
- **Semantic HTML** — `<nav>`, `<main>`, `<section>`, `<footer>`, `aria-label` throughout

## Responsiveness

Tested at: 375px (mobile), 768px (tablet), 1024px (desktop), 1440px (wide)

All breakpoints handled via CSS media queries — no JS layout switching.
