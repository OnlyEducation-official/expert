# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Business owners, startups, local businesses and growing brands (primarily in India / Navi Mumbai) looking for an agency to run their marketing: SEO, websites, paid campaigns, brand promotion and influencer marketing. They arrive on the marketing site to judge whether the agency is credible and then book a strategy call, request a quotation or contact the team.

## Product Purpose

Marketing website for **Ad Expert — Visual Ad Agency** (formerly Rankkit Media). It explains the agency's services, builds trust, and converts visitors into leads via contact forms, plans/quotation flows, phone and WhatsApp.

## Positioning

A visual ad agency: cinematic, production-led advertising combined with performance marketing. (Service copy currently retains the previous agency's digital-marketing offering; repositioning the copy is an open decision.)

## Operating Context

Next.js 15 App Router + MUI 7 site. Routes: home, service pages (digital marketing, SEO, campaign marketing, brand promotion, influencer marketing, web development), plans, quotation (/q), contact-us, articles. Lead forms send email via Resend API routes.

## Capabilities and Constraints

- Brand rename only: services, pages and copy are kept; "Rankkit Media" mentions become "Ad Expert".
- Contact details (phone, email, address, social links, map embed), sending email domains, analytics/pixel IDs and the S3 image bucket still belong to the previous brand and are intentionally unchanged until the owner supplies Ad Expert's details.
- Open decision: whether to reposition service copy around visual/video advertising.

## Brand Commitments

- Name: **Ad Expert**, tagline **Visual Ad Agency**.
- Logo: `public/ad EXPERT png-01.png` (film camera on tripod projecting an orange light beam, "Ad" in ink, "Expert" in orange). Derived lockups live in `src/assets/images/`.
- Brand colors are pinned by the logo: ink `#161616` and orange `#E59A27` on white.

## Evidence on Hand

Existing service copy, FAQs, tool logos (`public/logo/`), service imagery (`public/send/`, S3 bucket). Testimonials in `src/app/test/` are on a test route; do not present invented testimonials, client names or metrics as real.

## Product Principles

1. Every page should make the next step (call, quote, contact) obvious.
2. Brand presence comes from the logo's own language — the camera and its projected beam — not generic agency decoration.
3. Keep lead flows working; never break a form or contact path for visual reasons.

## Accessibility & Inclusion

Orange `#E59A27` fails contrast as small text on white (≈2.3:1); use it for fills, large display text and accents, with ink text on orange fills.
