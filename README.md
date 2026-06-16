# TEE's Deli & Catering

Marketing website for TEE's Deli & Catering (West Boylston, MA). Catering-first,
fresh-and-fast, mobile-first. Built per [`DESIGN.md`](./DESIGN.md).

## Stack

- **Next.js 16** (App Router, Server Components by default, Turbopack)
- **Tailwind CSS v4** (`@tailwindcss/postcss`)
- **TypeScript**
- **Motion** (`motion/react`) — all motion is `prefers-reduced-motion` aware
- **Phosphor Icons** (`@phosphor-icons/react`) — one family, server-imported via `/dist/ssr`
- **next/font** — Bricolage Grotesque (display) + Hanken Grotesk (body)

## Develop

```bash
npm run dev      # http://localhost:3000
npm run build    # production build (static export of all routes)
npm run start    # serve the build
npm run lint     # eslint
```

## Project shape

```
src/
  app/
    layout.tsx              # fonts, metadata, JSON-LD, header/footer/mobile bar
    page.tsx                # homepage (composes section components)
    catering/ menu/ breakfast-pizza/ contact/   # inner pages
    sitemap.ts  robots.ts  not-found.tsx
  components/
    ui.tsx                  # Container, Section, Button, Card, Badge, Eyebrow
    site-header / site-footer / mobile-action-bar
    reveal.tsx              # Reveal / Stagger (reduced-motion aware)
    food-image.tsx          # photo slot w/ designed placeholder (see below)
    quote-form.tsx          # validated lead form (NOT wired — see below)
    menu-explorer.tsx       # searchable real-text menu
    hours-chip.tsx          # live "open now" chip (client clock, no stale date)
    sections/               # homepage section blocks
  lib/
    business.ts             # SINGLE SOURCE OF TRUTH for all business facts
    content.ts              # menu, catering, pizza content (facts only)
```

## Things to do before launch

These are intentionally left for you to confirm — see `DESIGN.md` §10.

1. **Real photography.** The site ships with art-directed gradient placeholders
   instead of food photos (we don't invent imagery). To add real photos, drop
   files into `public/` and pass `src` to `<FoodImage>` — the structure, alt
   text and lazy-loading are already in place. Search for `<FoodImage` to find
   every slot. Appetizing photography is the single biggest visual upgrade.

2. **Wire the quote form.** `src/components/quote-form.tsx` validates and shows a
   confirmation but does **not** transmit anything yet (per project decision).
   The submit handler has a `TODO` — drop in a server action / form endpoint /
   email service once the destination is confirmed.

3. **Set the real domain.** `BIZ.url` in `src/lib/business.ts` is a placeholder
   (`https://teesdeli.com`). It drives `metadataBase`, canonical URLs, the
   sitemap, robots and JSON-LD. Update it to the production domain.

4. **Verify the map pin & geo.** `BIZ.geo` lat/lng is approximate for West
   Boylston; confirm exact coordinates for the JSON-LD and embedded map.

5. **Add an OG share image.** Metadata references OpenGraph/Twitter cards; add a
   strong food image at `public/` and reference it in `app/layout.tsx`.

## Facts policy

All business facts (address, phone, hours, prices, menu) live in `src/lib/` and
come straight from `DESIGN.md`. Unknown prices are shown as "priced on call" —
**do not** invent prices, hours, menu items or testimonials. The only address
used anywhere is the **West Boylston** one; the old Worcester address appears
nowhere except the "we moved" note.
