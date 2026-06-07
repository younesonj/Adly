@AGENTS.md

# Adly — Football Ad Marketplace

## Project Overview
A dark-themed football ad marketplace landing page built with Next.js (App Router) and Tailwind CSS. The brand name is **Adly**. The app connects advertisers with football stadium screen owners for digital in-stadium advertising.

## Tech Stack
- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 (no external UI libraries)
- **Images:** `next/image` with Unsplash remote patterns configured in `next.config.ts`

## Design Tokens
- Background primary: `#0A0A0A`
- Background alt: `#0D0D0D`
- Card/section dark: `#111111`
- Footer: `#050505`
- Accent green: `#00FF87`
- Text: white (`#FFFFFF`) for headings, gray (`text-gray-400`) for body
- All sections use `py-24` vertical padding

## Project Structure
- `app/page.tsx` — Full landing page (all sections in one file, no separate components)
- `app/layout.tsx` — Root layout with Geist fonts
- `app/globals.css` — Tailwind imports + CSS custom properties + smooth scroll
- `next.config.ts` — Unsplash remote image patterns

## Landing Page Sections (in order)
1. **Navbar** — Fixed top, logo + nav links + CTA
2. **Hero** — Full viewport, stadium background image with dark overlay
3. **Trust Bar** — "Trusted by" logos strip
4. **For Advertisers** — Two-column: copy + stadium image
5. **For Screen Owners** — Two-column reversed: dashboard mockup (bar chart + SVG progress ring) + copy
6. **How It Works** — 2x2 grid of numbered step cards
7. **Footer** — Logo, social icons, 4-column links, copyright

## Conventions
- Pure Tailwind — no component libraries (shadcn, MUI, etc.)
- Mobile responsive using `md:` breakpoints on all two-column layouts
- Hover effects use `hover:scale-105 transition-transform` on buttons
- Charts/graphs are built with plain HTML divs and SVG — no chart libraries
- Section backgrounds alternate between `#0A0A0A` and `#0D0D0D` for depth
