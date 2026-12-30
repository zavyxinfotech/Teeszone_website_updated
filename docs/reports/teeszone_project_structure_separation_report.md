# TeesZone — Project Structure Separation Report

**Date:** 2026-12-30  
**Scope:** Structural reorganisation into separated Frontend, Backend, Admin Dashboard (logical layer), and Docs without altering existing functionality, visual design, database schemas, or AWS S3/CloudFront data.

---

## 1. Original Folder Structure

```text
Teeszone_website_updated-main/
├── .git/
├── database/
│   └── production_cms_seed.sql
├── dist/
├── node_modules/
├── public/
│   ├── api/                 # PHP APIs, config, lib, sql schemas
│   ├── assets/              # Static images, logos, product assets
│   ├── images/
│   ├── uploads/             # Local fallback upload storage
│   ├── videos/
│   ├── .htaccess
│   ├── favicon.png
│   ├── favicon.svg
│   ├── icons.svg
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/                 # Node.js & PHP dev/seed/asset scripts
├── src/                     # React + TypeScript source (public pages + Admin)
├── .env
├── .env.example
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package-lock.json
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.ts
├── teeszone_*_report.md     # 9 existing audit/integration reports
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## 2. New Folder Structure

```text
Teeszone_website_updated-main/
├── .git/
├── frontend/
│   ├── src/                 # Public pages, components, hooks, data, styles, utils, plus Admin module
│   ├── public/              # Static assets, videos, favicon, robots.txt, sitemap.xml, .htaccess
│   ├── node_modules/
│   ├── dist/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   ├── tailwind.config.ts
│   ├── postcss.config.js
│   └── .oxlintrc.json
├── backend/
│   ├── api/
│   │   ├── admin/           # Admin PHP endpoints
│   │   ├── public/          # Public bootstrap.php
│   │   ├── config/          # database.php, mail.php, config.example.php, config.local.php, .htaccess
│   │   ├── lib/             # Shared PHP services (auth, rbac, s3Client, imageWebp, SmtpMailer, etc.)
│   │   ├── sql/             # schema.sql, schema_v2.sql, schema_product_enquiries.sql, .htaccess
│   │   ├── analytics/
│   │   ├── black-apparel-enquiries/
│   │   ├── corporate-polo-enquiries/
│   │   ├── corporate-uniform-enquiries/
│   │   ├── enquiries/
│   │   ├── promotional-tshirt-enquiries/
│   │   ├── school-enquiries/
│   │   ├── sportswear-enquiries/
│   │   └── .htaccess
│   ├── database/
│   │   ├── migrations/      # .gitkeep
│   │   ├── schema/          # README.md pointing to backend/api/sql/
│   │   └── seeds/           # production_cms_seed.sql
│   ├── scripts/             # dev-with-php.mjs, index-website-media.php, seeders, asset scripts
│   ├── storage/             # .gitkeep
│   ├── uploads/             # Local fallback uploads (/uploads/media/...)
│   └── README.md
├── admin-dashboard/
│   └── README.md            # Documents the logical Admin Dashboard layer in frontend/src/pages/Admin/
├── docs/
│   ├── architecture/
│   │   └── overview.md
│   ├── deployment/
│   │   └── cpanel-deployment.md
│   └── reports/
│       ├── teeszone_project_structure_separation_report.md
│       └── (9 existing teeszone_*_report.md files)
├── .env
├── .env.example
├── .gitignore
└── README.md
```

---

## 3. Files Moved and Their New Locations

- `src/**` → `frontend/src/**`
- `public/assets/**`, `public/images/**`, `public/videos/**`, `public/.htaccess`, `public/favicon.png`, `public/favicon.svg`, `public/icons.svg`, `public/robots.txt`, `public/sitemap.xml` → `frontend/public/...`
- `index.html`, `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `tailwind.config.ts`, `postcss.config.js`, `.oxlintrc.json`, `node_modules/`, `dist/` → `frontend/...`
- `public/api/**` → `backend/api/**`
- `public/uploads/**` → `backend/uploads/**`
- `database/production_cms_seed.sql` → `backend/database/seeds/production_cms_seed.sql`
- `scripts/**` → `backend/scripts/**`
- `teeszone_*_report.md` (9 root report files) → `docs/reports/`

---

## 4. Files Modified

- `frontend/vite.config.ts` — Updated `loadEnv` and `envDir` to read `.env` from the repository root (`..`), and added `/uploads` proxy alongside `/api`.
- `frontend/package.json` — Updated `dev` and `dev:local-php` scripts to `node ../backend/scripts/dev-with-php.mjs`.
- `.gitignore` — Updated ignored paths for `frontend/node_modules`, `frontend/dist`, `backend/api/config/config.local.php`, and `backend/api/config/.allow_initial_setup`.
- `.env.example` — Updated comments and placeholder documentation for root `.env` usage with separated `frontend/` and `backend/`.
- `README.md` — Replaced with full local development and separation guide.
- `backend/scripts/dev-with-php.mjs` — Updated PHP docroot to `backend/` and Vite working directory/binary to `frontend/`.
- `backend/scripts/index-website-media.php` — Updated `$root = dirname(__DIR__, 2)` and paths to `backend/api/...`, `frontend/public/...`, and `backend/scripts/s3-migration-manifest.json`.
- `backend/scripts/seed-all-cms-and-products.mjs` — Updated paths to `frontend/src/data/...`, `backend/scripts/...`, `backend/api/...`, and added `cwd: root` to `execFileSync`.
- `backend/scripts/seed-gallery-and-reviews.php` — Updated `$root = dirname(__DIR__, 2)` and `backend/api/...` requires.
- `backend/scripts/crop-why-choose.cjs`, `make-process-icons-transparent.cjs`, `optimize-reviews.js`, `process-sector-images.cjs` — Updated output/source paths to `frontend/public/...` and `frontend/src/...`.

---

## 5. Frontend Separation Details

- All public pages (`Home`, `About`, `Products`, `Gallery`, `Contact`, `CategoryPage`, `CorporateCategoryPage`, `BlankCategoryPage`, `SchoolCategoryPage`, `PromotionalEventsCategoryPage`, `SportsAcademicsCategoryPage`, `SchoolUniformsPage`, `SchoolUniformEnquiryPage`, `ProductEnquiryPage`), shared components, hooks, styles, data, and static assets are now grouped under `frontend/`.
- No visual design, typography, colors, layout, animations, or routes were altered.
- `frontend/public/.htaccess` continues to exclude `/api` from SPA fallback rewrites.

---

## 6. Backend Separation Details

- All PHP API endpoints, shared libraries (`backend/api/lib/`), config (`backend/api/config/`), SQL schemas (`backend/api/sql/`), seeds (`backend/database/seeds/`), scripts (`backend/scripts/`), and local upload fallback (`backend/uploads/`) are consolidated under `backend/`.
- `backend/api/sql/` was intentionally kept inside `backend/api/` so `bootstrapV2.php` and `productEnquiryDb.php` (`__DIR__ . '/../sql/...'`) continue to work both locally and when `backend/api/` is deployed to `public_html/api/` on cPanel.

---

## 7. Admin Dashboard Separation Details

- The Admin Dashboard (`/admin/login`, `/admin/register`, `/admin/dashboard/*`) shares a single React + Vite build, router (`frontend/src/app/router.tsx`), Tailwind theme, CMS blueprints, and `/api` session cookie flow with the public website.
- Per project guidelines, no duplicate React application was created. Instead, the Admin Dashboard is preserved at `frontend/src/pages/Admin/` (with `adminV2Service.ts`, `adminApiService.ts`, `adminDashboard.ts`, `adminEnquiry.ts`) and documented as a distinct logical layer in `admin-dashboard/README.md` and `backend/api/admin/`.

---

## 8. Dependency and Import Path Changes

- Internal `@/*` TypeScript/Vite aliases inside `frontend/src/` remain `@/* -> ./src/*` because `tsconfig.app.json`, `vite.config.ts`, and `src/` moved together into `frontend/`.
- Cross-layer paths in `frontend/package.json`, `frontend/vite.config.ts`, and `backend/scripts/*` were updated to reference `../backend/...` and `../../frontend/...` relative to their new locations.

---

## 9. API Routing Changes

- No API endpoint URLs changed; all frontend services continue calling `/api/...` and `/api/admin/...`.
- `frontend/vite.config.ts` continues proxying `/api` (and now `/uploads`) to `API_PROXY_TARGET` (default `https://teeszone.in`, or `http://127.0.0.1:8000` when running the local PHP server).

---

## 10. Environment Configuration Changes

- `.env` and `.env.example` remain at the repository root (outside `frontend/` and `frontend/public/`) so secrets are never placed in frontend-served folders.
- `frontend/vite.config.ts` uses `envDir: path.resolve(__dirname, '..')` so Vite loads `VITE_*` and `API_PROXY_TARGET` from the root `.env`.

---

## 11. MySQL Configuration Preservation

- Separation between the three databases is preserved intact:
  1. Website CMS & School Enquiries DB (`db` in `backend/api/config/config.local.php`)
  2. Product Enquiries DB (`product_enquiry_db` / `teeszone_product_enquiries`)
  3. Existing e-commerce database (untouched)
- No schemas, credentials, or production records were modified.

---

## 12. AWS S3 and CloudFront Integration Preservation

- `backend/api/lib/s3Client.php` and `backend/api/admin/media.php` remain unchanged in behaviour.
- Bucket (`teeszone-website-images-2026`), region (`ap-southeast-2`), and CloudFront distribution (`https://d1lymt5blgmc4h.cloudfront.net`) are preserved.
- Local fallback uploads in `backend/uploads/media/` remain compatible with `dirname(__DIR__, 2) . '/uploads/media/'` in `media.php`.

---

## 13. Shared Components Intentionally Remaining Shared

- `frontend/src/app/router.tsx` (lazy-loads both public and admin routes)
- `frontend/src/components/common/CountUpNumber.tsx` (used by both public pages and `DashboardOverview.tsx`)
- `frontend/src/data/products.ts`, `cmsBlueprints.ts`, `productEnquiryConfigs.ts`, `navigation.ts`
- `frontend/src/hooks/useCmsContent.ts` (`clearCmsCache` used by `WebsiteContentManager.tsx`)
- `frontend/src/lib/apiResponse.ts` (shared `fetchApiJson` / CSRF / `UnauthorizedError` handling)

---

## 14. Incomplete Tasks or Risks

- **Build & Runtime Tests Not Executed (Per Instructions):** `npm run build`, `npm run lint`, `npm run dev`, and live PHP/MySQL runtime tests were intentionally skipped per task restrictions.
- **Asset Extraction Scripts:** Legacy one-off asset scripts (`crop-why-choose.cjs`, `extract-assets.cjs`, `make-process-icons-transparent.cjs`, `process-sector-images.cjs`) contain hardcoded local user upload paths from their original creation; only their output directory paths (`frontend/public/...`) were updated.
- **`backend/api/config/config.local.php`:** If present locally, verify it remains untracked by Git under the updated `.gitignore` rule `backend/api/config/config.local.php`.

---

## 15. Exact Instructions to Run the Project Locally

See root [`README.md`](../../README.md) for full details:

1. **Frontend only (proxied to live/configured `API_PROXY_TARGET`):**
   ```bash
   cd frontend
   npm run dev:vite
   ```
2. **Frontend + Local PHP Backend:**
   ```bash
   cd frontend
   npm run dev
   ```
   (Or start PHP manually from repo root: `php -S 127.0.0.1:8000 -t backend` and set `API_PROXY_TARGET="http://127.0.0.1:8000"` in `.env`.)

---

## 16. Commands to Manually Test Frontend, Backend, and Admin Dashboard

```bash
# 1. Frontend type-check, lint, and production build
cd frontend
npm run lint
npm run build

# 2. PHP syntax check across backend/api (PowerShell)
Get-ChildItem -Recurse backend\api -Filter *.php | ForEach-Object { php -l $_.FullName }

# 3. Start local PHP + Vite and verify endpoints
cd frontend
npm run dev
# Then test in browser:
# - Public site: http://localhost:5173/
# - Public bootstrap API: http://localhost:5173/api/public/bootstrap.php
# - Admin login: http://localhost:5173/admin/login
```

---

## 17. Recommended Next Steps Before GitHub Push and cPanel Deployment

1. Run `cd frontend && npm run lint && npm run build` to verify TypeScript compilation and Vite bundling succeed cleanly.
2. Run `cd frontend && npm run dev` and smoke-test public routes, enquiry submission, `/admin/login`, CMS preview/publish, and media upload.
3. Run `git status` and review all moved/modified files to confirm `.env` and `backend/api/config/config.local.php` are **not** staged.
4. Commit and push to GitHub when satisfied.
5. On cPanel deployment, upload `frontend/dist/*` to `public_html/` and `backend/api/*` to `public_html/api/`.
