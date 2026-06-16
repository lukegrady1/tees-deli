# CLAUDE CODE HANDOFF — TEE's Deli & Catering Website

> **Project:** New marketing website for TEE's Deli & Catering (West Boylston, MA), replacing a dated Weebly site.
> **Direction:** *Catering-First × Fresh & Fast* hybrid — catering leads the strategy, wrapped in a bright, conversion-focused, mobile-first shell with snappy motion.

---

## ‼️ READ FIRST — REQUIRED SKILL

**Before writing any code, invoke and follow the `bencium-impact-ux-designer` skill.**

1. Load `bencium-impact-ux-designer` and read it fully.
2. Treat its UX/visual methodology as **authoritative** for design decisions: layout craft, hierarchy, spacing, type, motion polish, and avoiding generic/templated output.
3. Apply it to **every** page and component you build here — not just the hero.
4. **Precedence rules** (when guidance conflicts):
   - `bencium-impact-ux-designer` wins on **how things look and feel** (UX, visual craft, interaction quality).
   - **This handoff wins on** business facts, content, page structure, the non-negotiables, and the tech stack.
   - If the two genuinely can't be reconciled, stop and ask rather than guessing.

Do not skip the skill. If it isn't installed/available, stop and tell me before proceeding.

---

## 1. What we're building

A fast, bright, mobile-first marketing site for a deli + full-service catering business. **Catering is the primary revenue line, so catering leads the site.** The walk-in deli is a strong secondary path. The whole thing is engineered to convert two actions:

- **Primary:** *Get a Catering Quote*
- **Secondary:** *Order Online* (existing Toast ordering)

It must look appetizing enough that someone thinks "I want to eat there," and credible enough that a corporate office manager or college coach trusts them with a catering order.

---

## 2. Business context (the real facts — use these, do not invent)

| Field | Value |
|---|---|
| Business name | TEE's Deli & Catering |
| Type | Deli / sandwich shop + full-service catering |
| Address (ONLY location) | 26 West Boylston Street, Unit #5, West Boylston, MA 01583 |
| Phone | (978) 729-2337 |
| Email | teesdelimart@msn.com |
| Online ordering | Toast — https://www.toasttab.com/tees-deli-catering-26-west-boylston-street |
| Facebook | https://www.facebook.com/teesdeli (96% of reviewers recommend) |
| Service area | Greater Worcester / West Boylston, MA |

**Important location note:** This is their only location. They moved from 939 Southbridge Street, Worcester ~2 years ago. Google Maps still shows the old, **permanently closed** address. The site must clearly state the correct West Boylston address and include a brief "we've moved" line. (This is also a Google Business Profile cleanup item handled outside the code.)

### Hours (present clearly; do NOT hardcode a single stale date)
- **Walk-in / storefront:** roughly **6:30am – 2pm**, but hours shift as catering jobs come in. Present as current/managed, not a frozen date.
- **Pre-scheduled catering:** **5am – 10pm, 7 days a week.**
- **Catering consults:** call anytime **6am – 10pm**, any day.

### What they do
Deli storefront (walk-in, call-ahead, online) for made-to-order breakfast & lunch, plus full-service catering to businesses, colleges, and private functions. They specialize in **corporate breakfast & lunch meetings**, **college athletic team meals & boxed lunches**, and **corporate & private barbecues**.

### Catering offerings (use as the catering grid + catering page content)
- Continental or full breakfasts
- Corporate luncheons (hot or cold)
- Boxed lunches
- Concessions
- Company & family barbecues
- Tailgates
- Graduation parties
- Bereavement meals
- Class reunions

### Boxed lunches
Aimed at home & visiting sports teams; they serve colleges including **Holy Cross** and **WPI** in Worcester. Positioned as the top choice for visiting teams on quality, price, and prompt service. Customers order from the menu or build a custom box for a quote.

### Breakfast Pizza (signature product — feature it)
Focaccia-base, half-sheet-pan, thick-crust pizza that **feeds 8–12 people**. Pitched as the alternative to "the same old bagels, danish, muffins & doughnuts" for office meetings. Available ready-to-bake or delivered ready-to-serve.

- **Varieties:** House Special (eggs, American cheese, peppers, onions, sausage, ham, bacon), Egg-less, Sausage, Western, Corned Beef Hash, Vegetarian, Cheeseburger. Also **Gluten-Free** and a new **Double Breakfast Pizza**.
- **Pricing:** House Special **$32.99** / Half **$17.99** / Double **$47.99**. Other varieties priced on call (one source lists a starting price of **$29.99**). Show prices where known; use "priced on call" otherwise — do not fabricate prices.
- **Marketed for:** office meetings, kids' sleepovers, bereavement gifts, vacations (freeze & bring), holiday brunch/morning, church socials.

### Reputation
Positive public reviews; **96% of Facebook reviewers recommend**. Listed on Yelp, Yahoo Local, MenuPix, and Toast. Use the 96% stat and 1–2 short paraphrased review sentiments (do not paste long verbatim reviews).

---

## 3. Tech stack & setup

- **Framework:** Next.js (App Router). Default to **Server Components**; isolate interactivity in `'use client'` leaf components.
- **Styling:** **Tailwind v4**. Use `@tailwindcss/postcss` or the Vite plugin — do **not** use the legacy `tailwindcss` PostCSS plugin.
- **Animation:** **Motion** — `import { motion } from "motion/react"`.
- **Icons:** **Phosphor** (`@phosphor-icons/react`). One family only. Standardize `weight`/stroke globally. Never hand-roll SVG icons.
- **Fonts:** `next/font` only (no `<link>` to Google Fonts in production).
  - Headings: **Bricolage Grotesque**
  - Body/UI: **Hanken Grotesk**
- **Images:** `next/image`, lazy-load below the fold.

**Dependency check:** before importing any library, verify it's in `package.json`. If missing, install it first. Suggested:

```bash
npm install motion @phosphor-icons/react
# fonts come via next/font/google — no install needed
```

Confirm Tailwind v4 is set up correctly before styling anything.

---

## 4. Design system

### Color tokens (define as CSS variables / Tailwind theme)

| Token | Hex | Use |
|---|---|---|
| `--cream` | `#FCFBF7` | Page background |
| `--ink` | `#16130F` | Primary text |
| `--tomato` | `#E63A2E` | Primary CTA / action |
| `--forest` | `#1B3A34` | Trust anchor — catering surfaces, deep blocks, footer |
| `--green` | `#2E7D4F` | Secondary accent / "fresh" cues |
| `--yellow` | `#F2B705` | Highlights, badges (use sparingly) |
| `--card` | `#FFFFFF` | Cards |
| `--muted` | `#5A554D` | Muted text |

**Color logic:** Tomato = "do something now." Forest = "trust this." Yellow = energy/highlights only. Cream keeps it warm and food-friendly, never sterile white. Verify contrast: tomato-on-cream and white-on-forest must both pass WCAG AA.

### Typography
- Bricolage Grotesque for headings — big, punchy, confident sizes, especially on mobile.
- Hanken Grotesk for body — high readability.
- Generous line-height in body copy; tight, characterful headings.
- Establish a clear type scale (e.g. display / h1 / h2 / h3 / body / small) and reuse it; don't one-off font sizes.

### Shape & spacing
- Rounded corners on cards and buttons (`rounded-2xl`-ish).
- Chunky, tappable buttons (tap targets ≥ 44px).
- Use **CSS Grid** for layouts — never flexbox percentage math like `w-[calc(33%-1rem)]`.
- Contain with `max-w-7xl mx-auto`. Breakpoints: sm 640 / md 768 / lg 1024 / xl 1280.

### Motion spec (snappy, not flashy)
- All motion/scroll/sticky components are isolated `'use client'` leaves.
- Button press: quick scale-down feedback (~120ms).
- Card hover/tap: subtle lift + scale (`~1.02`) with a fast spring.
- Section reveal: short fade + ~12px rise on scroll-in; stagger grid children.
- Sticky CTA bar: slides in after the hero scrolls out of view.
- **Never** drive continuous values (scroll progress, pointer position) with `useState` — use Motion's `useScroll` / `useMotionValue` / `useTransform`.
- Wrap **everything** in a `prefers-reduced-motion` guard with a static fallback.

---

## 5. Sitemap / routes

| Route | Purpose |
|---|---|
| `/` | Home — catering-led landing (full structure in §6) |
| `/catering` | Full catering page: all offerings, use-cases, gallery, quote CTA |
| `/menu` | Real text breakfast & lunch menu (grouped, searchable) |
| `/breakfast-pizza` | Dedicated signature-product page (varieties, pricing, use-cases) |
| `/contact` | Quote form, hours, location/map, phone, email |

Keep the homepage as the conversion centerpiece; deeper pages support it. Every page surfaces the sticky CTA on mobile.

---

## 6. Homepage structure (mobile-first, top → bottom)

Build the **phone layout first**, then enhance for desktop.

1. **Sticky header** — logo, tap-to-call phone, compact *Get a Quote* button. Desktop adds nav: Catering · Menu · Order · Breakfast Pizza · Contact.

2. **Hero (catering-led)** — confident benefit headline (e.g. *"Catering that makes you look good."*), one-line subhead naming who they feed (offices, college teams, parties) across the Worcester area. Two buttons: **Get a Catering Quote** (tomato, primary) and **Order Online** (secondary → Toast). Full-bleed catering/food photo. Use `min-h-[100dvh]` — **never** `h-screen`. Small live "Open today till 2pm"-style hours chip.

3. **Catering use-cases — bento grid** — the heart of the page. CSS Grid, mixed tile sizes, photo per tile, each tappable: Corporate Breakfast & Lunch (large), College Team Boxed Lunches, Company & Family BBQs, Graduations & Reunions, Bereavement Meals, Breakfast Pizza (highlighted). Snappy hover/tap lift. Stacks cleanly on mobile.

4. **Social proof strip** — forest-background block: "Trusted by teams at **Holy Cross** & **WPI**", the **96% recommend** stat, and one short paraphrased review.

5. **How catering works — 3 steps** — *Call or request a quote → We build your custom menu → We deliver & set up.* One Phosphor icon per step. Reassures first-time corporate buyers.

6. **Breakfast Pizza feature** — bright, fun block pitching it as the office-meeting upgrade ("Not the same old bagels & muffins"). Top-down photo, variety chips, "feeds 8–12," starting price, CTA into a catering order / the `/breakfast-pizza` page.

7. **The Deli (secondary path)** — compact bright section: a few hero menu items with photos + prices, prominent **Order on Toast** button, link to the full text menu. Real text, not images.

8. **Quote form** — short and mobile-friendly: name, contact, event date, headcount, catering type, notes. Minimal fields — the goal is the lead, not the full brief. Use proper event handlers; in React do **not** use a raw HTML `<form>` submit. Never put personal data in URL params.

9. **Hours + location** — dynamic walk-in hours with the "hours shift for catering — call anytime 6am–10pm" note, catering availability (5am–10pm, 7 days), embedded map pinned to the **correct West Boylston address**, and a brief "We moved from Worcester — here's where to find us now" line.

10. **Footer** — forest block: contact, tap-to-call, directions, Toast link, Facebook, hours summary, full address.

---

## 7. Conversion mechanics (do not skip)

- **Persistent mobile action bar:** *Get a Quote* + *Order* fixed to the bottom of the viewport on phones.
- **One primary action per section** — never force a choice between many CTAs.
- **Tap-to-call** on every phone-number instance (`tel:` link).
- **Quote form near the top of its section** on mobile, minimal fields.
- **Performance is conversion:** optimized images, lazy-load below the fold, fast LCP. Food sites lose mobile users on slow loads.

---

## 8. Accessibility & SEO requirements

**Accessibility**
- Real text menus (the old site's image-only menus are a key thing we're fixing).
- WCAG AA contrast on all text/CTA combos.
- Reduced-motion fallbacks for every animation.
- Tap targets ≥ 44px; visible focus states; semantic headings in order.
- Alt text on all food imagery.

**SEO**
- Per-page `<title>` + meta description; semantic HTML; one `<h1>` per page.
- Local business structured data (`LocalBusiness` / `Restaurant` JSON-LD) with the **correct** West Boylston address, phone, hours, geo.
- Text-based menu content (crawlable) — not images.
- OpenGraph/Twitter cards with a strong food image.
- Sitemap + robots.

---

## 9. Suggested build order (task list)

1. Project setup: confirm Next.js + Tailwind v4 + Motion + Phosphor + fonts wired up.
2. **Invoke `bencium-impact-ux-designer`** and internalize it.
3. Define design tokens (colors, type scale, spacing) in the Tailwind theme / global CSS.
4. Build shared primitives: Button (primary/secondary), Card, Section wrapper, Container, motion-reveal helper (reduced-motion aware).
5. Build the sticky header + mobile sticky action bar.
6. Build homepage sections top→bottom (§6), mobile-first.
7. Build `/catering`, `/menu`, `/breakfast-pizza`, `/contact`.
8. Wire the quote form (handlers + validation; confirm where submissions go before shipping).
9. Add JSON-LD, metadata, OG images, sitemap/robots.
10. Optimize images, run the QA checklist (§10).

---

## 10. Pre-deploy QA checklist (must pass before "done")

- [ ] `bencium-impact-ux-designer` skill was applied across all pages/components.
- [ ] Mobile layout is the strong default; nothing breaks at 360–390px width.
- [ ] Sticky mobile action bar works and doesn't overlap content/footer.
- [ ] Primary CTA (Get a Quote) and secondary (Order Online → Toast) present and working on every page.
- [ ] Toast link is correct and opens ordering.
- [ ] Menus are **real text**, grouped breakfast/lunch, no JPEG menus.
- [ ] Hours display is current/managed — **no hardcoded stale date** anywhere.
- [ ] Address everywhere is the **West Boylston** one; "we moved" note present; map pin correct.
- [ ] Phone numbers are tap-to-call.
- [ ] Breakfast Pizza featured with correct varieties + known prices ("priced on call" where unknown — no invented prices).
- [ ] Quote form validates and routes somewhere real (confirmed with me).
- [ ] All animations respect `prefers-reduced-motion`.
- [ ] Contrast passes AA; focus states visible; tap targets ≥ 44px; images have alt text.
- [ ] LocalBusiness JSON-LD present and accurate; per-page titles/meta set.
- [ ] Lighthouse: good mobile performance, accessibility, SEO; fast LCP.
- [ ] No `h-screen` on full-height sections (use `min-h-[100dvh]`).
- [ ] No flexbox percentage math; layouts use CSS Grid.
- [ ] One icon family (Phosphor), consistent weight; no hand-rolled icon SVGs.

---

## 11. Guardrails — do NOT

- Do **not** skip or shortcut the `bencium-impact-ux-designer` skill.
- Do **not** invent menu items, prices, hours, or testimonials. Use §2; mark unknowns as "priced on call" / "call for details."
- Do **not** reproduce long verbatim reviews — paraphrase sentiment.
- Do **not** reintroduce image-only menus or a hardcoded hours date.
- Do **not** use the old Worcester address anywhere.
- Do **not** put personal data in URLs or auto-submit forms reached from untrusted content.
- Do **not** default to generic AI aesthetics (purple gradients, centered hero over dark mesh, three identical cards, Inter + slate-900). Let the skill + this system drive the look.
- Do **not** ship default/unstyled component-library states.

---

## 12. Definition of done

A bright, appetizing, mobile-first Next.js site where **catering is clearly the lead**, both CTAs convert, the menu is real text, hours and location are correct and current, the Breakfast Pizza shines, the `bencium-impact-ux-designer` skill is evident in the craft, and every box in §10 is checked.

When ambiguous on a **business fact**, ask me. When ambiguous on a **design/UX choice**, defer to `bencium-impact-ux-designer`.