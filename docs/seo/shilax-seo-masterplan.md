# SHILAX Enterprise SEO Audit, Strategy & Master Plan

> **Prepared For:** SHILAX (`SHILAX Precision Engineering & HVAC Services`)  
> **Repository:** `/Users/niranjanamurthyc/Developer/projects/shilax/`  
> **Audit Date:** 2026-12-09  
> **Status:** Pending User Approval (No source files modified)  

---

## 1. Executive Audit Summary

### 1.1 Confirmed Live Business Positioning & Tech Stack
Based on direct codebase inspection (`package.json`, `next.config.ts`, `src/data/services.ts`, `src/data/industries.ts`, `src/app/*`), SHILAX is **not** a SaaS/ERP software vendor—the live website is for **SHILAX Precision Engineering & HVAC Services** (GSTIN: `29BWAPS8842R2ZD`, headquartered in Bidarahalli, Bengaluru, Karnataka `560049`).

- **Core Offerings (from codebase):**
  1. Commercial & Industrial Air Conditioning Solutions (Chillers, AHU, VRV/VRF, Centralized AC, Cleanroom HVAC, Ducting & Ventilation — sales, sizing, turnkey installation).
  2. Electrical Services & Power Backup (LT/HT panels, electrical wiring, cable trays, distribution boards, backup generators, electrical audits).
  3. 24/7 Emergency Breakdown Support & Annual Maintenance Contracts (Preventive & Comprehensive AMC).
- **Target Buyers & Sectors:** Facility Managers, Operations Heads, Procurement Teams, and Project Engineers across Multiplex Theatres (e.g., Cinépolis), Hospitals & Healthcare (e.g., Fortis Hospital, Sagar Hospital), Shopping Malls & Retail Chains (e.g., Metro Brands, Centro, Jockey, Columbia, The Body Shop), Commercial Offices/IT Parks, Industrial Plants, Schools, and Residential Complexes in Bengaluru and South India.
- **Tech Stack & Deployment:**
  - **Framework:** Next.js `16.2.4` (App Router, Turbopack) + React `19.2.4` + TypeScript `^5`
  - **Rendering Model:** Static Site Generation / Static Export (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`)
  - **Hosting / CI:** GitHub Pages via `.github/workflows/deploy.yml` (`npm ci && npm run build`, Node 24, uploads `./out`)
  - **Custom Domain in Repo:** `shilax.in` (`CNAME`, `public/CNAME`)

---

### 1.2 Critical Indexing & Technical Blockers Diagnosed (Root Cause Triage)

| Severity | Finding | Evidence in Repo | Impact on Indexing & Rankings |
|---|---|---|---|
| **P0** | **Production Build Currently Fails (`npm run build`)** | `src/app/favicon.ico`, `public/favicon.ico`, `public/icon.png` contain raw truncated base64 ASCII text (`iVBORw0KGgo...`) instead of binary ICO/PNG data. | Turbopack fails (`unable to decode image data: ICO image entry has too many color planes...`). New deployments to GitHub Pages fail; `./out` is stale (`out/about/index.html` does not match `src/app/about/page.tsx`). |
| **P0** | **Full-Page `visibility: hidden` Pre-Hydration Wrapper** | `src/components/theme/ThemeProvider.tsx` (lines 39–41) wraps `{children}` (`Navbar`, `<main>`, `Footer`) in `<div style={{ visibility: "hidden" }}>` until `useEffect` sets `mounted = true`. | Crawlers inspecting initial SSR/SSG HTML see an **invisible page**; real users experience severe FCP/LCP delays waiting for full JS download + React hydration before first paint. |
| **P0** | **Domain / Canonical Ambiguity (`shilax.com` vs `shilax.in`)** | Prompt specifies `https://shilax.com`, while `CNAME`, `public/CNAME`, `layout.tsx`, `sitemap.ts`, `robots.ts`, `JsonLd.tsx`, `Footer.tsx`, and `services.ts` all use `https://shilax.in`. | Split brand/domain signals, canonical mismatches, or duplicate indexing across `.com` / `.in` / `www` if DNS/301 redirects and canonicals are not aligned to one origin. |
| **P0** | **`robots.txt` Disallows `/_next/` Static Assets** | `src/app/robots.ts` line 10: `disallow: ["/api/", "/_next/"]`. | In Next.js static export, all CSS and JS bundles reside in `/_next/static/`. Blocking `/_next/` prevents Googlebot's Web Rendering Service (WRS) from loading styles/scripts, breaking rendering and mobile usability evaluation. |
| **P0** | **Missing `404` / `not-found.tsx` & Canonical Pollution on Error Pages** | No `src/app/not-found.tsx`; `layout.tsx` sets `alternates: { canonical: "./" }`. Existing `out/404/index.html` and `out/_not-found/index.html` emit `<link rel="canonical" href="https://shilax.in/_not-found/">` without `noindex`. | Error routes can appear indexable or inherit wrong canonical URLs; routes lacking explicit canonicals rely on root `./` relative resolution. |
| **P0** | **Missing `apple-icon.png` + Hardcoded API Key Exposure** | `layout.tsx` references `/apple-icon.png` (file missing in `public/`). `src/services/geminiService.ts` (line 17) & `test-key.js` (line 4) contain a hardcoded base64 Gemini API key shipped in client JS. | 404 asset error on iOS/crawlers; security hygiene violation exposing credential material in repo & client bundle. |
| **P1** | **Bloated Titles (99–128 chars) & Descriptions (177–235 chars)** | `layout.tsx` `title.template` (`"%s \| SHILAX — Commercial HVAC & Electrical Experts"`) appends 47 chars to long subpage titles; `/industries/`, `/projects/`, `/about/` lack canonical/OG/keyword overrides. | Google truncates titles mid-phrase in SERPs and rewrites overly long meta descriptions, reducing CTR. |
| **P1** | **Global `FAQPage` JSON-LD Without Visible Page FAQs** | `HvacFaqJsonLd` is injected in `layout.tsx` `<head>` on every page, yet zero pages render visible FAQ questions/answers. | Violates Google's structured data guidelines (JSON-LD must reflect visible page content), risking structured data suppression or manual action. |
| **P1** | **Render-Blocking Font Import & ~4.9 MB Uncompressed Images** | `globals.css` line 1 uses external `@import url('https://fonts.googleapis.com/...')`; `public/images/` has 5 JPEGs saved with `.png` extensions (669 KB–1.0 MB each) and `social_cover_banner.png` is `1024x341` (declared as `1200x630`). | Hurts LCP/FCP, causes social preview cropping/rejection on LinkedIn/WhatsApp/X, and wastes mobile bandwidth. |
| **P1** | **Placeholder `/projects/` Page & Missing Trust Pages** | `src/app/projects/page.tsx` displays `.pp-shimmer` skeleton placeholders (`project-placeholder-card`) with minimal copy; no `/privacy-policy/` or `/terms/` pages exist. | Thin/unfinished signals weaken E-E-A-T and B2B buyer trust (especially with contact form & AI lead capture). |

---

### 1.3 Expected Organic Impact (Post-Implementation)
- **Indexing Recovery:** Unblocking `/_next/`, fixing `ThemeProvider` pre-hydration visibility, fixing binary icons so builds deploy cleanly, and enforcing a single HTTPS canonical origin ensures 100% of public pages render and index reliably.
- **CTR & Local Pack Lift:** Tightening `<title>` (50–60 chars) and `<meta description>` (140–160 chars), fixing the `1200x630` `og:image`, adding `BreadcrumbList` + visible `FAQPage` + `Service` schemas, and executing the Google Business Profile SOP directly increases click-through rate and local Bengaluru commercial HVAC visibility.
- **High-Intent Lead Capture:** Expanding `/projects/` into real credential case studies, adding dedicated commercial landing pages (Chillers/AHU, HVAC AMC, LT/HT Electrical Panels), and wiring GA4 conversion tracking turns organic impressions into measurable phone, WhatsApp, and quote-form leads.

---

## 2. Pillar-by-Pillar Strategy (Pillars 1–9)

### Pillar 1: Technical SEO, Indexing & Crawlability
- **Current State:**
  - Static export (`output: "export"`, `trailingSlash: true`) generates real HTML per route—so it is **not** an empty CSR SPA shell—**except** `ThemeProvider.tsx` hides all HTML with `<div style={{ visibility: "hidden" }}>` before hydration, mimicking a blank first paint!
  - `src/app/page.tsx` is marked `"use client"`, preventing route-level `export const metadata` and forcing client hydration for static content.
  - `src/app/robots.ts` disallows `/_next/`, blocking crawler access to `/_next/static/*` CSS/JS.
  - `src/app/favicon.ico`, `public/favicon.ico`, and `public/icon.png` are corrupted ASCII base64 text, causing `next build` to fail.
  - `public/apple-icon.png` is missing (`404`).
  - Domain conflict: Repo uses `https://shilax.in` (`CNAME`, metadata, schema, sitemap), while prompt references `https://shilax.com`.
- **Target Architecture:**
  1. **Single Canonical Origin (User Input Required):** Confirm canonical domain (`https://shilax.in` vs `https://shilax.com`) and enforce it across `CNAME`, `metadataBase`, `sitemap.ts`, `robots.ts`, `JsonLd.tsx`, and all canonical `<link>` tags. Configure DNS + edge/registrar 301 redirects for `www.` -> apex and the alternate TLD -> canonical origin, plus GitHub Pages "Enforce HTTPS".
  2. **Pre-Hydration Visibility Fix:** Replace `ThemeProvider`'s `if (!mounted) return <div style={{ visibility: "hidden" }}>` with a tiny inline `<script>` in `<head>` reading `localStorage.getItem("shilax_theme")` before paint and rendering `{children}` visibly from byte 0.
  3. **Fix Static Export Build & Icons:** Regenerate real binary `src/app/favicon.ico` (16x16/32x32 multi-res ICO), `public/favicon.ico`, `public/icon.png` (512x512 or 192x192 PNG), and `public/apple-icon.png` (180x180 PNG) from `public/images/logo.png` so `npm run build` passes with zero errors.
  4. **Fix `robots.txt` & `sitemap.xml`:** Allow `/_next/static/` (remove `/_next/` from `disallow`, keep `disallow: ["/api/"]`). Set realistic `changeFrequency` (`weekly`/`monthly`) and deterministic `lastModified` dates in `sitemap.ts`, excluding `/404/` and `/_not-found/`.
  5. **404 / Error Hygiene:** Add `src/app/not-found.tsx` with `robots: { index: false, follow: false }` and remove root `alternates: { canonical: "./" }` from `layout.tsx` (define explicit canonicals per route instead).
  6. **Server Component Homepage:** Split `src/app/page.tsx` into a Server Component (with explicit `metadata` and JSON-LD) wrapping interactive client islands (`HeroParticles`, `HeroChatButton`, scroll reveal).
  7. **Codebase Hygiene:** Remove `test-key.js` and hardcoded `b64Key` fallback in `src/services/geminiService.ts`; rename `package.json` `"name"` from `"rocktemp"` to `"shilax"` and clean up leftover `social-media-assets/` RockTemp clutter if unused.

---

### Pillar 2: Core Web Vitals, Mobile & Performance
- **Current State:**
  - `globals.css` uses external render-blocking `@import url('https://fonts.googleapis.com/...')` for `Outfit`, `Inter`, and `JetBrains Mono`.
  - All 5 photo assets (`hero-bg.png`, `commercial.png`, `hotel.png`, `manufacturing.png`, `aria-avatar.png`) are unoptimized JPEGs saved with `.png` extensions (~669 KB–1.0 MB each). `social_cover_banner.png` is 467 KB; `logo.png` is 107 KB.
  - `<Image fill>` in `HomePage` and `IndustriesPage` lacks `sizes` prop; hero image lacks `fetchPriority="high"`. `ChatWidget.tsx` uses raw `<img>` tags without explicit `width`/`height`.
  - `.reveal` class sets `opacity: 0` globally; if `IntersectionObserver` lags or fails, below-the-fold sections remain invisible.
  - Inline `<style>` tags inside client components (`HomePage`, `Navbar`, `Footer`, `Projects`, `About`, `Industries`, `Contact`) duplicate CSS in RSC/HTML payloads.
  - Note on viewport: Next.js App Router includes `<meta name="viewport" content="width=device-width, initial-scale=1">` by default, and `body` has `overflow-x: hidden`, though mobile tap targets (`.social-link`, `.theme-toggle` at `2.25rem` = `36px`, `.quick-reply-btn`) are slightly below the `44x44px`–`48x48px` WCAG/Lighthouse tap-target guideline.
- **Target Architecture:**
  1. **Fonts via `next/font/google`:** Remove `@import` from `globals.css`; load `Outfit`, `Inter`, and `JetBrains_Mono` in `src/app/layout.tsx` with `display: "swap"` and CSS variables (`--font-display`, `--font-body`, `--font-mono`).
  2. **Image Optimization Pipeline:** Convert `hero-bg`, `commercial`, `hotel`, `manufacturing`, and `aria-avatar` to compressed `.webp` (target <120 KB hero, <80 KB industry cards, <25 KB avatar; ~85–90% payload reduction). Add `sizes` attributes on all `<Image fill>` instances, `fetchPriority="high"` on hero, explicit `loading="lazy"` on below-the-fold images, and `width`/`height` on `ChatWidget` avatars.
  3. **Safe Progressive Reveal:** Default `.reveal` content to visible unless JS marks `html.js-reveal` or ensure immediate fallback visibility so crawlers and slow devices never see stuck `opacity: 0` sections.
  4. **Mobile Tap Targets (375px Audit):** Increase `.theme-toggle`, `.social-link`, `.chat-close`, and `.quick-reply-btn` touch targets/spacing to ≥44px effective tap area and verify zero horizontal overflow at `375px`.
  5. **Lazy-Load Non-Critical Chat Widget:** Dynamically import `ChatWidget` (`next/dynamic` or mount after idle/interaction) so Gemini SDK + EmailJS don't bloat initial page JS.

---

### Pillar 3: Information Architecture & Keyword Strategy
- **Current State:**
  - Flat 6-page structure (`/`, `/services/`, `/industries/`, `/projects/`, `/about/`, `/contact/`).
  - `/services/` bundles 4 distinct commercial intents (AC Sales/Chillers/AHU, LT/HT Electrical & Power Backup, 24/7 Breakdown & AMC, Healthcare/Cleanroom HVAC) onto one URL, diluting topical authority.
- **Target Keyword & Intent Clusters (1 Primary Intent per URL):**

| URL | Primary Intent | Primary Keyword Cluster | Secondary / Long-Tail Keywords |
|---|---|---|---|
| `/` | Commercial / Brand Hub | Commercial HVAC & Electrical Contractor Bangalore | centralized AC contractor Bengaluru, turnkey HVAC electrical engineering South India, SHILAX Bangalore |
| `/services/` | Commercial Hub (Overview) | Commercial HVAC & Electrical Services Bangalore | HVAC installation & electrical contracting, commercial air conditioning company Bengaluru |
| `/services/chiller-ahu-hvac/` *(Proposed)* | Transactional (Product/Service) | Chiller Plant & AHU Installation Maintenance Bangalore | water-cooled air-cooled chiller service, VRV VRF AC contractor Bengaluru, cleanroom HVAC hospital, GI duct fabrication |
| `/services/hvac-amc-breakdown/` *(Proposed)* | Transactional (Urgent/Recurring) | HVAC AMC Contracts & 24/7 AC Breakdown Repair Bangalore | preventive comprehensive AC AMC Bengaluru, chiller breakdown repair 24/7, commercial AC maintenance contract |
| `/services/electrical-lt-ht-panels/` *(Proposed)* | Transactional (Electrical) | LT HT Electrical Panel Installation & Wiring Bangalore | commercial electrical contractor Bengaluru, power backup generator integration, cable tray electrical audit |
| `/industries/` | Commercial / Sector Hub | Industry-Specific HVAC & Electrical Solutions Bangalore | hospital ICU cleanroom HVAC, multiplex theatre AC contractor, shopping mall retail HVAC maintenance |
| `/projects/` | Trust / Proof (Commercial) | Commercial HVAC & Electrical Projects Portfolio Bangalore | Cinepolis HVAC maintenance, Fortis Sagar Hospital HVAC AMC, Metro Brands retail electrical AC |
| `/about/` | Brand / E-E-A-T | About SHILAX Precision Engineering Bangalore | licensed HVAC electrical contractor Karnataka, GST registered AC contractor Bengaluru |
| `/faq/` *(or `/services/#faq` + `/` FAQ)* | Informational / GEO | Commercial HVAC & AMC Frequently Asked Questions | what is included in commercial HVAC AMC, how often should chiller condenser be descaled |
| `/contact/` | Transactional (Conversion) | Contact SHILAX 24/7 HVAC Breakdown & Quote Bangalore | request HVAC site survey Bengaluru, commercial AC AMC quote phone WhatsApp |

- **Internal Linking & Funnel Architecture:**
  - **Homepage (`/`)** -> links with descriptive keyword anchors (not generic "Learn More →") to `/services/`, dedicated service spoke pages, `/industries/#hospitals-healthcare`, `/industries/#malls-retail`, `/projects/`, and `/contact/`.
  - **Service Spoke Pages** -> cross-link to relevant sectors on `/industries/`, proof points on `/projects/`, and end with a quote/emergency CTA linking to `/contact/`.
  - **Footer** -> links directly to service anchors/spoke pages, `/privacy-policy/`, `/terms/`, and `/contact/`.

---

### Pillar 4: On-Page & Semantic Optimization
- **Current State:**
  - `layout.tsx` `title.template` (`"%s | SHILAX — Commercial HVAC & Electrical Experts"`) creates titles up to **128 chars** (`/about/`, `/industries/`, `/projects/`, `/services/`, `/contact/`).
  - Meta descriptions are **177–235 chars** (truncate in SERPs).
  - Missing `<header>` landmark in `Navbar.tsx` (uses bare `<nav>`).
  - Heading level skips: `HomePage` (`<h2>` -> `<h4>` in Process), `IndustriesPage` (`<h2>` -> `<h4>`), `AboutPage` (`<h2>` -> `<h4>` in Timeline), `ServicesPage` (`<h2>` -> `<h3>`), `Footer.tsx` (`<h4>` headings).
  - `og:image` points to `1024x341` `social_cover_banner.png` while metadata claims `1200x630`.
  - Generic image `alt` text (`"Shilax Precision Engineering"`, `"Aria"`, `ind.title`).
- **Target Architecture:**
  - Shorten `title.template` to `"%s | SHILAX"` (9 chars) and write **50–60 char titles** and **140–160 char descriptions** for every route (see Section 3 Blueprint).
  - Create a dedicated **`1200x630`** Open Graph & Twitter image (`/images/og-shilax.png` or `.jpg`, <200 KB) featuring SHILAX branding, core services, and `shilax.in` (or `.com`).
  - Wrap `Navbar` in `<header>` (or ensure `<header>` landmark wraps top navigation), add `aria-current="page"` on active links, fix all heading hierarchies (`h1` -> `h2` -> `h3`, zero skipped levels; replace footer `<h4>` with `<p className="footer-heading">` or `<h2>`), and upgrade all `alt` attributes to descriptive HVAC/Electrical phrases.

---

### Pillar 5: Structured Data (JSON-LD Schema)
- **Current State:**
  - `LocalBusinessJsonLd` (`["HVACBusiness", "LocalBusiness"]`) + `HvacFaqJsonLd` (`FAQPage`) are both mounted globally in `layout.tsx`.
  - `HvacFaqJsonLd` has no matching visible FAQ on any page.
  - No `WebSite`, `BreadcrumbList`, or page-specific `Service` / `CollectionPage` / `ContactPage` schema.
  - `JSON.stringify` in `JsonLd.tsx` lacks `.replace(/</g, '\\u003c')` XSS escaping recommended by Next.js 16 docs.
  - `areaServed` lists 5 South Indian states (`Karnataka`, `Tamil Nadu`, `Telangana`, `Andhra Pradesh`, `Kerala`), whereas visible copy on `/` and `/about/` mostly mentions "Bangalore, Karnataka"—needs consistent visible service-area copy.
- **Target Architecture:**
  1. **Root Layout:** Keep `HVACBusiness` / `LocalBusiness` (clean `sameAs` with real verified profiles only—remove self-referencing URL) + add `WebSite` schema (`@id: .../#website`).
  2. **Page-Scoped `FAQPage`:** Move `HvacFaqJsonLd` **out of `layout.tsx`** and render it **only** on pages containing the matching visible FAQ accordion/section (`/` and/or `/services/`).
  3. **Per-Page `BreadcrumbList`:** Emit valid `BreadcrumbList` JSON-LD on `/services/`, `/industries/`, `/projects/`, `/about/`, `/contact/`, and any new service spoke pages.
  4. **Page-Scoped `Service` / `ContactPage` / `AboutPage` Schema:** Render specific `Service` schema on `/services/` (and sub-service pages), `ContactPage` on `/contact/`, `AboutPage` on `/about/`.
  5. **Validation:** Escape `<` as `\u003c` and verify every route against Schema.org Validator / Google Rich Results Test.

---

### Pillar 6: Content, E-E-A-T & Conversion Copy
- **Current State:**
  - Strong real-world credentials exist in data (`Cinepolis`, `Fortis Hospital`, `Sagar Hospital`, `Metro Brands`, `Centro`, `Jockey`, `The Body Shop`, GSTIN `29BWAPS8842R2ZD`, physical Bidarahalli address, `+91 99865 82123`), which are great E-E-A-T assets.
  - However, `/projects/` uses shimmer placeholder cards instead of real project scopes/outcomes.
  - No `/privacy-policy/` or `/terms/` pages exist.
  - No visible FAQ section exists on any route.
  - `shilaxbangalore@yahoo.com` is a free Yahoo webmail address (note for user: upgrading to `info@shilax.in` / `contact@shilax.in` boosts B2B E-E-A-T, though we must keep the live working email until the user sets up domain mail).
- **Target Upgrades:**
  - Replace shimmer placeholders on `/projects/` with structured **Case Study / Project Credential Cards** (Client/Sector, Equipment & Scope e.g. Chiller/AHU/LT Panel/AMC, Location, SLA/Outcome) — without fabricating unverified metrics.
  - Add `/privacy-policy/` and `/terms/` pages covering contact form, EmailJS, and Aria AI chatbot data handling, linked in `Footer.tsx`.
  - Add a visible, collapsible **Frequently Asked Questions** section on `/` (or `/services/`) matching `HvacFaqJsonLd`.
  - Add visible "Serving Bengaluru & South India" service coverage copy on `/` and `/about/` to match `LocalBusinessJsonLd`.

---

### Pillar 7: Local SEO & AI Search (GEO)
- **On-Repo GEO & Local Signals:**
  - Consistent NAP (`SHILAX`, exact Bidarahalli Bengaluru `560049` address, `+91 99865 82123`, email, GSTIN) across Footer, `/contact/`, and `LocalBusinessJsonLd`.
  - Add **`public/llms.txt`** providing structured, machine-readable company facts, service catalog, service areas, verified credentials, and contact endpoints for AI search engines (ChatGPT Search, Perplexity, Gemini, Claude).
  - Add **citation-ready direct-answer blocks** (concise 40–60 word Q&A definitions for Commercial HVAC AMC, Chiller Maintenance, Cleanroom AHU, and 24/7 Breakdown SLA) in the visible FAQ section.
- **Off-Repo Google Business Profile (GBP) SOP:** Detailed in Section 5 below.

---

### Pillar 8: Off-Page Authority & Digital PR Playbook
- Zero-budget, white-hat authority building via Indian B2B industrial directories (IndiaMART, TradeIndia, Justdial, Sulekha, Yellow Pages India), client/vendor link opportunities, Bengaluru facility-management associations, and LinkedIn technical case posts — detailed in Section 5 SOPs.

---

### Pillar 9: Analytics, Search Console & Governance
- **Current State:** Zero analytics (GA4), zero Search Console verification meta tag, zero conversion event tracking on quote form submit, phone (`tel:`), WhatsApp (`wa.me`), email (`mailto:`), or Aria chatbot lead submission.
- **Target Architecture:**
  - Add optional env-driven GA4 (`NEXT_PUBLIC_GA_MEASUREMENT_ID`) via `@next/third-parties/google` or native `next/script` (`afterInteractive`) + optional `NEXT_PUBLIC_GSC_VERIFICATION` metadata verification (`verification.google` in `layout.tsx`) — using **no hardcoded dummy IDs**.
  - Track 5 core conversion events (`generate_lead` on contact form & chatbot lead submit, `click_phone`, `click_whatsapp`, `click_email`).
  - Document GSC, Bing Webmaster Tools, and monthly/quarterly monitoring SOPs in Section 5.

---

## 3. Page-by-Page Metadata & Schema Blueprint

*(Note: Examples below use `https://shilax.in` pending user confirmation of `.in` vs `.com`, and `"%s | SHILAX"` root template so every final `<title>` stays ≤60 chars and every description stays 140–160 chars.)*

| Route | Proposed `<title>` (Chars) | Proposed `<meta description>` (Chars) | Proposed `<h1>` | Canonical URL | JSON-LD Types |
|---|---|---|---|---|---|
| `/` | `SHILAX \| Commercial HVAC, Chillers & Electrical Bangalore` (57) | `Commercial HVAC, Chiller plants, AHU, VRV/VRF, LT/HT electrical panels, 24/7 breakdown support & AMC contracts across Bangalore & South India.` (145) | `Commercial Air Conditioning & Electrical Solutions` | `https://shilax.in/` | `HVACBusiness`, `LocalBusiness`, `WebSite`, `FAQPage` (if FAQ rendered here) |
| `/services/` | `Commercial HVAC, Chillers & Electrical Services` -> `... \| SHILAX` (56) | `Turnkey commercial AC, Chiller plants, AHU ducting, VRV/VRF, LT/HT panels, 24/7 breakdown repairs & HVAC AMC contracts in Bangalore.` (137–148)* | `Commercial Air Conditioning & Electrical Services` | `https://shilax.in/services/` | `BreadcrumbList`, `Service` (OfferCatalog) |
| `/services/chiller-ahu-hvac/` *(New)* | `Chiller Plant, AHU & VRV HVAC Contractors` -> `... \| SHILAX` (50) | `Water-cooled & air-cooled chiller installation, AHU duct fabrication, VRV/VRF systems & cleanroom HVAC for hospitals, malls & plants.` (140) | `Chiller Plants, AHU & Centralized HVAC Engineering` | `https://shilax.in/services/chiller-ahu-hvac/` | `BreadcrumbList`, `Service` |
| `/services/hvac-amc-breakdown/` *(New)* | `HVAC AMC & 24/7 AC Breakdown Repair` -> `... \| SHILAX` (44) | `Preventive & comprehensive HVAC AMC contracts with 24/7 emergency AC and chiller breakdown repair in Bangalore. SLA-backed uptime.` (139–148)* | `HVAC Annual Maintenance (AMC) & 24/7 Breakdown Support` | `https://shilax.in/services/hvac-amc-breakdown/` | `BreadcrumbList`, `Service`, `FAQPage` |
| `/services/electrical-lt-ht-panels/` *(New)* | `LT/HT Electrical Panels & Power Backup` -> `... \| SHILAX` (47) | `Commercial LT/HT electrical panel wiring, cable trays, distribution boards, generator power backup & safety audits in Bangalore.` (136–146)* | `LT/HT Electrical Panel Wiring & Power Backup Systems` | `https://shilax.in/services/electrical-lt-ht-panels/` | `BreadcrumbList`, `Service` |
| `/industries/` | `HVAC & Electrical for Hospitals, Malls & Plants` -> `... \| SHILAX` (56) | `Tailored HVAC, ICU cleanroom AHU, multiplex AC & LT/HT electrical systems for hospitals, malls, theatres, offices & factories in South India.` (143) | `HVAC & Electrical Engineering by Sector` | `https://shilax.in/industries/` | `BreadcrumbList`, `ItemList` |
| `/projects/` | `Commercial HVAC & Electrical Projects` -> `... \| SHILAX` (46) | `Explore SHILAX commercial HVAC & electrical projects for Cinépolis, Fortis Hospital, Sagar Hospital & leading retail malls in Bangalore.` (140) | `Commercial HVAC & Electrical Project Portfolio` | `https://shilax.in/projects/` | `BreadcrumbList`, `CollectionPage` |
| `/about/` | `About SHILAX \| HVAC & Electrical Contractor` -> `... \| SHILAX` (52) | `Learn about SHILAX, a GST-registered commercial HVAC & electrical engineering contractor in Bengaluru delivering precision & 24/7 AMC support.` (145) | `About SHILAX — Powered by Precision & Trust` | `https://shilax.in/about/` | `BreadcrumbList`, `AboutPage` |
| `/contact/` | `Contact SHILAX \| 24/7 HVAC & AC Support` -> `... \| SHILAX` (49) | `Contact SHILAX in Bengaluru for commercial HVAC quotes, chiller AMC, AHU service & 24/7 breakdown repair. Call +91 99865 82123.` (134–144)* | `Contact Us for HVAC & Electrical Solutions` | `https://shilax.in/contact/` | `BreadcrumbList`, `ContactPage` |
| `/privacy-policy/` *(New)* | `Privacy Policy` -> `Privacy Policy \| SHILAX` (23) | `Privacy Policy for SHILAX (shilax.in) explaining how inquiry form, WhatsApp, and AI advisor chat data is collected and protected.` (134–145)* | `Privacy Policy` | `https://shilax.in/privacy-policy/` | `BreadcrumbList`, `WebPage` |
| `/terms/` *(New)* | `Terms of Service` -> `Terms of Service \| SHILAX` (25) | `Terms of Service governing website usage, technical consultation inquiries, and commercial HVAC & electrical service engagements with SHILAX.` (141) | `Terms of Service` | `https://shilax.in/terms/` | `BreadcrumbList`, `WebPage` |
| `/not-found` | `Page Not Found \| SHILAX` | `noindex, nofollow` | `Page Not Found` | *(omit canonical)* | *(none)* |

*\*Exact final character count to be tuned strictly within 140–160 chars during implementation.*

---

## 4. Content & E-E-A-T Gap Briefs

### Brief A: `/projects/` Real Project Credentials Upgrade (Remediating Thin/Placeholder Page)
- **Problem:** Current page displays 4 shimmer boxes (`pp-shimmer`) that signal "under construction" to users and search engines.
- **Target Outline:**
  - Replace shimmer cards with structured project cards/sections for **Cinépolis Multiplex (Bangalore)**, **Fortis Hospital (Bangalore)**, **Sagar Hospital (Bangalore)**, and **Metro Brands & Retail Chains (Columbia, Centro, Jockey, The Body Shop)**.
  - For each card: **Sector**, **System Scope** (e.g., Multiplex acoustic/high-capacity AC & electrical AMC; ICU/cleanroom AHU & emergency power backup; Retail store HVAC & electrical fit-out), **Service Type** (Turnkey / Comprehensive AMC / 24/7 Breakdown), and internal link to the matching `/services/` or `/industries/` section.
  - *(User Input Requested: Confirm if specific tonnage, equipment brands, or Bengaluru localities per project can be named.)*

### Brief B: High-Intent Service Landing Pages (or Deep-Linked Spokes)
- **Chillers, AHU & Centralized HVAC (`/services/chiller-ahu-hvac/`):** Heat load calculation, water-cooled vs. air-cooled chillers, AHU motor/coil/filter servicing, GI/PI ducting, VRV/VRF multi-zone, hospital cleanrooms, FAQs, CTA.
- **HVAC AMC & 24/7 Breakdown Support (`/services/hvac-amc-breakdown/`):** Preventive vs. Comprehensive AMC comparison table, 24/7 emergency response workflow, checklist (condenser descaling, refrigerant checks, electrical panel safety), FAQs, phone/WhatsApp CTA.
- **LT/HT Electrical Panels & Power Backup (`/services/electrical-lt-ht-panels/`):** LT/HT panel wiring, cable trays, distribution boards, generator integration, electrical safety audits, compliance & safety standards.

### Brief C: Visible FAQ & GEO Answer Block (Home & `/services/hvac-amc-breakdown/`)
- Publish the 4–6 core buyer questions visibly using `<details>`/`<summary>` or accessible accordion buttons so `FAQPage` JSON-LD matches 1:1 with visible DOM text, written in concise 40–60 word direct answers optimized for Google AI Overviews and LLMs.

### Brief D: Trust & Legal Pages (`/privacy-policy/` and `/terms/`)
- **Privacy Policy:** Clearly state data collected via `/contact/` and Aria AI Advisor (`name`, `email`, `phone`, `company`, `requirement`), usage (EmailJS delivery to SHILAX, WhatsApp handoff, Google Gemini chat processing), no third-party data resale, and contact details for deletion requests.
- **Terms of Service:** Informative scope disclaimer ("indicative guidance, formal quotes issued after site inspection"), IP ownership, governing jurisdiction (Bengaluru, Karnataka, India).

---

## 5. Non-Paid Operational SOPs (Off-Repo Playbook)

### SOP 1: Domain, DNS & HTTPS Enforcement (GitHub Pages + Cloudflare/Registrar)
1. Confirm primary domain (`shilax.in` vs `shilax.com`).
2. In GitHub Repo **Settings → Pages**: verify Custom Domain matches canonical apex domain and check **Enforce HTTPS**.
3. At DNS / Cloudflare (recommended free tier for HTTPS 301 redirects across alternate domains):
   - Point apex (`@`) to GitHub Pages A records (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`) and `www` CNAME to `niranjanamc.github.io`.
   - Add a Redirect Rule: `www.<canonical>` -> `https://<canonical>/*` (301 Permanent).
   - Add a Redirect Rule on the secondary domain (`shilax.com` or `shilax.in`) -> `https://<canonical>/*` (301 Permanent).

### SOP 2: Google Search Console & Bing Webmaster Tools
1. Open [Google Search Console](https://search.google.com/search-console) → Add **Domain property** (covers `http`, `https`, `www`, apex) OR URL-prefix property (`https://<canonical>/`).
2. Verify via DNS TXT record (preferred for Domain property) or `NEXT_PUBLIC_GSC_VERIFICATION` meta tag in `layout.tsx`.
3. Submit `https://<canonical>/sitemap.xml` under **Indexing → Sitemaps**.
4. Use **URL Inspection → Test Live URL** on `/`, `/services/`, `/industries/`, `/projects/`, `/contact/` and confirm "Page is available to Google", rendered screenshot is visible (not hidden), and canonical matches self.
5. Open [Bing Webmaster Tools](https://www.bing.com/webmasters) → Import directly from Google Search Console (1-click) and verify `sitemap.xml`.

### SOP 3: Google Business Profile (GBP) Optimization (Local SEO — Bengaluru)
1. Claim/verify Google Business Profile for **SHILAX** at the exact Bidarahalli, Virgonagar, Bengaluru `560049` address (`13.0189, 77.7121`).
2. **Primary Category:** `HVAC contractor` | **Secondary Categories:** `Air conditioning contractor`, `Air conditioning repair service`, `Electrician`, `Electrical installation service`.
3. **NAP & Hours:** Ensure exact match with footer/schema (`+91 99865 82123`, `24 hours` for emergency breakdown service, website `https://<canonical>/`).
4. **Services & Products:** Add every service from `SERVICES` (Chiller Plant Maintenance, AHU Installation, VRV/VRF Systems, HVAC AMC Contracts, LT/HT Electrical Panels, 24/7 AC Breakdown Repair).
5. **Photos & Updates:** Upload real photos of installations, team/engineers, electrical panels, and chillers (never stock photos). Request genuine Google reviews from AMC/hospital/retail clients after completed milestones (never fabricate reviews).

### SOP 4: Zero-Budget Off-Page Authority & Backlinks
1. **Indian B2B & Local Directories (Exact NAP consistency):** Create/verify profiles with backlink to `https://<canonical>/` on IndiaMART, TradeIndia, Justdial, Sulekha, Yellow Pages India, and Clutch/GoodFirms (engineering/facility services).
2. **Client & Partner Mentions:** Request vendor/partner listing links where appropriate (facility management portals, MEP consultants, equipment OEM dealer locators if authorized dealer).
3. **Unlinked Brand Mentions & Social Profiles:** Align LinkedIn Company Page, WhatsApp Business catalog, and Instagram/X profiles (using consistent handle & `https://<canonical>/` URL), then add verified URLs to `LocalBusinessJsonLd` `sameAs`.

### SOP 5: GA4 & Monthly SEO Governance Cadence
1. Create a free Google Analytics 4 property -> copy Measurement ID (`G-XXXXXXXXXX`) into GitHub Actions secrets/vars as `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
2. Mark `generate_lead`, `click_phone`, `click_whatsapp`, `click_email` as **Key Events (Conversions)** in GA4.
3. **Weekly (15 min):** Check GSC Coverage/Indexing errors and GA4 lead conversion counts.
4. **Monthly (45 min):** Review top search queries & CTR in GSC, check Core Web Vitals (CrUX / PageSpeed Insights), inspect `sitemap.xml` & broken links, publish 1 new project/technical FAQ update.
5. **Quarterly:** Audit competitor rankings for `"commercial HVAC contractor Bangalore"`, `"chiller maintenance Bangalore"`, `"HVAC AMC Bangalore"`, update case studies, and re-run Lighthouse + Schema Validator.
