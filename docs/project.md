# Project Specification: The Aequitas Foundation Web Portal (`aequitasnexus.foundation`)

## 1. Entity & Purpose
- **Legal Entity:** The Aequitas Foundation, Inc. (Delaware Non-Stock Corporation, IRC § 501(c)(6) Standards Organization).
- **Mission:** Serve as an impartial, non-profit standards steward providing tamper-evident cryptographic verification, Zero-PII ballot privacy, and court-ready audit trails for **Member-Governed Communities (MGCs)**.
- **Strict Separation:** This repository governs the public institutional website and Keystatic CMS (`aequitasnexus.foundation`). It is strictly decoupled from:
  1. `explorer.aequitasnexus.foundation` (Standalone Substrate/`ink!` public chain explorer).
  2. `Aequitas Nexus, Inc.` / `iris.aequitasnexus.com` (Commercial governance software platform).

## 2. Canonical Editorial & Brand Rules
- **Primary Beneficiary Term:** Always capitalize **Member-Governed Communities (MGCs)** (singular: **Member-Governed Community**). Never substitute "Member-Governed Organizations" as a primary category label.
- **Six Covered Verticals (Anchored in HOAs/COAs):**
  1. Community Associations (HOAs & Condominiums — e.g., Florida Chapters 718 & 720)
  2. Labor Unions & Trade Guilds
  3. Credit Unions & Mutual Insurers
  4. Professional Licensing & Societies
  5. Utility & Agricultural Cooperatives
  6. Non-Profit Membership Organizations
- **Voice & Tone:** Calm, authoritative, zero-fluff civic-institutional prose. No "crypto/Web3" hype, no sci-fi tropes, no stock-photo clichés. Lead with fiduciary protection, procedural symmetry, and evidentiary admissibility (`Fla. Stat. §§ 90.902(11), 90.803(6)` and `FRE 902(11), 902(13)`).
- **Privacy Invariant:** Emphasize **Zero-PII Hashing**—zero homeowner names, unit addresses, account balances, or secret ballot selections ever touch the public ledger.

## 3. Visual Identity & Design Tokens
- **Emblem:** The Universal Shield (Scales of procedural symmetry, Sword of due process, Endless Lattice of unbroken permanence).
- **Color Palette:**
  - Primary Ink / Structural Navy: `#0F172A` (Slate 900)
  - Accent Teal (Verification / Proof): `#0D9488` (Teal 600)
  - Institutional Bronze-Gold (Emblem / Seals): `#B48A4E`
  - Surface Alabaster: `#F8FAFC` (Slate 50)
  - Pure Canvas: `#FFFFFF`
- **Typography:** Clean institutional pairing — Editorial Serif for major display headlines (`Newsreader` or `Lora`) paired with crisp Geometric Sans (`Inter` or `Plus Jakarta Sans`) for body copy and `JetBrains Mono` for hashes/track parameters.

## 4. Core Sitemap & Interactive Components
1. `/` (**Home**): Hero with **Before vs. After Evidence Split** (Concept 1) + **Interactive Sample Governance Receipt** (Concept 2) + 3-pillar Zero-PII overview.
2. `/protocol` (**How It Works**): Interactive **7 Governance Tracks** explorer + Zero-PII decoupling diagram.
3. `/communities` (**Communities We Serve**): Flagship HOA/COA statutory compliance section + 5 expanding MGC sectors.
4. `/governance` (**Governance & Neutrality**): Non-stock 501(c)(6) structure, multi-class board disclosure, and downloadable Governing Documents (Certificate of Incorporation, Bylaws, Conflict of Interest Policy, Founding Contributions).
5. `/platforms` (**For Platforms & Developers**): Non-discriminatory API access rules, onboarding checklist, and published Parity Write-Fee schedule table.
6. `/legal` (**Legal & Evidentiary Verification**): Self-authentication rules (`FRE 902` / `Fla. Stat. § 90.902`) + Custodian of Records Affidavit intake workflow.
7. `/about` (**About Us & Symbolism**): Origin narrative, "What We Are / What We Are Not" matrix, Scales-Sword-Lattice breakdown, and Contact & Media footer (`info@`, `records@`, `certify@`, `press@aequitasnexus.foundation`).
8. `/verifier` (**Public Verifier Gateway**): 3-step orientation and direct handoff to `https://explorer.aequitasnexus.foundation`.