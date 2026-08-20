# CLAUDE.md — Project Memory for "Headshot" Landing Page

This file is the source of truth for this project. Read it before making any
change. Do not invent facts about the business beyond what's listed here —
if something is unknown, it's explicitly marked as DUMMY/PLACEHOLDER.

## Project Identity
- **Business name:** Headshot
- **Business type:** PC gaming lounge / internet cafe ("PC playing place")
- **Hours:** Open 24 hours, every day
- **Location (CONFIRMED by client):** Qudsaya suburb, Damascus, Syria —
  near Al-Ahmad Pharmacy. This is a real, client-provided location and
  should be used in the map embed and contact section. No street number
  or postal code was given — do not invent one; the area description
  above is what's confirmed.

## Confirmed Facts (from client brief — do not contradict these)
- GPU: RTX 5060 in every gaming station, marketed as "no lag"
- Internet: Fast, low-latency wired connection
- Monitors: 240Hz refresh rate
- Open 24/7 (24 hours)
- Location: Qudsaya, Damascus, Syria — near Al-Ahmad Pharmacy

## Explicitly NOT Confirmed (must stay dummy/placeholder, label if needed)
- Exact street address / building number (area is confirmed, precise
  address is not)
- Real pricing figures (client did not give numbers — dummy tiers only,
  clearly reasonable/plausible but not claimed as real)
- Phone number, email — use placeholder format (e.g. hello@headshot.gg,
  +1 (000) 000-0000) not a real working contact
- Number of PC stations
- Owner names / team bios — About Us is explicitly a DUMMY description
- Social proof (reviews, testimonials) — none provided, do not fabricate
  and present as real; omit unless clearly styled as placeholder

## Tech Stack (confirmed)
- React + TypeScript
- react-helmet-async (for SEO/meta tags — "ceo" in brief = SEO)
- Icon library: lucide-react (NOT emojis, anywhere, ever)
- Single-page layout, componentized by section

## Required Sections (scope — do not add/remove without re-approval)
1. Navbar
2. Hero — image + title + CTA button
3. Pricing — plans/tiers (dummy but plausible pricing)
4. About Us — dummy description
5. Contact Us
6. Footer

## Design Direction
- Gaming lounge aesthetic: dark theme, high-contrast accent (glow/neon
  cue befitting "RTX / 240Hz / esports" world), NOT a generic SaaS
  cream-and-terracotta template
- Icons only — lucide-react components, sized/stroked consistently
- Mobile-first responsive: must work from small phones (~360px) up
  through laptop/desktop breakpoints

## Out of Scope (per Judge ruling — do not build without new approval)
- Backend booking/reservation system
- Real payment processing
- Multi-page routing
- User authentication
- CMS / dynamic content

## Map Integration (approved — client provided real location)
- Embed type: Google Maps iframe (free, no API key required)
- Query target: Qudsaya suburb, Damascus, Syria, near Al-Ahmad Pharmacy
- Lives in Contact section, replacing the old text-only placeholder pin

## Journal Discipline
- Every completed unit of work gets logged in JOURNAL.md immediately
- Journal entries: what was built, files touched, decisions made
- This file (CLAUDE.md) is updated only when scope or confirmed facts change
