# TeesZone cPanel Deployment Guide

1. **Build Frontend Locally:**
   ```bash
   cd frontend
   npm run build
   ```
   Upload the contents of `frontend/dist/` to `public_html/` on cPanel.

2. **Deploy PHP Backend:**
   Upload `backend/api/` to `public_html/api/` on cPanel.
   - Ensure `public_html/api/config/config.local.php` exists on the server with real cPanel MySQL, SMTP, security, and AWS S3 credentials (never commit `config.local.php`).
   - Preserve `public_html/.htaccess` (from `frontend/public/.htaccess`) so `/api/*` requests are never intercepted by the React SPA fallback.

3. **Databases:**
   - Do not merge `db` (CMS/School Enquiries), `product_enquiry_db` (`teeszone_product_enquiries`), or the existing e-commerce database.
   - Keep production records and S3 objects untouched.
