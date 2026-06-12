# Million-Dollar Websites by Micro IT

Premium, conversion-focused agency website for **Million-Dollar Websites by Micro IT** — Gaborone, Botswana.
Dark-luxury design system (obsidian + champagne gold + Botswana sky-blue), WhatsApp-first conversion flow,
and a portfolio-launch offer positioned front and centre.

**Live goal:** turn Botswana business owners into WhatsApp leads.

## Stack

| Layer      | Choice                                            |
| ---------- | ------------------------------------------------- |
| Framework  | Next.js 15 (App Router, fully static prerender)   |
| UI         | React 19 + Tailwind CSS 3.4                       |
| Motion     | Framer Motion 12 (LazyMotion — slim bundle)       |
| Hero 3D    | Custom `<canvas>` particle globe (no Three.js — ~300× lighter, built for mobile data) |
| Fonts      | Space Grotesk, Inter, Instrument Serif — self-hosted woff2 (no Google requests) |
| SEO        | Full metadata, OpenGraph image, JSON-LD `ProfessionalService`, sitemap, robots |

First Load JS: **~142 kB** — the whole page is static HTML with zero images (every mockup is CSS/SVG),
so it stays fast on Botswana mobile data.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production check:

```bash
npm run build
npm start
```

## Environment

| Variable               | Purpose                                              |
| ---------------------- | ---------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used in metadata/sitemap. Set this to your real domain (e.g. `https://yourdomain.co.bw`) before deploying. Falls back to a placeholder. |

No other environment setup is needed — there is no backend; all CTAs deep-link into WhatsApp.

## Deploy to Vercel (recommended)

1. Push this repo to GitHub.
2. [vercel.com/new](https://vercel.com/new) → import the repo.
3. **Root Directory:** `million-dollar-websites` (this folder lives inside a larger repo).
4. Framework preset: Next.js — everything else is auto-detected.
5. Add `NEXT_PUBLIC_SITE_URL` env var once you have the final domain, then redeploy.

CLI alternative:

```bash
npm i -g vercel
cd million-dollar-websites
vercel --prod
```

## Deploy to Cloudflare Pages

The site is fully static-prerendered, so it runs cleanly on Pages via `@cloudflare/next-on-pages`:

1. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repo.
2. **Root directory:** `million-dollar-websites`
3. Build command: `npx @cloudflare/next-on-pages@1`
4. Build output directory: `.vercel/output/static`
5. Add env var `NODE_VERSION = 22` (and `NEXT_PUBLIC_SITE_URL` when you have the domain).

## Editing content

Everything a future edit needs lives in two places:

- **`src/lib/site.ts`** — business name, phone, email, WhatsApp links & pre-filled messages, nav items.
- **`src/components/*.tsx`** — one file per section, in page order: `Hero`, `TrustBar`, `Problem`,
  `Offer`, `Services`, `DemoProjects`, `BeforeAfter`, `Pricing`, `Process`, `WhyMe`, `FAQ`,
  `FinalCTA`, `Footer`, `StickyWhatsApp`.

Design tokens (colours, shadows, animations) are in `tailwind.config.ts`.

## Positioning rules baked into the copy

- The P4,000 price is always framed as a **portfolio launch offer**, never a discount or "cheap" website.
- A **free homepage preview before any payment** is the risk-reversal repeated across Hero, Offer, Pricing, Process, FAQ and Final CTA.
- No fake testimonials or fake clients — demo cards are clearly labelled **“Demo concept.”**
- Every section funnels to one action: **message Rudra on WhatsApp.**
