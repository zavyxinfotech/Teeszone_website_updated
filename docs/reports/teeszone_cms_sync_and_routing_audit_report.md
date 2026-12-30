# TeesZone – CMS Data Synchronisation & Routing Audit Report

**Date:** 2026-12-25  
**Scope:** Local codebase, local WAMP MySQL (`teeszone` on `127.0.0.1:3308`), AWS S3 (`teeszone-website-images-2026`, `ap-southeast-2`), CloudFront (`https://d1lymt5blgmc4h.cloudfront.net`), React Router & cPanel `.htaccess` routing. Production cPanel files and production MySQL database were not modified.

---

## 1. Root Cause of the Missing About Slide

- The About page hero carousel (`src/pages/About/components/AboutHero.tsx`) renders **3 slides**:
  1. **Slide 1 (`PartnershipSlide.tsx`)**: *"Custom Apparel Manufacturing with Trust, Quality & Partnerships"* using `event-partnership-stage.webp`.
  2. **Slide 2 (`BNIMemberSlide.tsx`)**: *"TeesZone is a Proud Member of BNI"* (`BNI TYCOON ERODE`) using `bni-team-award.webp` and `bni-proud-member-logo.webp`.
  3. **Slide 3 (`AboutHero.tsx` inline)**: *"Your Trusted Partner in Custom Branded Apparel Solutions"* using `about-hero-team-quartet.webp`.
- In `src/data/cmsBlueprints.ts` (`about -> hero`) and MySQL `cms_sections` (`id=10`), only **2 image fields** existed (`heroImage` and `bniImage`), and `AboutHero.tsx`, `PartnershipSlide.tsx`, and `BNIMemberSlide.tsx` were not wired to `useCmsContent()`. Slide 1 (`event-partnership-stage.webp`) was omitted from the CMS schema and Admin editor.
- **Fix applied:**
  - Replaced the 2-field `about -> hero` blueprint and MySQL record with all 3 slides (`slide1*`, `slide2*`, `slide3*` headings, descriptions, CTA labels/links, and CloudFront image URLs).
  - Wired `AboutHero.tsx`, `PartnershipSlide.tsx`, and `BNIMemberSlide.tsx` to `useCmsContent()` so published edits in Admin Dashboard update all 3 slides on the frontend.
  - Also wired `OurStory.tsx` (`about -> our_story`) to `useCmsContent()` and seeded all 7 milestones with their CloudFront images (`m1_chennai-card.webp` through `m6_kanchipuram-card.webp` and `event-partnership-stage.webp`).

---

## 2. Root Cause of the Incorrect BNI Image

- `src/data/cmsBlueprints.ts` (`about -> hero -> bniImage`) and MySQL `cms_sections` (`id=10`) pointed to `bni-handshake.webp` (`https://d1lymt5blgmc4h.cloudfront.net/uploads/about/bni-handshake.webp`).
- The actual About page frontend (`BNIMemberSlide.tsx`) renders `/assets/images/about/bni-team-award.webp` (`https://d1lymt5blgmc4h.cloudfront.net/uploads/about/bni-team-award.webp`) alongside `/assets/images/about/bni-proud-member-logo.webp`.
- Additionally, `src/pages/Gallery/components/GalleryPortfolioGrid.tsx` (`g-p1`) still had a fallback reference to `/assets/images/about/bni-handshake.webp`.
- **Fix applied:** Updated `about -> hero` (`slide2Image` and `slide2LogoImage`) in `src/data/cmsBlueprints.ts` and MySQL `cms_sections`, and updated `GalleryPortfolioGrid.tsx` (`g-p1`) to `https://d1lymt5blgmc4h.cloudfront.net/uploads/about/bni-team-award.webp`.

---

## 3. Image and Content Mismatches Found & Corrected

| Location | Previous Value | Corrected Value |
|---|---|---|
| `about -> hero` (MySQL & `cmsBlueprints.ts`) | 2 images (`heroImage`, wrong `bniImage: bni-handshake.webp`); Slide 1 missing | All 3 slides (`slide1Image`, `slide2LogoImage`, `slide2Image: bni-team-award.webp`, `slide3Image`) + all slide texts/CTAs |
| `about -> our_story` (MySQL & `cmsBlueprints.ts`) | 3 text-only milestones without images; hardcoded `OurStory.tsx` | All 7 milestones with CloudFront card images; `OurStory.tsx` wired to `useCmsContent()` |
| `products -> products_cta -> image` (MySQL & `cmsBlueprints.ts`) | Local `/assets/images/products/folded-stack.webp` | `https://d1lymt5blgmc4h.cloudfront.net/uploads/general/folded-stack.webp` |
| `GalleryPortfolioGrid.tsx` (`g-p1`) | `/assets/images/about/bni-handshake.webp` | `https://d1lymt5blgmc4h.cloudfront.net/uploads/about/bni-team-award.webp` |

Post-fix cross-check across all **50** `cms_sections` rows against `scripts/s3-migration-manifest.json`:
- `ok_cf = 46`, `bad_cf = 0`, `local = 0`.
- `products` (`5` rows), `gallery_items` (`17` rows), and `client_reviews` (`6` rows) all use valid CloudFront `https://d1lymt5blgmc4h.cloudfront.net/uploads/...` URLs.

---

## 4. MySQL Connection and Database Audit Results

- **Configuration (`public/api/config/database.php` + `public/api/config/config.local.php`):**
  - Local development uses `127.0.0.1:3308` (`teeszone` database via WAMP MySQL).
  - Production cPanel uses separate server credentials configured in `public_html/api/config/config.local.php` (never committed to Git).
  - `public/api/.htaccess` and `public/api/config/.htaccess` deny HTTP access to `.local.php`, `.example.php`, `.sql`, and `.log` files.
- **CRUD & CMS Publish Workflow Test:**
  - Inserted temporary test row into `cms_sections` (`id=53`), read draft + published fields (`read1_ok=1`), published draft to `content_json` and cleared `draft_json` (`publish_ok=1`), and deleted only the temporary test row (`deleted_total=50`).

---

## 5. Table Names and Record Counts (Local MySQL `teeszone`)

| Table Name | Record Count | Status / Usage |
|---|---|---|
| `cms_sections` | 50 | Active CMS content & drafts (Frontend + Admin) |
| `cms_revisions` | 4 | CMS revision history (Admin) |
| `media_assets` | 322 | Media library & CloudFront/S3 references (Admin) |
| `products` | 5 | Product catalog items (Frontend + Admin) |
| `product_categories` | 5 | Product categories (Frontend + Admin) |
| `gallery_items` | 17 | Gallery showcase items (Frontend + Admin) |
| `gallery_categories` | 3 | Gallery categories (Frontend + Admin) |
| `client_reviews` | 6 | Client testimonials & logos (Frontend + Admin) |
| `enquiries` | 3 | General & product enquiries (Admin) |
| `school_uniform_enquiries` | 2 | School uniform enquiries (Admin) |
| `enquiry_email_logs` | 2 | Enquiry email notification logs |
| `admin_users` | 1 | Admin authentication & RBAC |
| `admin_audit_logs` | 29 | Admin activity audit trail |
| `analytics_page_views` | 229 | First-party page view analytics |
| `analytics_sessions` | 16 | First-party session analytics |
| `api_rate_limits` | 20 | API rate-limiting records |
| `form_configs` | 0 | Optional dynamic form config overrides |
| `site_settings` | 0 | Optional site settings overrides (defaults active) |

---

## 6. AWS S3 and CloudFront Verification Results

- Audited `scripts/s3-migration-manifest.json` (`321` migrated WebP entries) against MySQL `cms_sections`, `products`, `gallery_items`, `client_reviews`, and `media_assets`.
- Verified via HTTPS `HEAD` requests that all updated About, Milestone, and Products CTA CloudFront URLs return `200 | image/webp`:
  - `https://d1lymt5blgmc4h.cloudfront.net/uploads/about/event-partnership-stage.webp`
  - `https://d1lymt5blgmc4h.cloudfront.net/uploads/about/bni-team-award.webp`
  - `https://d1lymt5blgmc4h.cloudfront.net/uploads/about/bni-proud-member-logo.webp`
  - `https://d1lymt5blgmc4h.cloudfront.net/uploads/about/about-hero-team-quartet.webp`
  - `https://d1lymt5blgmc4h.cloudfront.net/uploads/general/folded-stack.webp`
  - `https://d1lymt5blgmc4h.cloudfront.net/uploads/about/m1_chennai-card.webp` through `m6_kanchipuram-card.webp`

---

## 7. Admin Dashboard Refresh Fix

- **Root cause:** `AdminDashboardPage.tsx` stored `activeModule` and `activeContentPage` only in React `useState` (defaulting to `'overview'` and `'home'`), and `WebsiteContentManager.tsx` stored `selectedKey` only in local `useState`.
- **Fix applied:**
  - Updated `AdminDashboardPage.tsx` to read and sync `module`, `page`, `section`, and `category` with URL query parameters via `useSearchParams()` (e.g. `/admin/dashboard?module=content&page=about&section=our_story`) and optional route parameters `/admin/dashboard/:module?/:page?/:section?` in `src/app/router.tsx`.
  - Updated `AdminLayout.tsx` so sidebar accordions (`Enquiry Management`, `Website Content`) stay expanded on refresh for the active module.
  - Updated `WebsiteContentManager.tsx` to accept `activeSection` and `onSelectSection` so refreshing restores the exact selected section while keeping session authentication and RBAC intact.

---

## 8. Frontend Refresh Fix

- Verified `public/.htaccess` SPA fallback rules:
  - `RewriteRule ^api(/|$) - [L]` ensures `/api/*` requests continue reaching PHP endpoints.
  - `RewriteRule . /index.html [L]` ensures direct access and browser refresh on `/about`, `/products`, `/category/corporate`, `/school-uniforms`, and `/admin/dashboard*` resolve to the React SPA without redirecting to `/`.
- Cleaned route ordering in `src/app/router.tsx` so explicit category routes (`category/corporate`, `category/blank`, `category/school`, `category/promotional-events`, `category/sports-academics`) appear before dynamic `category/:slug`, preserving query parameters and catch-all handling.

---

## 9. Build and Lint Results

- `npm run build` (`tsc -b && vite build`): **Passed** (`0` TypeScript/Vite errors, `2713` modules transformed, built in `5.79s`).
- `npm run lint` (`oxlint`): **Passed** (`0` errors, `47` pre-existing warnings across `184` files).
- PHP syntax check (`php -l` on all `public/api/**/*.php` files with PHP 8.2.29): **Passed** (`0` syntax errors).

---

## 10. Remaining Issues / Notes

- **95 Vite-bundled showcase images (`src/assets/showcase/`):** These are imported via static ES module imports in `ClientUniformShowcase.tsx` and compiled into `dist/assets/` at build time rather than stored as `/assets/` runtime paths.
- **Production cPanel synchronization:** Because production cPanel files and production MySQL were intentionally left untouched per instructions, deploying this update to cPanel will require uploading the new `dist/` build and applying the `about -> hero`, `about -> our_story`, and `products -> products_cta` CMS updates on the production database.
