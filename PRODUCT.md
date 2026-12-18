# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js (App Router, React, TypeScript) with Tailwind CSS v4 and Motion. The founder asked for React or similar, and wants Apple-grade animation. Next.js gives static pages plus one server action for the contact form. Hosted on Cloudflare at chamarellabs.com.

## Users

- **Primary:** heads of compliance, COOs and managing directors at Mauritian Global Business management companies, fiduciaries, and accounting and law firms.
  - They come to the site after a personal email or an introduction.
  - They are deciding whether a one-person firm can be trusted with client data.
- **Secondary (later):** overseas professional-services firms, reached through case studies.

## Product Purpose

Chamarel Labs builds AI automations for regulated professional firms, with guardrails built in: PII masking, evaluations, human approval and audit logs. The website exists to earn a 20-minute "AI risk review" call. Success means booked calls from qualified firms.

## Positioning

"AI automation your compliance team can sign off on." Generic agencies ship bots; Chamarel Labs ships evidence.

On the site, credibility is stated only as: "Backed by an AI engineering expert with a background in fintech." Do not name the founder or former employers on the site yet.

## Operating Context

- **Regulation:** Data Protection Act 2017; DPO Regulations 2026 (in force 1 January 2027); FSC guidance notes on responsible AI; National AI Strategy and FAIR Guidelines (2026).
- **Visitors' working day:** KYC packs, passport and utility-bill scans, client onboarding, expiry tracking, FSC inspections and AML audits.

## Capabilities and Constraints

**Offers:**
- AI Readiness Audit
- Workflow Pilot
- Care Plan (monthly)

**Prices are internal only** (see `docs/strategy/`, kept out of git). Never show prices on the website. Pricing is discussed on calls.

**Demos are deterministic, scripted playback.** No live API calls. They cover:
- KYC intake
- a guardrail catching leaked data and prompt injection
- bilingual inbox triage

**Out of scope:** penetration testing, SOC monitoring, acting as a client's DPO.

**Site language:** English (UK) at launch, built so French can be added (i18n-ready). French comes later.

## Brand Commitments

- **Name:** Chamarel Labs, named after Chamarel in south-west Mauritius and its Seven Coloured Earths.
- **Domain:** chamarellabs.com
- **Binding references from the founder:**
  - Apple's white and sky blue
  - wayfern (footer, hero, expanding image on scroll)
  - kedhar cairn-agents landing
  - Cluely and Reducto (clean, deterministic demos)
  - saaspo cofounder landing (agent demo section)
  - pixel-art book covers for the blog
- **The feel must be:** elegant, quiet luxury, an AI company that looks expensive.

## Evidence on Hand

- No client case studies, testimonials or logos yet. Do not invent any.
- **Founder:** anonymous on the site for now. Use the approved credibility line only.
- Strategy: `docs/strategy/2026-12-strategy.md`

## Product Principles

1. **Trust before cleverness.** Every claim is something a compliance head could verify.
2. **Show, do not tell.** The demos carry the argument.
3. **One clear next step:** book the review.
4. **Narrow and deep beats broad.** Lead with management companies; other sectors are secondary.

## Accessibility & Inclusion

- WCAG 2.2 AA.
- All motion respects `prefers-reduced-motion`.
- Demos are fully keyboard-operable and readable by screen readers.
