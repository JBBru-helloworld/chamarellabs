# Chamarel Labs

The marketing site and brand for Chamarel Labs, a Mauritius-based studio that builds safe, audited AI automation for regulated professional firms.

## Read first

- `PRODUCT.md`: who the site is for, what we sell, what we may and may not claim.
- `DESIGN.md`: the visual world. It is binding; do not drift from it.
- `docs/strategy/2026-12-strategy.md`: business strategy and offers.

## Writing rules (all copy, code comments, docs and commit messages)

- **UK English:** organise, colour, licence (noun), programme, analyse, centre.
- **No em dashes.** Use a full stop, comma, colon or brackets. Write ranges with "to" ("two to four weeks").
- **No emojis**, anywhere.
- **No invented proof:** no fake testimonials, client logos, statistics or case studies. Label illustrative demo data as illustrative.
- **Voice:** calm, precise and confident; short sentences; no hype words ("revolutionary", "supercharge", "unleash", "cutting-edge").
- **No prices** on the site.
- **No founder name.** The only credibility line is "Backed by an AI engineering expert with a background in fintech."
- Write "AI" and "PII" in capitals. Write Data Protection Act 2017 out in full the first time it appears on a page.

## Design rules

- **Aesthetic:** elegant and quiet luxury, in Apple's white and sky blue. It should look expensive because of restraint, space and motion.
- **No unnecessary pills:** the only pill shape is the button. No badges, tags, chips or announcement pills.
- **Icons:** Phosphor Icons, Light weight only, or authored SVG in the same stroke. No emoji or Unicode glyphs as icons.
- **Fonts:** Gambetta (display), Geist (text), Geist Mono (data only). All self-hosted.
- **Motion:** every animation needs a reduced-motion fallback. Use the shared easing token, not ad-hoc curves.
- For design work, use the `impeccable` skill (guidance only; do not run its scripts) and the `frontend-design` skill.

## Stack

- **Framework:** Next.js (App Router) + React + TypeScript + Tailwind CSS v4.
- **Motion:** `motion` for animation and scroll-linked effects; `lenis` for smooth scrolling.
- **Icons:** `@phosphor-icons/react`.
- **Contact form:** Next.js server action, Cloudflare Turnstile and a honeypot field, Resend for email. Secrets live in `.env.local` only, never committed.
- **Blog:** MDX files in `content/blog/`.
- **Hosting:** Cloudflare (Workers, via the OpenNext adapter). The domain and Turnstile are on Cloudflare too.

Keep dependencies to this list. Ask before adding another.

## Structure

```
app/                  routes (/, /demos, /services, /blog/[slug], /privacy, /terms)
components/           shared UI
components/demo/      ScenarioPlayer and demo views
content/demos/*.json  deterministic demo timelines
content/blog/*.mdx    blog posts
brand/                logo SVGs, guidelines
public/images/        photography with CREDITS.md
scripts/prepare-covers.py  blog cover crop and upscale
docs/strategy/        business strategy
```

## Demos

- Demos never call an API. Each one is a JSON timeline of events (`type`, `at` in ms, `payload`) played by `components/demo/ScenarioPlayer.tsx`.
- Visitors pick from preset inputs only, so every run is identical.
- Demo data is fictional and Mauritian in flavour (realistic names, NIC formats, addresses). It is labelled as illustrative and is never a real person's data.

## Commands

- `npm run dev`: local development
- `npm run build && npm run lint`: must pass before any commit
- `npm run preview`: build for Cloudflare and run the Worker locally
- Deploys run from `.github/workflows/deploy.yml` on every push to main (lint, Cloudflare build, deploy). Cache Components stay off: the OpenNext adapter does not support them yet.

## Verify UI changes

Check the running site in Chrome DevTools via MCP:
- screenshots at 390, 768 and 1440px
- Lighthouse performance and accessibility at 90 or above
- no layout shift during scroll animations
- reduced motion respected
