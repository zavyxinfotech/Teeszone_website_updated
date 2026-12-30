# TeesZone Admin Dashboard (Logical Module)

## Architecture Decision

The TeesZone Admin Dashboard (`/admin/login`, `/admin/register`, `/admin/dashboard/*`) is **intentionally hosted within the single React + Vite application in `frontend/`** rather than as a separate duplicate React build.

Why:
- Shares React Router (`frontend/src/app/router.tsx`), Tailwind CSS theme (`frontend/tailwind.config.ts`), TypeScript configuration, and shared UI components (`CountUpNumber`, etc.).
- Shares CMS blueprints (`frontend/src/data/cmsBlueprints.ts`), product catalog definitions (`frontend/src/data/products.ts`), enquiry form configs (`frontend/src/data/productEnquiryConfigs.ts`), and `useCmsContent` cache invalidation (`clearCmsCache`).
- Shares the same `/api` origin and PHP session cookie (`PHPSESSID`) + CSRF token flow with zero cross-origin auth complexity.

## Admin Dashboard File Inventory

### Pages & Layout (`frontend/src/pages/Admin/`)
- `AdminLoginPage.tsx` — Admin authentication page
- `AdminRegisterPage.tsx` — One-time initial superadmin setup page
- `AdminDashboardPage.tsx` — Main authenticated shell & module router
- `components/AdminLayout.tsx` — Sidebar navigation, role-aware menu, session bar
- `components/EnquiryTrendChart.tsx` — Enquiry analytics chart

### Admin Modules (`frontend/src/pages/Admin/modules/`)
- `DashboardOverview.tsx` — KPI overview & quick stats
- `EnquiryManagement.tsx` — Unified enquiry inbox, filtering, status updates, notes, XLSX export
- `WebsiteContentManager.tsx` — CMS section editor with Draft, Publish, Preview, and Revision History
- `ProductManagement.tsx` — Product catalog & category management
- `ProductImagesManager.tsx` — Product image assignment & replacement
- `GalleryManagement.tsx` — Gallery items & client reviews management
- `MediaLibrary.tsx` — S3/CloudFront & local WebP media upload/replace/delete
- `FormManagement.tsx` — Enquiry form configuration
- `NotificationsManagement.tsx` — Email templates, SMTP status, and email logs
- `ReportsAnalytics.tsx` — First-party analytics & conversion reports
- `UserManagement.tsx` — Admin user accounts, RBAC roles, and audit logs
- `WebsiteSettings.tsx` — Global site settings (contact, WhatsApp, metadata)

### Services & Types
- `frontend/src/services/adminV2Service.ts`
- `frontend/src/services/adminApiService.ts`
- `frontend/src/types/adminDashboard.ts`
- `frontend/src/types/adminEnquiry.ts`

### Backend Admin APIs (`backend/api/admin/`)
- `login.php`, `logout.php`, `session.php`, `initial-setup.php`, `change-password.php`
- `content.php`, `products.php`, `gallery.php`, `media.php`, `forms.php`
- `notifications.php`, `analytics.php`, `users.php`, `settings.php`
- `enquiries/list.php`, `view.php`, `update.php`, `bulk-update.php`, `delete.php`, `export.php`
