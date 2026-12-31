# Technical Architecture: `aequitas-foundation-web`

## 1. Core Stack
- **Framework:** Next.js 15+ (App Router, TypeScript, React Server Components)
- **Styling:** Tailwind CSS + `shadcn/ui` primitives + `lucide-react` icons
- **CMS:** Keystatic (`@keystatic/core` + `@keystatic/next`) using local/GitHub storage mode
- **Deployment & DNS:** Cloudflare Pages or Vercel
  - Primary Domain: `https://aequitasnexus.foundation` (and `www.aequitasnexus.foundation`)
  - Redirect Domains: `aequitasnexusfoundation.org` and `aequitasnexusfoundation.com` (`301` redirect with path preservation)
  - External Subdomain Handoff: `https://explorer.aequitasnexus.foundation` (separate repository & deployment)

## 2. Directory Structure
```text
aequitas-foundation-web/
├── docs/
│   ├── project.md
│   └── architecture.md
├── content/
│   ├── pages/                 # MDX content for core institutional pages
│   ├── tracks/                # YAML files for Governance Tracks #1–#7
│   ├── documents/             # YAML metadata + PDF references for corporate filings
│   └── fees/                  # YAML schedule for published parity write fees
├── public/
│   ├── brand/                 # Universal Shield SVG & high-res PNG assets
│   └── docs/                  # Static PDF downloads (Bylaws, Certificate, SLA)
├── src/
│   ├── app/
│   │   ├── (site)/            # Public marketing & standards routes
│   │   │   ├── layout.tsx     # Global institutional navbar, Verifier CTA button, & Contact footer
│   │   │   ├── page.tsx       # Homepage (Before/After Split + Sample Receipt Sandbox)
│   │   │   └── [slug]/page.tsx# Dynamic MDX page renderer
│   │   └── keystatic/
│   │       └── [[...params]]/page.tsx # Visual CMS Admin UI
│   ├── components/
│   │   ├── brand/
│   │   │   └── UniversalShield.tsx    # Inline SVG Scales, Sword, & Lattice component
│   │   ├── home/
│   │   │   ├── BeforeAfterSplit.tsx   # Concept 1 interactive comparison component
│   │   │   └── SampleReceipt.tsx      # Concept 2 interactive Zero-PII receipt inspector
│   │   └── protocol/
│   │       └── GovernanceTracksTabs.tsx # Interactive Track #1–#7 explorer
│   └── lib/
│       └── reader.ts          # Keystatic server-side content reader
├── keystatic.config.ts
└── package.json