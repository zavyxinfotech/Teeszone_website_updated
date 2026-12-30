# TeesZone PHP Backend

PHP 8.1+ backend for the TeesZone website, CMS, enquiry workflows, analytics, and AWS S3 media management.

## Directory Layout

- `api/admin/` — Authenticated Admin Dashboard endpoints (login, session, CMS content, products, gallery, media, enquiries, users, settings, notifications, analytics).
- `api/public/` — Public bootstrap endpoint (`bootstrap.php`) serving published CMS sections, products, gallery items, reviews, and site settings.
- `api/config/` — Database (`database.php`), mail (`mail.php`), example config (`config.example.php`), and local config (`config.local.php`, gitignored).
- `api/lib/` — Shared PHP libraries (`auth.php`, `rbac.php`, `http.php`, `rateLimit.php`, `audit.php`, `bootstrapV2.php`, `productEnquiryDb.php`, `productEnquiryHandler.php`, `enquiriesQuery.php`, `imageWebp.php`, `s3Client.php`, `SmtpMailer.php`, `XlsxWriter.php`).
- `api/sql/` — Canonical SQL schemas (`schema.sql`, `schema_v2.sql`, `schema_product_enquiries.sql`).
- `api/*-enquiries/`, `api/enquiries/`, `api/analytics/` — Public enquiry submission and first-party analytics endpoints.
- `database/seeds/` — Production CMS seed SQL (`production_cms_seed.sql`).
- `database/schema/` — Reference pointer to `backend/api/sql/`.
- `database/migrations/` — Reserved for future incremental SQL migrations.
- `scripts/` — CLI utilities for local dev (`dev-with-php.mjs`), media indexing/S3 migration (`index-website-media.php`), seeding, and asset optimization.
- `uploads/` — Local fallback media upload directory (`/uploads/media/...`) when `aws.use_s3` is `false`.
- `storage/` — Reserved for backend logs and temporary runtime storage.

## Local Server

Run from the repository root:

```bash
php -S 127.0.0.1:8000 -t backend
```

## cPanel Deployment Note

On cPanel, upload `frontend/dist/*` to `public_html/` and `backend/api/*` to `public_html/api/`, keeping `public_html/api/config/config.local.php` configured with production cPanel MySQL, SMTP, and AWS S3 credentials.
