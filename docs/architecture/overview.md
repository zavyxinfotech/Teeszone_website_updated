# TeesZone Architecture Overview

1. **Frontend (`frontend/`)**: React 19 + TypeScript + Vite 8 + Tailwind CSS 3 SPA serving all public pages and the lazy-loaded Admin Dashboard (`/admin/*`).
2. **Admin Dashboard (`admin-dashboard/` -> `frontend/src/pages/Admin/`)**: Logical CMS and operations layer sharing the single Vite build, routing, and `/api` session proxy.
3. **Backend (`backend/`)**: Procedural/modular PHP 8.1+ REST endpoints under `backend/api/`, connecting to:
   - **CMS & School Enquiries MySQL DB** (`db`)
   - **Product Enquiries MySQL DB** (`product_enquiry_db`)
   - **AWS S3 + CloudFront** (`s3Client.php` -> `teeszone-website-images-2026` -> `d1lymt5blgmc4h.cloudfront.net`)
   - **cPanel / SMTP Mailer** (`SmtpMailer.php`)
