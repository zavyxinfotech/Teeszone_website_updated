# TeesZone – Complete Production Deployment Readiness Report

**Date:** 2026-12-25  
**Environment:** Local development verified (`http://localhost:5173` + WAMP MySQL `127.0.0.1:3308` + AWS S3 `teeszone-website-images-2026` + CloudFront `https://d1lymt5blgmc4h.cloudfront.net`).  
**Deployment Status:**
- **Locally tested:** Yes
- **Production configuration prepared:** Yes (`public/.htaccess`, `public/api/.htaccess`, `public/api/config/config.example.php`, `database/production_cms_seed.sql`, `dist/`)
- **Production database verified:** Not executed (production cPanel MySQL was intentionally not connected to or modified)
- **Production deployment completed:** No (awaiting explicit user approval to upload `dist/` and import `database/production_cms_seed.sql`)

---

## 1. Existing Architecture Audit
- **Frontend:** React 19 + TypeScript + Vite (`src/`, built to `dist/`). Uses `react-router-dom` `createBrowserRouter` and `useCmsContent()` (`src/hooks/useCmsContent.ts`) consuming `/api/public/bootstrap.php`.
- **Backend:** Native PHP 8.2+ REST-style endpoints under `public/api/` (`admin/`, `public/`, `school-enquiries/`, `corporate-polo-enquiries/`, `corporate-uniform-enquiries/`, `black-apparel-enquiries/`, `promotional-tshirt-enquiries/`, `sportswear-enquiries/`, `enquiries/`).
- **Database:** MySQL (`teeszone` locally via WAMP on `127.0.0.1:3308`; cPanel phpMyAdmin in production).
- **Image Storage & Delivery:** Private AWS S3 bucket `teeszone-website-images-2026` (`ap-southeast-2`) with CloudFront OAC (`https://d1lymt5blgmc4h.cloudfront.net/uploads/...`), PHP GD WebP conversion (`public/api/lib/imageWebp.php`), and PHP SigV4 client (`public/api/lib/s3Client.php`).

---

## 2. Database Configuration Status
- `public/api/config/database.php` loads environment variables (`TEESZONE_DB_HOST`, `TEESZONE_DB_PORT`, `TEESZONE_DB_NAME`, `TEESZONE_DB_USER`, `TEESZONE_DB_PASS`) with fallback to gitignored `public/api/config/config.local.php`.
- `public/api/.htaccess` and `public/api/config/.htaccess` block public HTTP access to `config.local.php`, `config.example.php`, `.sql`, and `.log` files.
- Local and production configurations remain strictly separated; no credentials appear in `dist/` or Git.

---

## 3. Tables and Record Counts (Local MySQL `teeszone`)
| Table | Records | Usage |
|---|---:|---|
| `cms_sections` | 50 | CMS page/section content & drafts (Frontend + Admin) |
| `cms_revisions` | 4 | CMS revision history |
| `media_assets` | 322 | Uploaded/migrated WebP media metadata |
| `products` | 5 | Product catalog items |
| `product_categories` | 5 | Product category definitions |
| `gallery_categories` | 3 | Gallery categories |
| `gallery_items` | 17 | Gallery portfolio items |
| `client_reviews` | 6 | Client testimonials & logos |
| `enquiries` | 3 | Unified enquiry inbox (all forms) |
| `school_uniform_enquiries` | 2 | Legacy/school enquiry records (synced into `enquiries`) |
| `enquiry_email_logs` | 2 | Enquiry email notification logs |
| `admin_users` | 1 | Admin authentication & RBAC |
| `admin_audit_logs` | 29 | Admin activity audit log |
| `analytics_page_views` | 229 | First-party page view analytics |
| `analytics_sessions` | 16 | First-party session analytics |
| `api_rate_limits` | 20 | API rate-limit records |
| `form_configs` | 0 | Optional dynamic form config overrides |
| `site_settings` | 0 | Optional site settings overrides |

---

## 4. Enquiry Form Integration Results
- All enquiry endpoints are wired to MySQL `enquiries` via `public/api/lib/productEnquiryHandler.php` (`corporate_polo`, `corporate_uniform`, `black_apparel`, `promotional_event`, `sportswear`), `public/api/school-enquiries/create.php` (`school` + `syncLegacySchoolEnquiries`), and `public/api/enquiries/create.php`.
- `public/api/admin/enquiries/list.php` filters strictly by `e.category = :category` when a specific category is selected.
- `AdminDashboardPage.tsx` now persists `category` in URL search parameters (`?module=enquiries&category=...`) across refreshes.

---

## 5. Category-Specific Enquiry Detail Results
- Updated `src/pages/Admin/modules/EnquiryManagement.tsx` so the Enquiry Detail modal displays the category title (`{Category} — Submitted Fields`) and formats every submitted `details_json` key cleanly into human-readable labels, omitting empty/null values while preserving all category-specific fields (e.g., `Uniform Requirements`, `Student Strength`, `Current Challenges`, `Polo Colours`, `Fabric Preference`, `Logo Customisation`, `Printing Requirements`, `Delivery Requirement`).

---

## 6. Admin Dashboard UI Changes
- **Top Navbar (`src/pages/Admin/components/AdminLayout.tsx`):** Removed the enquiry search bar from the top navbar as requested.
- **Dashboard Overview (`src/pages/Admin/modules/DashboardOverview.tsx`):** Removed the 4 shortcut buttons below the KPI cards (`Manage Enquiries`, `Edit Website Content`, `Manage Products & Catalog`, `Product Images Management`). All sidebar navigation items and permissions remain intact.
- **Refresh Persistence:** `AdminDashboardPage.tsx`, `AdminLayout.tsx`, `WebsiteContentManager.tsx`, and `src/app/router.tsx` preserve `module`, `page`, `section`, and `category` across browser refreshes without bypassing authentication.

---

## 7. CMS Image Synchronisation Results
- **Fixed `Image Alt` field bug:** Updated `isImageFieldKey()` in `src/pages/Admin/modules/WebsiteContentManager.tsx` so `alt`, `caption`, `label`, and `title` keys are never treated as image URL fields.
- **Removed Media Library UI:** Removed all `Media Library` buttons and the Media Library picker modal from `WebsiteContentManager.tsx`, leaving only **Edit / Replace Image** and **Delete Image** with active image thumbnail + CloudFront URL display.
- **Fixed School Uniforms & CMS live sync:**
  - `Edit / Replace Image` and `Delete Image` now immediately publish the updated CMS section to MySQL (`cms_sections`) and clear the frontend cache (`clearCmsCache()`).
  - Added `Cache-Control: no-store, no-cache, must-revalidate, max-age=0` to `public/api/public/bootstrap.php` and `cache: 'no-store'` to `src/hooks/useCmsContent.ts`.
- **About Page 3-Slide & BNI Sync:** All 3 About Hero slides (`PartnershipSlide`, `BNIMemberSlide` with `bni-team-award.webp`, and `AboutHero` Slide 3) and all 7 `OurStory` milestones are wired to `useCmsContent()` and synchronized in MySQL (`ok_cf=46`, `bad_cf=0`, `local=0`).

---

## 8. AWS S3 Object Audit
- Bucket: `teeszone-website-images-2026` (`ap-southeast-2`), CloudFront: `https://d1lymt5blgmc4h.cloudfront.net`.
- Manifest (`scripts/s3-migration-manifest.json`): **321** migrated WebP objects.
- Added `action: 'delete_by_url'` to `public/api/admin/media.php` so deleting or replacing an image in CMS checks all references across `cms_sections` (`content_json` & `draft_json`), `products`, `gallery_items`, `client_reviews`, and `site_settings`:
  - Shared objects are retained (`deletedS3: false, shared: true`).
  - Exclusive objects are deleted from `media_assets` and AWS S3 (`deletedS3: true`).

---

## 9. Deleted and Retained Image Object Counts
- During this audit, **0** S3 objects were deleted automatically; all **321** migrated S3 objects remain intact.
- Reference-checked deletion is active in `public/api/admin/media.php` for future Admin replacements/deletions.

---

## 10. Orphan Image Report
- Cross-checked all **321** entries in `scripts/s3-migration-manifest.json` against MySQL and `src/`:
  - **Referenced in MySQL:** `61`
  - **Referenced in `src/` only (static/category/component assets):** `163`
  - **Unreferenced / Orphan candidates (retained safely):** `97` (includes legacy `m1..m7-bg.webp`, `m7_kochi*.webp`, `bni-handshake.webp`, `about-hero-apparel-trio.webp`, and unused `review-*.webp` variants).

---

## 11. CloudFront Verification
- Verified via HTTPS `HEAD` requests that updated CloudFront assets return `200 | image/webp`.

---

## 12. Image Loading Improvements
- Critical hero images load eagerly (`loading="eager"`, `fetchPriority="high"` on primary hero visuals), below-the-fold images use `loading="lazy"` and `decoding="async"`, raster assets are served in WebP via CloudFront, and `bootstrap.php` uses `Cache-Control: no-store` for fresh CMS metadata while image binaries benefit from CloudFront caching.

---

## 13. Frontend and Admin Routing Results
- `public/.htaccess` excludes `^api(/|$)` from SPA rewrites and falls back all frontend/admin routes to `/index.html`.
- `src/app/router.tsx` places explicit category routes before dynamic `category/:slug` and supports `/admin/dashboard/:module?/:page?/:section?` as well as query-string persistence.

---

## 14. Security Audit
- `public/api/.htaccess` and `public/api/config/.htaccess` deny HTTP access to `config.local.php`, `config.example.php`, `.sql`, and `.log` files.
- All Admin endpoints enforce session auth, RBAC permissions (`requirePermission`), CSRF tokens (`verifyCsrfToken`), PDO prepared statements, and MIME/size/dimension upload validation.
- No AWS secrets or DB passwords were exposed or committed.

---

## 15. Build and Lint Results
- `npm run build` (`tsc -b && vite build`): **Passed** (`0` errors, `2713` modules transformed in `4.59s`).
- `npm run lint` (`oxlint`): **Passed** (`0` errors, `50` pre-existing warnings across `184` files).
- PHP syntax checks (`php -l` on all `public/api/**/*.php` files with PHP 8.2.29): **Passed** (`0` syntax errors).

---

## 16. GitHub Status
- Modified/created files ready for commit (excluding gitignored `public/api/config/config.local.php` and `.env`). No force-push performed.

---

## 17. Remaining Deployment Steps
1. Commit and push the verified local changes to GitHub if desired.
2. Back up existing cPanel `public_html/` files and cPanel MySQL database via phpMyAdmin Export.
3. Upload the `dist/` build contents to `public_html/` (preserving `public_html/api/config/config.local.php` on the server).
4. Import `database/production_cms_seed.sql` into cPanel phpMyAdmin (after ensuring `schema.sql` and `schema_v2.sql` tables exist).

---

## 18. Exact cPanel Deployment Instructions
1. **Backup first:** In cPanel → **phpMyAdmin**, select your production database → **Export** → SQL. In cPanel **File Manager**, compress/download `public_html/api/config/config.local.php` as backup.
2. **Database migration:** Ensure `public/api/sql/schema.sql` and `public/api/sql/schema_v2.sql` have been applied, then import `database/production_cms_seed.sql` (`INSERT ... ON DUPLICATE KEY UPDATE` / `INSERT IGNORE` — preserves existing enquiries and admin users).
3. **Upload files:** Upload everything inside local `dist/` into cPanel `public_html/` (this includes `index.html`, `assets/`, `.htaccess`, and `api/`). **Do not** overwrite `public_html/api/config/config.local.php`.
4. **Verify production `config.local.php`:** Confirm `db` credentials point to your cPanel MySQL DB, `aws.use_s3 => true`, `aws.region => 'ap-southeast-2'`, `aws.bucket => 'teeszone-website-images-2026'`, `aws.cloudfront_domain => 'https://d1lymt5blgmc4h.cloudfront.net'`, and valid IAM credentials are set.
5. **Smoke test live:** Test `/`, `/about` (3 slides + BNI image), `/school-uniforms`, `/products`, `/category/corporate`, refresh on `/admin/dashboard?module=content&page=about&section=our_story`, submit a test enquiry, and test Edit/Replace + Delete image in Admin.
