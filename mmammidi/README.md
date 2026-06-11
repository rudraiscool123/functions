# Mmammidi — Restaurant Demo Website

A premium one-page demo for **Mmammidi**, a traditional Setswana kitchen in
Gaborone, Botswana. Built as a sales demo by **Million-Dollar-Websites**:
cinematic intro, animated hero with abstract plate art, WhatsApp-first
ordering, catering enquiries, gallery placeholders ready for real photos,
and a sticky mobile order bar.

No backend, no checkout — every order action is a pre-filled WhatsApp link.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build & browser smoke test (Playwright):

```bash
npm run build && npm run start
node scripts/verify.mjs   # checks + screenshots into ./screenshots
```

## Edit the content (one file)

Everything a client would change lives in **`src/config/site.ts`**:

| What | Where |
|---|---|
| WhatsApp number & phone | `contact` (⚠️ currently the demo line) |
| Menu dishes, prices, tags | `menu` (prices are sample placeholders) |
| Address, map link | `location` |
| Opening hours | `hours`, `hoursNote` |
| Reviews (samples, labelled as demo) | `testimonials` |
| Gallery photo slots | `gallery` |
| Catering event types & steps | `eventTypes`, `cateringSteps` |
| Footer agency credit | `agency` |

Pre-filled WhatsApp messages: `src/lib/wa.ts`.
Brand colours: `@theme` block in `src/app/globals.css`.
Swap gallery placeholders for real photos in
`src/components/gallery-section.tsx` (use `next/image`, keep the captions).

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion ·
GSAP (marquee) · generated OG image / favicons via `next/og` ·
Playwright for verification.

Deploys cleanly to Vercel — set the real domain in `src/config/site.ts`
(`site.url`) so the Open Graph share card resolves.

---

Demo concept by Million-Dollar-Websites · WhatsApp +267 75 799 225
