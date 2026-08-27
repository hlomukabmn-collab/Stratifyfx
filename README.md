# StratifyFX — website v2

Next.js 14 (App Router) + Tailwind + Framer Motion. No backend, no auth —
this is the public marketing/membership-explainer site only, per the current
build phase.

## Run locally

```
npm install
npm run dev
```

## Deploy

Push to a GitHub repo and import it into Vercel — zero config needed, it's a
standard Next.js app.

## What's real vs placeholder

Pricing, tier contents, tool names, live-session times and the affiliation
rules are all the real numbers you gave. Marked with a dashed gold box and
"pending" label:

- Tool screenshots/demos (Tools section)
- Verified track record, testimonials, founder photo (Proof section)
- Payment method / checkout (Tiers section)
- The footer risk disclosure is placeholder legal copy — swap once you have
  real FAIS/XM-IB-reviewed wording

## Structure

- `app/page.tsx` — assembles the page from `components/`
- `components/Tiers.tsx` — pricing cards + the $10/$30 toggle
- `components/Tools.tsx` — the 5-tool inventory
- `components/HowItWorks.tsx` — the 3-step XM affiliation explainer
- `components/LiveSessions.tsx` — free (YouTube) vs member (Google Meet) schedule

## Known open items (from the client brief)

Payment gateway, support SLA, regulatory/FAIS position, brand kit assets,
and launch date are still unanswered — none of them block this build, but
the checkout, disclaimer, and brand assets will need real content before
launch.
