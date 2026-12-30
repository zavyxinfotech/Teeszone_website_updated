# Database Schemas

The canonical MySQL schema files are kept in `backend/api/sql/` so that `backend/api/` remains self-contained when deployed to `public_html/api/` on cPanel (where `bootstrapV2.php` and `productEnquiryDb.php` load them via `__DIR__ . '/../sql/...'`):

- `backend/api/sql/schema.sql` — Base school enquiries & admin schema
- `backend/api/sql/schema_v2.sql` — CMS sections, revisions, products, gallery, reviews, media assets, audit logs, users, settings, and analytics
- `backend/api/sql/schema_product_enquiries.sql` — Dedicated `teeszone_product_enquiries` database schema
