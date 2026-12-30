# TeesZone – Product Enquiry Database Integration Report

## 1. Database Integration Architecture
All product enquiry form submissions and Admin Dashboard → Enquiry Management operations are now connected exclusively to the dedicated `teeszone_product_enquiries` MySQL database via `getProductEnquiryDbConnection()` in `public/api/config/database.php`:

- **Dedicated Product Enquiry Database (`product_enquiry_db`):**
  - Production cPanel target: `teeszone_product_enquiries` (user: `teeszone_admin`, password configured securely in server-side `config.local.php` or `TEESZONE_PRODUCT_ENQUIRY_DB_*` environment variables).
  - Local development target: `teeszone_product_enquiries` on `127.0.0.1:3306` in `public/api/config/config.local.php` (gitignored).
- **Isolation Guarantees:**
  - `teeszone_ecom` (`getDbConnection()`) continues to serve only CMS, media, products, gallery, analytics, admin users, sessions, and audit logs — it is no longer used for product enquiry storage.
  - `teeszone_school_uniforms_enquiries` (`public/api/school-enquiries/*`) remains completely untouched; legacy sync/update/delete bridges between `enquiries` and `school_uniform_enquiries` were removed from `admin/enquiries/*` so historical school uniform data is never modified or deleted.

## 2. Schema & Stored Fields
Safe SQL migration added in `public/api/sql/schema_product_enquiries.sql` and auto-verified at runtime by `ensureProductEnquirySchema(PDO $pdo)` in `public/api/lib/productEnquiryDb.php`:

- **`enquiries` table** (`CREATE TABLE IF NOT EXISTS` + safe `SHOW COLUMNS` `ALTER TABLE` migration):
  - `customer_name`, `organization_name` (company), `email`, `phone`, `category` (product category), `product_name`, `quantity`, `details_json` (customisation details), `message`, `enquiry_type`, `requirement_type`, `city_district`, `preferred_contact`, `status`, `assigned_to`, `follow_up_date`, `source_page`, `submission_token`, `created_at` (submission timestamp), `updated_at`.
- **Supporting tables:** `enquiry_notes` (admin notes & status history), `unified_email_logs` (admin & customer SMTP logs), and `api_rate_limits` (anti-spam rate limiting).

## 3. Connected Frontend Forms & API Endpoints
- **Product Category Enquiry Forms** (`src/pages/ProductEnquiry/ProductEnquiryPage.tsx`, `src/data/productEnquiryConfigs.ts`, `src/services/productEnquiryService.ts`):
  - Corporate Polo T-Shirts (`/corporate-polo-enquiry` → `/api/corporate-polo-enquiries/create.php`)
  - Custom Corporate Uniforms (`/corporate-uniform-enquiry` → `/api/corporate-uniform-enquiries/create.php`)
  - Black Apparel Wholesale (`/black-apparel-enquiry` → `/api/black-apparel-enquiries/create.php`)
  - Promotional & Event T-Shirts (`/promotional-tshirt-enquiry` → `/api/promotional-tshirt-enquiries/create.php`)
  - Sportswear (`/sportswear-enquiry` → `/api/sportswear-enquiries/create.php`)
  - All 5 route through `public/api/lib/productEnquiryHandler.php` → `getProductEnquiryDbConnection()`.
- **Contact & Quick Quote Forms** (`src/pages/Contact/components/ContactForm.tsx`, `src/app/App.tsx`, `src/services/unifiedEnquiryService.ts`):
  - Route through `public/api/enquiries/create.php` → `getProductEnquiryDbConnection()`.
- **Admin Dashboard → Enquiry Management** (`src/pages/Admin/modules/EnquiryManagement.tsx`, `src/types/adminDashboard.ts`):
  - Connected via `public/api/admin/enquiries/list.php`, `view.php`, `update.php`, `bulk-update.php`, `delete.php`, `export.php`, and `public/api/admin/analytics.php`.
  - Admin authentication, RBAC permissions, audit logging, and `admin_users` assignee name lookups remain on `getDbConnection()` (resolved in PHP without cross-database SQL `JOIN`s).

## 4. Created & Modified Files
- **Created:**
  - `public/api/sql/schema_product_enquiries.sql`
  - `public/api/lib/productEnquiryDb.php`
  - `teeszone_product_enquiry_database_integration_report.md`
- **Modified:**
  - `public/api/config/database.php`
  - `public/api/config/config.example.php`
  - `public/api/config/config.local.php` (gitignored)
  - `public/api/lib/productEnquiryHandler.php`
  - `public/api/enquiries/create.php`
  - `public/api/admin/enquiries/list.php`
  - `public/api/admin/enquiries/view.php`
  - `public/api/admin/enquiries/update.php`
  - `public/api/admin/enquiries/bulk-update.php`
  - `public/api/admin/enquiries/delete.php`
  - `public/api/admin/enquiries/export.php`
  - `public/api/admin/analytics.php`
  - `src/types/adminDashboard.ts`
  - `src/pages/Admin/modules/EnquiryManagement.tsx`

## 5. Verification & Test Results
- **PHP Syntax Check (`C:\wamp64\bin\php\php8.2.29\php.exe -l`):** `51` PHP files checked under `public/api/`, `0` errors.
- **Lint (`npm run lint`):** Exited `0` (`57` warnings, `0` errors).
- **Production Build (`npm run build`):** Exited `0` (`tsc -b && vite build` completed in `4.98s`).
- **Endpoint Validation & DB Routing Tests (via `http://127.0.0.1:8000`):**
  - `POST /api/corporate-polo-enquiries/create.php` with invalid payload returned `HTTP 422` with per-field validation errors.
  - `POST /api/corporate-polo-enquiries/create.php` and `POST /api/enquiries/create.php` with valid payloads routed to `getProductEnquiryDbConnection()` and returned structured `HTTP 503` (`DB_CONNECTION_ERROR`) because the local MySQL service (`wampmysqld64`) is currently stopped.
- **Live MySQL Insert & Admin UI CRUD:** Not executed locally because `wampmysqld64` is stopped (requires Windows Administrator privileges to start).

## 6. Outstanding cPanel & Local Configuration Requirements
1. **cPanel Production (`public_html/api/config/config.local.php`):**
   - Add the `'product_enquiry_db'` block (see `public/api/config/config.example.php`) with:
     - `'host' => 'localhost'`, `'port' => '3306'`, `'name' => 'teeszone_product_enquiries'`, `'user' => 'teeszone_admin'`, and the real `'pass'` for `teeszone_admin`.
   - Ensure `teeszone_admin` has `ALL PRIVILEGES` on `teeszone_product_enquiries` in cPanel MySQL Databases.
   - Optionally import `public/api/sql/schema_product_enquiries.sql` into `teeszone_product_enquiries` via phpMyAdmin (or let `ensureProductEnquirySchema()` create missing tables/columns safely on first request).
2. **Local Development:**
   - Start WampServer (`wampmysqld64`) and create local database `teeszone_product_enquiries` (or import `public/api/sql/schema_product_enquiries.sql`) to test live submissions and Admin Dashboard → Enquiry Management locally.
