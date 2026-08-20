# JOURNAL — Headshot Landing Page

Log of completed work, in order. Newest entries at the bottom.

---

### Entry 1 — Project Init
- Created project folder `headshot-landing`
- Created `CLAUDE.md` with confirmed facts, scope, and tech stack
- Created this `JOURNAL.md`
- Judge approved scope: Navbar, Hero, Pricing, About Us, Contact Us, Footer
- Next: scaffold React + TS app, install react-helmet-async + lucide-react

---

### Entry 2 — Environment Constraint & Decision
- Sandbox has no network egress: cannot run `npm install`, cannot verify
  build or render before handoff
- Presented user with tradeoff: CDN single-file demo (testable by me, but
  not real TS / not real react-helmet) vs. full Vite+TS project (matches
  spec exactly, but untested by me — user runs `npm install` locally)
- **Decision: full Vite + TypeScript project**, matching the original spec
  exactly (React, TS, react-helmet-async, lucide-react)
- Tester role will do code-level responsive review (breakpoints, tap
  target sizes, overflow risk) by reading CSS/markup, since no live
  browser render is possible here
- Next: write full project files — config, components, styles

---

### Entry 3 — Full Build Complete
- Config: package.json, vite.config.ts, tsconfig.json, index.html
- src/main.tsx — HelmetProvider root
- src/index.css — design tokens (cyan/magenta on near-black), global styles
- src/types.ts — NavLink, PricingPlan, SpecStat interfaces
- Components built (each with matching .css):
  - Seo.tsx — react-helmet-async title/meta/OG tags
  - Navbar.tsx — sticky, hamburger menu <768px, 44px+ tap targets
  - Hero.tsx — title + HUD-style spec strip (GPU/240Hz/lag-free) + CTA + image
  - Pricing.tsx — 3 dummy tiers (Hourly/Day Pass/Monthly), clearly
    placeholder figures per CLAUDE.md, 1-col mobile → 3-col desktop
  - About.tsx — dummy company description, 3 icon points
  - Contact.tsx — placeholder phone/email/location
  - Footer.tsx — nav links, social icons, dynamic copyright year
- App.tsx assembles all sections in order
- Icons: lucide-react throughout, zero emojis
- Tester completed code-level responsive review (360px–1440px) — see
  chat log for full checklist. One flagged minor gap: no explicit
  aspect-ratio reserved on hero image (possible minor layout shift on
  slow image load) — not blocking, noted for future pass
- Known limitation: sandbox has no network access, so `npm install` /
  live build / real browser render was never executed by Claude. User
  must run npm install && npm run dev locally to verify first render
- Judge signed off — deliverable matches approved scope exactly

---

### Entry 4 — Real Map Added
- Client confirmed real location: Qudsaya suburb, Damascus, Syria, near
  Al-Ahmad Pharmacy — updated CLAUDE.md to mark this CONFIRMED (was
  previously explicitly out-of-scope/placeholder)
- Contact.tsx: replaced text-only location line with embedded Google
  Maps iframe (no API key needed) + "Get Directions" button linking to
  Google Maps search for the same query
- Contact.css: responsive map sizing (280px mobile → 340px tablet → fills
  column height on desktop ≥960px), dark-theme filter applied to iframe
  so it matches the site's look, directions button kept at 44px+ tap target
- Phone/email remain placeholder — still unconfirmed by client
- Also fixed earlier delivery issue: initial handoff was a raw folder,
  which doesn't download/extract in chat — repackaged as a single .zip
