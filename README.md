# TeesZone — Separated Full-Stack Project

Production apparel manufacturing website, CMS, enquiry management system, and PHP/MySQL/AWS S3 backend for **TeesZone Clothing Private Limited** (Tiruppur, Tamil Nadu, India).

## Project Structure

```text
Teeszone_website_updated-main/
├── frontend/          # Public TeesZone website + shared React/Vite/Tailwind build
├── backend/           # PHP APIs, MySQL schemas/seeds, local upload fallback, scripts
├── admin-dashboard/   # Logical Admin Dashboard & CMS layer documentation (hosted in frontend/src/pages/Admin)
├── docs/              # Architecture notes, deployment guides, and audit/separation reports
├── .env               # Local environment variables (gitignored)
├── .env.example       # Placeholder environment template
└── .gitignore
```

> **Note on Admin Dashboard architecture:** The Admin Dashboard (`/admin/login`, `/admin/register`, `/admin/dashboard/*`) shares the single React/Vite application in `frontend/` so that routing, Tailwind styles, CMS blueprints, product data, and session handling remain unified without duplicating builds. See [`admin-dashboard/README.md`](./admin-dashboard/README.md).

---

## Local Development Instructions

### 1. Environment Setup

Copy `.env.example` to `.env` in the repository root if not already present, and configure `backend/api/config/config.local.php` from `backend/api/config/config.example.php`.

**Never commit `.env`, `backend/api/config/config.local.php`, or real credentials.**

---

### 2. Frontend (React + Vite + TypeScript)

- **Required Node.js version:** Node.js `>= 20.x` (with npm `>= 10.x`)
- **Install dependencies:**
  ```bash
  cd frontend
  npm install
  ```
- **Start the Vite frontend only** (proxies `/api` and `/uploads` to `API_PROXY_TARGET` from root `.env`, defaulting to `https://teeszone.in`):
  ```bash
  cd frontend
  npm run dev:vite
  ```
- **Start Frontend + Local PHP Backend together** (auto-starts PHP on `127.0.0.1:8000` with docroot `backend/`):
  ```bash
  cd frontend
  npm run dev
  ```
- **Local URL:** `http://localhost:5173`

---

### 3. PHP Backend

- **Required PHP version:** PHP `>= 8.1` (tested with PHP `8.2.x`)
- **Required PHP extensions:**
  - `pdo_mysql` (MySQL connections)
  - `curl` (AWS S3 Signature V4 requests)
  - `openssl` (HTTPS/TLS, HMAC-SHA256 signing, SMTP TLS/SSL)
  - `gd` (WebP conversion and image resizing in `backend/api/lib/imageWebp.php`)
  - `mbstring` & `json`
- **Start the PHP server manually:**
  ```bash
  php -S 127.0.0.1:8000 -t backend
  ```
- **How the API proxy connects:**
  `frontend/vite.config.ts` reads `API_PROXY_TARGET` from the root `.env` file and proxies `/api/*` and `/uploads/*` requests to `http://127.0.0.1:8000` (when running `npm run dev` or when `API_PROXY_TARGET="http://127.0.0.1:8000"`).
- **Verify API connectivity:**
  With the PHP server running, open or curl:
  - `http://127.0.0.1:8000/api/public/bootstrap.php`
  - Or via Vite proxy: `http://localhost:5173/api/public/bootstrap.php`

---

### 4. Admin Dashboard

- **Local Admin URLs:**
  - Login: `http://localhost:5173/admin/login`
  - Initial setup (only when enabled via `backend/api/config/.allow_initial_setup`): `http://localhost:5173/admin/register`
  - Dashboard: `http://localhost:5173/admin/dashboard`
- **Authentication & PHP Sessions:**
  - Admin authentication uses PHP sessions (`PHPSESSID` cookie) with `credentials: 'include'` and CSRF tokens (`X-CSRF-Token`) issued by `backend/api/admin/login.php` and `backend/api/admin/session.php`.
  - In local HTTP development, `frontend/vite.config.ts` strips the `; Secure` cookie attribute on proxied responses so session cookies work on `http://localhost:5173`.
  - Role-based access control (RBAC) is enforced server-side in `backend/api/lib/rbac.php`.

---

### 5. MySQL Databases

TeesZone intentionally maintains **separate databases** (do not merge them):

1. **Website CMS & School Enquiries Database (`db` in `config.local.php`)**
   - Tables defined in `backend/api/sql/schema.sql` and `backend/api/sql/schema_v2.sql`
   - Seed data in `backend/database/seeds/production_cms_seed.sql`
2. **Product Enquiries Database (`product_enquiry_db` in `config.local.php`)**
   - Tables defined in `backend/api/sql/schema_product_enquiries.sql` (default DB name `teeszone_product_enquiries`)
3. **Existing E-Commerce Database**
   - Remains completely separate and untouched.

- **Connecting to Local MySQL (WAMP / XAMPP / Laragon / MySQL 8):**
  - Create both local databases in phpMyAdmin or MySQL CLI.
  - Import `backend/api/sql/schema.sql`, `backend/api/sql/schema_v2.sql`, and `backend/database/seeds/production_cms_seed.sql` into the CMS database.
  - Import `backend/api/sql/schema_product_enquiries.sql` into the Product Enquiries database.
  - Enter your local MySQL credentials in `backend/api/config/config.local.php` (copied from `config.example.php`).
- **Connecting to cPanel MySQL safely:**
  - cPanel MySQL **cannot** be accessed from `localhost` directly unless your local IP address is explicitly whitelisted in **cPanel → Remote MySQL®** and `host` is set to the cPanel server hostname/IP.
  - For normal local development, prefer a local MySQL instance or use `API_PROXY_TARGET="https://teeszone.in"` in `.env` so `/api` calls hit the live cPanel PHP backend over HTTPS.

---

### 6. AWS S3 & CloudFront Media

- **Backend Upload Flow:**
  - `backend/api/admin/media.php` converts uploaded images to WebP via `backend/api/lib/imageWebp.php` and uploads them to the private S3 bucket (`teeszone-website-images-2026`, region `ap-southeast-2`) using Signature V4 in `backend/api/lib/s3Client.php`.
  - When `aws.use_s3` is `false` in `config.local.php`, uploads fall back to local storage under `backend/uploads/media/` (served at `/uploads/media/`).
- **CloudFront Delivery:**
  - Uploaded S3 objects are served publicly via CloudFront (`https://d1lymt5blgmc4h.cloudfront.net/uploads/...`).
- **Security:**
  - AWS IAM credentials (`key`, `secret`) live **only** in `backend/api/config/config.local.php` (gitignored) or server environment variables (`TEESZONE_AWS_KEY`, `TEESZONE_AWS_SECRET`). Never place AWS keys or DB passwords in `frontend/` or `VITE_*` variables.
