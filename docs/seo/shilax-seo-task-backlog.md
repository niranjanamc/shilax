# SHILAX SEO Implementation Task Backlog

> **Master Plan:** [shilax-seo-masterplan.md](./shilax-seo-masterplan.md)  
> **Domain Note:** Replace `<CANONICAL_ORIGIN>` with user-confirmed domain (`https://shilax.in` vs `https://shilax.com`).  
> **Rule:** Do NOT implement tasks until the user approves this backlog (full plan or specific Task IDs).

---

## Summary Table

| Task ID | Priority | Pillar | Title | Target File(s) / Route(s) | Status |
|---|---|---|---|---|---|
| `SEO-TECH-01` | `P0` | 1 | Confirm & enforce single canonical origin (`shilax.in` vs `shilax.com`) | `CNAME`, `public/CNAME`, `layout.tsx`, `sitemap.ts`, `robots.ts`, `JsonLd.tsx`, `Footer.tsx`, `services.ts` | Done |
| `SEO-TECH-02` | `P0` | 1, 2 | Fix corrupted binary favicon/icon assets & add `apple-icon.png` so `next build` passes | `src/app/favicon.ico`, `public/favicon.ico`, `public/icon.png`, `public/apple-icon.png` | Done |
| `SEO-TECH-03` | `P0` | 1, 2 | Remove full-page `visibility: hidden` SSR wrapper in `ThemeProvider` | `src/components/theme/ThemeProvider.tsx`, `src/app/layout.tsx` | Done |
| `SEO-TECH-04` | `P0` | 1 | Unblock `/_next/static/` in `robots.txt` & clean `sitemap.ts` | `src/app/robots.ts`, `src/app/sitemap.ts` | Done |
| `SEO-TECH-05` | `P0` | 1 | Add `not-found.tsx` with `noindex, nofollow` & remove root `./` canonical fallback | `src/app/not-found.tsx`, `src/app/layout.tsx` | Done |
| `SEO-SEC-01` | `P0` | 1, 9 | Remove hardcoded Gemini API key & `test-key.js` from repo/client bundle | `src/services/geminiService.ts`, `test-key.js` | Done |
| `SEO-TECH-06` | `P1` | 1, 4 | Convert homepage `src/app/page.tsx` to Server Component wrapper with metadata | `src/app/page.tsx`, `src/components/home/*` | Done |
| `SEO-ONPAGE-01` | `P1` | 4 | Standardize `title.template` (`%s \| SHILAX`) & tune titles (50–60c) / descriptions (140–160c) on all existing routes | `layout.tsx`, `page.tsx`, `services/page.tsx`, `industries/page.tsx`, `projects/page.tsx`, `about/page.tsx`, `contact/layout.tsx` | Done |
| `SEO-ONPAGE-02` | `P1` | 4 | Create true `1200x630` `og:image` & update OG/Twitter tags per route | `public/images/og-shilax.jpg`, `layout.tsx`, `src/utils/seo.ts`, route metadata | Done |
| `SEO-ONPAGE-03` | `P1` | 4 | Fix `<header>` landmark, `aria-current`, heading hierarchy (`h1`–`h3`), and descriptive image `alt` text | `Navbar.tsx`, `Footer.tsx`, `page.tsx`, `services/page.tsx`, `industries/page.tsx`, `about/page.tsx` | Done |
| `SEO-SCHEMA-01` | `P1` | 5 | Add `WebSite` schema, page-scoped `BreadcrumbList` + `Service`/`ContactPage`/`AboutPage`, `\u003c` escaping, and clean `sameAs` | `src/components/seo/JsonLd.tsx`, `Breadcrumbs.tsx`, route pages | Done |
| `SEO-SCHEMA-02` | `P1` | 5, 6, 7 | Add visible FAQ section & scope `HvacFaqJsonLd` (`FAQPage`) strictly to routes displaying it | `src/data/faq.ts`, `src/components/seo/FaqSection.tsx`, `page.tsx`, `hvac-amc-breakdown/page.tsx` | Done |
| `SEO-CWV-01` | `P2` | 2 | Replace render-blocking Google Fonts `@import` with `next/font/google` (`swap`) | `src/app/layout.tsx`, `src/app/globals.css` | Done |
| `SEO-CWV-02` | `P2` | 2 | Convert/compress ~4.9 MB PNG-extension JPEGs to WebP, add `sizes`, `fetchPriority="high"`, and avatar `width`/`height` | `public/images/*`, `page.tsx`, `industries/page.tsx`, `ChatWidget.tsx` | Done |
| `SEO-CWV-03` | `P2` | 2 | Fix `.reveal` `opacity: 0` trap, lazy-load `ChatWidget`, & ensure ≥44px mobile tap targets at `375px` | `globals.css`, `Navbar.css`, `Footer.tsx`, `ChatWidgetLoader.tsx`, `ChatWidget.tsx` | Done |
| `SEO-CONTENT-01` | `P2` | 6 | Upgrade `/projects/` from shimmer placeholders to real client/sector credential cards | `src/app/projects/page.tsx` | Done |
| `SEO-CONTENT-02` | `P2` | 3, 6 | Create `/privacy-policy/` & `/terms/` trust pages and link in Footer | `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx`, `Footer.tsx`, `sitemap.ts` | Done |
| `SEO-CONTENT-03` | `P2` | 3, 6 | Build 3 high-intent service spoke pages + internal anchor linking | `src/app/services/chiller-ahu-hvac/page.tsx`, `.../hvac-amc-breakdown/page.tsx`, `.../electrical-lt-ht-panels/page.tsx`, `sitemap.ts` | Done |
| `SEO-GEO-01` | `P2` | 7 | Add `public/llms.txt` & align South India service-area copy visibly on `/` and `/about/` | `public/llms.txt`, `src/app/page.tsx`, `src/app/about/page.tsx` | Done |
| `SEO-HYGIENE-01` | `P2` | 1, 6 | Rename `package.json` `"name": "rocktemp"` -> `"shilax"` & clean README/unused template SVGs | `package.json`, `README.md` | Done |
| `SEO-OPS-01` | `P3` | 9 | Add env-driven GA4 (`NEXT_PUBLIC_GA_MEASUREMENT_ID`), GSC verification (`NEXT_PUBLIC_GSC_VERIFICATION`), & conversion event tracking | `layout.tsx`, `src/utils/analytics.ts`, `contact/page.tsx`, `ChatWidget.tsx`, `Footer.tsx`, `.github/workflows/deploy.yml` | Done |
| `SEO-OPS-02` | `P3` | 7, 8, 9 | Execute external SOPs: DNS/301 redirects, GSC + Bing sitemap submission, GBP setup, & B2B directory backlinks | Off-repo (Manual SOP) | Ready (Manual Action) |

---

## Detailed Task Cards

### `SEO-TECH-01` — Confirm & Enforce Single Canonical Origin (`P0` | Pillar 1)
- **Target Files:** `CNAME`, `public/CNAME`, `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/components/seo/JsonLd.tsx`, `src/components/layout/Footer.tsx`, `src/data/services.ts`, `src/data/chatbot-knowledge.ts`, route pages.
- **Implementation Spec:**
  - Confirm with user whether canonical domain is `https://shilax.in` or `https://shilax.com`.
  - Update all domain constants, `CNAME` files, `metadataBase`, canonicals, JSON-LD `@id`/`url`/`logo`/`image`, `robots.txt` sitemap URL, and footer copy to use the single confirmed origin.
- **Acceptance Criteria:** `grep -rn` finds zero conflicting TLD/non-HTTPS/www domain references in `src/`, `public/`, and `CNAME`.
- **Verification Method:** `grep -rnE "shilax\.(com|in)|http://" src/ public/ CNAME` and inspect built `out/**/*.html` canonical `<link>` tags.

### `SEO-TECH-02` — Fix Corrupted Binary Favicon/Icon Assets & Add `apple-icon.png` (`P0` | Pillars 1, 2)
- **Target Files:** `src/app/favicon.ico`, `public/favicon.ico`, `public/icon.png`, `public/apple-icon.png`.
- **Implementation Spec:**
  - Generate valid binary images derived from `public/images/logo.png`:
    - `src/app/favicon.ico` and `public/favicon.ico`: valid multi-size binary ICO (`16x16`, `32x32`, `48x48`).
    - `public/icon.png`: valid binary PNG (`192x192` or `512x512`).
    - `public/apple-icon.png`: valid binary PNG (`180x180`).
- **Acceptance Criteria:** `file` reports valid `MS Windows icon resource` / `PNG image data` (never `ASCII text`), and `npm run build` succeeds with zero Turbopack image decode errors.
- **Verification Method:** `file src/app/favicon.ico public/favicon.ico public/icon.png public/apple-icon.png && npm run build`.

### `SEO-TECH-03` — Remove Full-Page `visibility: hidden` SSR Wrapper in `ThemeProvider` (`P0` | Pillars 1, 2)
- **Target Files:** `src/components/theme/ThemeProvider.tsx`, `src/app/layout.tsx`.
- **Implementation Spec:**
  - Remove `if (!mounted) return <div style={{ visibility: "hidden" }}>{children}</div>;` from `ThemeProvider.tsx`.
  - Always render `<ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>` immediately so static HTML is 100% visible at byte 0.
  - Inject a tiny inline theme-init `<script>` in `layout.tsx` `<head>` (with `suppressHydrationWarning` on `<html>`) to apply `data-theme` before first paint without flashing or hiding content.
- **Acceptance Criteria:** Built `out/index.html` contains zero `visibility:hidden` wrappers around `<main>`, `<header>`, or `<footer>`, and theme toggle works without React hydration warnings.
- **Verification Method:** Inspect `out/index.html` with `grep -n "visibility"` and verify dark/light toggle in headless browser with zero console errors.

### `SEO-TECH-04` — Unblock `/_next/static/` in `robots.txt` & Clean `sitemap.ts` (`P0` | Pillar 1)
- **Target Files:** `src/app/robots.ts`, `src/app/sitemap.ts`.
- **Implementation Spec:**
  - In `src/app/robots.ts`, remove `"/_next/"` from `disallow` (keep `disallow: ["/api/"]`) so Googlebot/Bingbot can fetch `/_next/static/*` CSS and JS for page rendering.
  - In `src/app/sitemap.ts`, use explicit canonical origin, realistic `changeFrequency` (`"weekly"`/`"monthly"`), stable ISO `lastModified`, and include all approved public routes (including new trust/service pages once added).
- **Acceptance Criteria:** `out/robots.txt` allows `/_next/static/` and points to canonical `sitemap.xml`; `out/sitemap.xml` validates as XML with only canonical HTTPS public URLs.
- **Verification Method:** `cat out/robots.txt && cat out/sitemap.xml` after `npm run build`.

### `SEO-TECH-05` — Add `not-found.tsx` (`noindex`) & Remove Root `./` Canonical (`P0` | Pillar 1)
- **Target Files:** `src/app/not-found.tsx`, `src/app/layout.tsx`.
- **Implementation Spec:**
  - Remove `alternates: { canonical: "./" }` from `src/app/layout.tsx` (so error pages do not inherit an auto-generated canonical like `/_not-found/`).
  - Create `src/app/not-found.tsx` with `metadata: { title: "Page Not Found", robots: { index: false, follow: false } }` and helpful navigation links back to `/`, `/services/`, and `/contact/`.
  - Add explicit `alternates: { canonical: "..." }` to every indexable route page.
- **Acceptance Criteria:** `out/404.html` / `out/_not-found/index.html` contains `noindex, nofollow` and NO `<link rel="canonical">`. Every indexable route emits its exact self-referencing canonical URL.
- **Verification Method:** Python HTML head audit script across `out/**/index.html`.

### `SEO-SEC-01` — Remove Hardcoded Gemini API Key & `test-key.js` (`P0` | Pillars 1, 9)
- **Target Files:** `src/services/geminiService.ts`, `test-key.js`.
- **Implementation Spec:**
  - Remove `b64Key` hardcoded fallback in `src/services/geminiService.ts`; read exclusively from `process.env.NEXT_PUBLIC_GEMINI_API_KEY` (gracefully returning `FALLBACK_MSG` if unset).
  - Delete `test-key.js` from repo root.
  - *(User action: rotate the exposed Gemini API key in Google AI Studio and ensure HTTP-referrer restrictions are locked to `<CANONICAL_ORIGIN>/*`.)*
- **Acceptance Criteria:** No base64/hardcoded API keys appear in `src/` or built `out/_next/static/` JS chunks.
- **Verification Method:** `grep -rn "QUl6YVN5" src/ out/ test-key.js` returns zero matches.

### `SEO-TECH-06` — Convert Homepage to Server Component Wrapper (`P1` | Pillars 1, 4)
- **Target Files:** `src/app/page.tsx`, `src/components/home/HomeClientSections.tsx` (or `HeroActions.tsx` + `RevealObserver.tsx`).
- **Implementation Spec:**
  - Remove `"use client"` from `src/app/page.tsx` and export `metadata: Metadata` directly on `src/app/page.tsx`.
  - Extract only interactive pieces (Hero "Chat with Shilax AI" button + optional scroll-reveal helper) into a small Client Component.
- **Acceptance Criteria:** `src/app/page.tsx` is a Server Component exporting `metadata`, and `out/index.html` renders complete semantic HTML with reduced client JS footprint.
- **Verification Method:** Build check + inspect `out/index.html`.

### `SEO-ONPAGE-01` — Tune Titles (50–60 chars) & Descriptions (140–160 chars) Across All Routes (`P1` | Pillar 4)
- **Target Files:** `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/services/page.tsx`, `src/app/industries/page.tsx`, `src/app/projects/page.tsx`, `src/app/about/page.tsx`, `src/app/contact/layout.tsx`.
- **Implementation Spec:**
  - Update `layout.tsx` `title.template` to `"%s | SHILAX"`.
  - Apply the exact titles, meta descriptions (140–160 chars), unique `keywords`, and explicit `alternates.canonical` from Section 3 Blueprint to every route.
- **Acceptance Criteria:** Every indexable HTML file in `out/` has a unique `<title>` ≤60 chars (or ≤65 hard max) and unique `<meta name="description">` between 140–160 chars.
- **Verification Method:** Automated Python length/uniqueness audit on `out/**/index.html`.

### `SEO-ONPAGE-02` — Create Dedicated `1200x630` `og:image` & Complete OG/Twitter Tags (`P1` | Pillar 4)
- **Target Files:** `public/images/og-shilax.png` (or `.jpg`), `src/app/layout.tsx`, route metadata exports.
- **Implementation Spec:**
  - Generate a crisp, compressed `1200x630` Open Graph banner (`<200 KB`) using SHILAX branding/colors (`#0A0F1E`, `#00C2CB`, `#1E6FD9`) and positioning copy.
  - Update `openGraph.images` and `twitter.images` in `layout.tsx` to `/images/og-shilax.png` (`width: 1200, height: 630`) and add route-specific `openGraph.title`, `openGraph.description`, `openGraph.url`, and `twitter` metadata on subpages.
- **Acceptance Criteria:** `file public/images/og-shilax.*` confirms `1200 x 630`, and every route HTML has matching `og:title`, `og:description`, `og:url`, `og:image`, and `twitter:card`.
- **Verification Method:** `file public/images/og-shilax.*` + HTML meta tag check across `out/`.

### `SEO-ONPAGE-03` — Semantic Landmarks, Heading Hierarchy & Descriptive `alt` Text (`P1` | Pillar 4)
- **Target Files:** `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`, `src/app/page.tsx`, `src/app/services/page.tsx`, `src/app/industries/page.tsx`, `src/app/about/page.tsx`.
- **Implementation Spec:**
  - Wrap `Navbar` in `<header>` landmark and add `aria-current={pathname === l.href ? "page" : undefined}` on nav links.
  - Fix skipped heading levels:
    - `HomePage` Process steps: `<h4>` -> `<h3>`.
    - `ServicesPage` bottom CTA: `<h3>` -> `<h2>`.
    - `IndustriesPage` subheading: `<h4>Our Specialized Services</h4>` -> `<h3>`.
    - `AboutPage` timeline items: `<h4>` -> `<h3>`.
    - `Footer.tsx` column titles: `<h4>` -> `<h2 className="footer-heading">` or `<p className="footer-heading">` (preserving exact visual styles).
  - Upgrade all `<img>` / `<Image>` `alt` texts to descriptive HVAC/Electrical phrases (e.g., `"Commercial chiller plant and HVAC engineering facility by SHILAX Bangalore"`).
- **Acceptance Criteria:** Every page has exactly 1 `<h1>`, zero skipped heading levels (`h1`->`h2`->`h3`), `<header>` + `<nav>` + `<main>` + `<footer>` landmarks, and descriptive `alt` on every image.
- **Verification Method:** Python DOM heading/landmark/alt checker against built HTML in `out/`.

### `SEO-SCHEMA-01` — Expand & Validate JSON-LD (`WebSite`, `BreadcrumbList`, `Service`, Security Escaping) (`P1` | Pillar 5)
- **Target Files:** `src/components/seo/JsonLd.tsx`, `src/app/layout.tsx`, route pages.
- **Implementation Spec:**
  - Add `.replace(/</g, "\\u003c")` to all `JSON.stringify` outputs per Next.js 16 security docs.
  - Add `WebSiteJsonLd` in `layout.tsx`.
  - Clean `LocalBusinessJsonLd` `sameAs` (omit self-referencing URL unless user provides verified LinkedIn/GBP URLs).
  - Add reusable `BreadcrumbJsonLd({ items })` component and render on every subpage.
  - Add `ServicePageJsonLd` / `ContactPageJsonLd` / `AboutPageJsonLd` on respective routes.
- **Acceptance Criteria:** Every `<script type="application/ld+json">` across `out/` parses as valid JSON, contains valid `@context`/`@type` fields, and matches visible page content.
- **Verification Method:** Python JSON-LD parser script on `out/**/index.html` + Schema.org Validator.

### `SEO-SCHEMA-02` — Add Visible FAQ Section & Scope `HvacFaqJsonLd` to Matching Routes (`P1` | Pillars 5, 6, 7)
- **Target Files:** `src/app/layout.tsx`, `src/components/seo/JsonLd.tsx`, `src/components/seo/FaqSection.tsx` (new), `src/app/page.tsx` (and `/services/hvac-amc-breakdown/page.tsx` if created).
- **Implementation Spec:**
  - Remove `<HvacFaqJsonLd />` from `src/app/layout.tsx` (stops emitting FAQ schema on pages without visible FAQs).
  - Create a shared `FAQ_ITEMS` data source + accessible `<FaqSection />` component rendering visible Q&As + matching `<HvacFaqJsonLd />` script ONLY on pages where `<FaqSection />` is visibly rendered.
- **Acceptance Criteria:** `FAQPage` JSON-LD appears exclusively on pages containing visible matching Q&A text; `/contact/`, `/about/`, `/projects/`, `/industries/` do not emit unmatched `FAQPage` JSON-LD.
- **Verification Method:** HTML inspection of `out/**/index.html`.

### `SEO-CWV-01` — Migrate Fonts from CSS `@import` to `next/font/google` (`P2` | Pillar 2)
- **Target Files:** `src/app/layout.tsx`, `src/app/globals.css`.
- **Implementation Spec:**
  - Remove `@import url('https://fonts.googleapis.com/...')` from `src/app/globals.css` line 1.
  - Configure `Outfit`, `Inter`, and `JetBrains_Mono` via `next/font/google` in `layout.tsx` with `display: "swap"` and `variable: "--font-display" | "--font-body" | "--font-mono"`, applying font variable classes to `<html>`.
- **Acceptance Criteria:** Zero external `fonts.googleapis.com` render-blocking requests in built CSS; fonts self-hosted under `/_next/static/media/`.
- **Verification Method:** Check built CSS in `out/_next/static/css/*.css` and run Lighthouse Performance audit.

### `SEO-CWV-02` — Compress Images to WebP & Optimize `<Image>` Props (`P2` | Pillar 2)
- **Target Files:** `public/images/*`, `src/app/page.tsx`, `src/app/industries/page.tsx`, `src/components/chatbot/ChatWidget.tsx`, `src/data/industries.ts`.
- **Implementation Spec:**
  - Convert misnamed `.png` JPEGs (`hero-bg.png`, `commercial.png`, `hotel.png`, `manufacturing.png`, `aria-avatar.png`) to compressed `.webp` assets (keeping fallback or updating references cleanly). Compress `logo.png` while preserving alpha transparency.
  - Add `sizes` prop to all `<Image fill>` tags (`sizes="100vw"` on hero, `sizes="(max-width: 900px) 100vw, 33vw"` on industry cards).
  - Add `fetchPriority="high"` to hero `<Image priority>`, `loading="lazy"` to below-the-fold industry images, and explicit `width={44} height={44}` / `width={28} height={28}` on `ChatWidget` avatars.
- **Acceptance Criteria:** Total image payload in `public/images/` drops from ~4.9 MB to <600 KB; zero `<img>` tags lack intrinsic dimensions.
- **Verification Method:** `ls -lh public/images/**` + Lighthouse Image/LCP/CLS audit.

### `SEO-CWV-03` — Fix `.reveal` Opacity Trap, Lazy-Load `ChatWidget` & Tap Targets (`P2` | Pillar 2)
- **Target Files:** `src/app/globals.css`, `src/components/layout/Navbar.css`, `src/components/layout/Footer.tsx`, `src/components/chatbot/ChatWidget.tsx`, `src/app/layout.tsx`.
- **Implementation Spec:**
  - Ensure `.reveal` does not hide content permanently if JS hasn't fired (use progressive enhancement via `html.reveal-ready .reveal` or immediate fallback) so initial SSR HTML never shows `opacity: 0` on below-the-fold content without JS.
  - Lazy-load `ChatWidget` via dynamic import (`ssr: false` inside a tiny client shell) to keep Gemini/EmailJS out of the critical initial bundle.
  - Increase `.theme-toggle`, `.social-link`, and `.quick-reply-btn` tap targets to ≥44x44px (or padded click areas) and test `375px` mobile layout for zero horizontal overflow.
- **Acceptance Criteria:** Zero horizontal overflow at `375x812`; mobile Lighthouse Accessibility & Best Practices ≥95.
- **Verification Method:** Playwright / Chrome DevTools `375px` viewport check + Lighthouse CLI.

### `SEO-CONTENT-01` — Upgrade `/projects/` from Shimmer Placeholders to Case Credentials (`P2` | Pillar 6)
- **Target Files:** `src/app/projects/page.tsx`.
- **Implementation Spec:**
  - Replace `.pp-shimmer` animated grey boxes with rich, factual project credential cards for Cinépolis, Fortis Hospital, Sagar Hospital, and Metro Brands/Retail Malls (system types, engineering scope, AMC/24x7 SLA details, internal links to `/services/` and `/contact/`).
- **Acceptance Criteria:** Zero placeholder shimmer cards remain; word count on `/projects/` ≥350 words of substantive engineering copy.
- **Verification Method:** Visual inspection + rendered word-count check on `out/projects/index.html`.

### `SEO-CONTENT-02` — Add `/privacy-policy/` & `/terms/` Legal/Trust Pages (`P2` | Pillars 3, 6)
- **Target Files:** `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx`, `src/components/layout/Footer.tsx`, `src/app/sitemap.ts`.
- **Implementation Spec:**
  - Create `/privacy-policy/` and `/terms/` pages tailored to SHILAX's actual inquiry form (EmailJS), WhatsApp link, and Aria Gemini AI widget.
  - Add footer links under "Company" and include both URLs in `sitemap.ts`.
- **Acceptance Criteria:** Both routes build cleanly, have unique metadata + canonicals + breadcrumbs, and appear in Footer and `sitemap.xml`.
- **Verification Method:** `npm run build` + check `out/privacy-policy/index.html` and `out/terms/index.html`.

### `SEO-CONTENT-03` — Create 3 High-Intent Service Spoke Pages + Internal Linking (`P2` | Pillars 3, 6)
- **Target Files:** `src/app/services/chiller-ahu-hvac/page.tsx`, `src/app/services/hvac-amc-breakdown/page.tsx`, `src/app/services/electrical-lt-ht-panels/page.tsx`, `src/app/services/page.tsx`, `src/app/page.tsx`, `src/app/sitemap.ts`.
- **Implementation Spec:**
  - Build 3 focused commercial landing pages targeting Chillers/AHU/VRV, HVAC AMC & 24/7 Breakdown Repair, and LT/HT Electrical Panels & Backup.
  - Link to each spoke from `/services/`, `/`, and `/industries/` using descriptive keyword-rich anchor text.
- **Acceptance Criteria:** Each spoke page targets 1 primary search intent, includes `Service` + `BreadcrumbList` JSON-LD, ≥400 words of helpful engineering copy, and appears in `sitemap.xml`.
- **Verification Method:** `npm run build` + internal link crawl + metadata/schema validator.

### `SEO-GEO-01` — Add `public/llms.txt` & Align South India Service-Area Copy (`P2` | Pillar 7)
- **Target Files:** `public/llms.txt`, `src/app/page.tsx`, `src/app/about/page.tsx`, `src/components/layout/Footer.tsx`.
- **Implementation Spec:**
  - Create `public/llms.txt` summarizing SHILAX's verified entity facts, services, sectors, Bengaluru headquarters, South India coverage, and contact endpoints in clean Markdown.
  - Align visible copy on `/` and `/about/` to explicitly mention Bengaluru & South India (Karnataka, Tamil Nadu, Telangana, Andhra Pradesh, Kerala) so visible text matches `LocalBusinessJsonLd` `areaServed`.
- **Acceptance Criteria:** `out/llms.txt` exists at domain root and contains accurate NAP, service catalog, and canonical URLs.
- **Verification Method:** `cat out/llms.txt` after `npm run build`.

### `SEO-HYGIENE-01` — Clean Legacy `rocktemp` Package Name & Boilerplate README (`P2` | Pillars 1, 6)
- **Target Files:** `package.json`, `README.md`.
- **Implementation Spec:**
  - Update `package.json` `"name"` from `"rocktemp"` to `"shilax"`.
  - Update `README.md` to accurately document the SHILAX website stack, env vars, and static GitHub Pages build.
- **Acceptance Criteria:** Zero `rocktemp` references remain in `package.json` or `README.md`.
- **Verification Method:** `grep -rn "rocktemp" package.json README.md`.

### `SEO-OPS-01` — Add Env-Driven GA4, GSC Verification & Conversion Tracking (`P3` | Pillar 9)
- **Target Files:** `src/app/layout.tsx`, `src/utils/analytics.ts` (new), `src/app/contact/page.tsx`, `src/components/chatbot/ChatWidget.tsx`, `src/components/layout/Footer.tsx`, `.github/workflows/deploy.yml`.
- **Implementation Spec:**
  - Add optional `NEXT_PUBLIC_GSC_VERIFICATION` -> `metadata.verification.google` in `layout.tsx` (omitted when env var is unset).
  - Add optional `NEXT_PUBLIC_GA_MEASUREMENT_ID` Google Analytics `<Script>` loader (renders only when valid `G-*` ID is supplied in env).
  - Fire GA4 `gtag('event', ...)` safely (`typeof window.gtag === 'function'`) on `generate_lead`, `click_phone`, `click_whatsapp`, and `click_email`.
  - Add both secret/variable pass-throughs in `.github/workflows/deploy.yml`.
- **Acceptance Criteria:** Zero hardcoded measurement/verification tokens in repo; build passes with env vars unset and emits GA4/GSC tags cleanly when env vars are set.
- **Verification Method:** Build with and without env vars; inspect rendered HTML `<head>`.

### `SEO-OPS-02` — External Off-Repo SOPs (DNS 301s, GSC/Bing, GBP, Directories) (`P3` | Pillars 7, 8, 9)
- **Target:** Manual execution by user/owner (documented in `docs/seo/shilax-seo-masterplan.md` Section 5).
- **Acceptance Criteria:**
  - Canonical domain HTTPS + 301 redirects verified (`curl -I http://www.<domain>` -> `301` -> `https://<canonical>/`).
  - `sitemap.xml` submitted in GSC and Bing Webmaster Tools with 0 indexing errors.
  - Google Business Profile claimed, verified, and populated with exact NAP & categories.
