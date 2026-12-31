import { fetchApiJson, type ApiJsonBase } from '@/lib/apiResponse';
import type {
  AdminProductCategory,
  AdminProductRecord,
  AdminUserRecord,
  AuditLogRecord,
  ClientReviewRecord,
  CmsRevisionRecord,
  CmsSectionRecord,
  EmailTemplateRecord,
  EnquiryCategory,
  EnquiryNoteRecord,
  FormConfigRecord,
  GalleryItemRecord,
  MediaAssetRecord,
  SmtpStatusInfo,
  TeamMemberSummary,
  UnifiedEmailLog,
  UnifiedEnquiryRecord,
  UnifiedEnquiryStats,
  UnifiedEnquiryStatus,
} from '@/types/adminDashboard';

const API_BASE = '/api/admin';
let csrfTokenCache = '';

export function setV2CsrfToken(token: string) {
  if (token) csrfTokenCache = token;
}

async function v2Request<T extends ApiJsonBase>(
  path: string,
  options: RequestInit & { requireCsrf?: boolean } = {}
): Promise<T> {
  const { requireCsrf = false, headers: customHeaders, ...rest } = options;
  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(customHeaders as Record<string, string> | undefined),
  };

  if (rest.body && !(rest.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  if (requireCsrf && csrfTokenCache) {
    headers['X-CSRF-Token'] = csrfTokenCache;
  }

  return fetchApiJson<T>(
    `${API_BASE}${path}`,
    {
      ...rest,
      credentials: 'include',
      headers,
    },
    (token) => {
      csrfTokenCache = token;
    }
  );
}

// --- Unified Enquiries ---
export interface UnifiedEnquiryFilters {
  category: EnquiryCategory;
  status: string;
  assignedTo: string;
  search: string;
  dateFrom: string;
  dateTo: string;
  followUp: string;
  sort: 'newest' | 'oldest';
  page: number;
  perPage: number;
}

export async function fetchUnifiedEnquiries(filters: UnifiedEnquiryFilters) {
  const params = new URLSearchParams();
  if (filters.category && filters.category !== 'all') params.set('category', filters.category);
  if (filters.status) params.set('status', filters.status);
  if (filters.assignedTo) params.set('assignedTo', filters.assignedTo);
  if (filters.search.trim()) params.set('search', filters.search.trim());
  if (filters.dateFrom) params.set('dateFrom', filters.dateFrom);
  if (filters.dateTo) params.set('dateTo', filters.dateTo);
  if (filters.followUp) params.set('followUp', filters.followUp);
  params.set('sort', filters.sort);
  params.set('page', String(filters.page));
  params.set('perPage', String(filters.perPage));

  return v2Request<
    {
      stats: UnifiedEnquiryStats;
      categoryBreakdown: { category: string; count: number }[];
      monthlyTrend: { month: string; count: number }[];
      pendingFollowUps: Partial<UnifiedEnquiryRecord>[];
      teamMembers: TeamMemberSummary[];
      pagination: { page: number; perPage: number; totalFiltered: number; totalPages: number };
      enquiries: UnifiedEnquiryRecord[];
    } & ApiJsonBase
  >(`/enquiries/list.php?${params.toString()}`, { method: 'GET' });
}

export async function viewUnifiedEnquiry(id: number) {
  return v2Request<
    {
      enquiry: UnifiedEnquiryRecord;
      notes: EnquiryNoteRecord[];
      emailLogs: UnifiedEmailLog[];
    } & ApiJsonBase
  >(`/enquiries/view.php?id=${id}`, { method: 'GET' });
}

export async function updateUnifiedEnquiry(payload: {
  id: number;
  status?: UnifiedEnquiryStatus;
  assignedTo?: number | null;
  followUpDate?: string | null;
  note?: string;
}) {
  return v2Request<{ enquiry: UnifiedEnquiryRecord; message: string } & ApiJsonBase>(
    '/enquiries/update.php',
    {
      method: 'POST',
      requireCsrf: true,
      body: JSON.stringify(payload),
    }
  );
}

export async function bulkUpdateEnquiries(ids: number[], status: UnifiedEnquiryStatus) {
  return v2Request<{ message: string } & ApiJsonBase>('/enquiries/bulk-update.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ ids, status }),
  });
}

export async function deleteUnifiedEnquiry(id: number) {
  return v2Request<{ message: string } & ApiJsonBase>('/enquiries/delete.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ id }),
  });
}

export function getUnifiedExportUrl(format: 'csv' | 'xlsx', category: EnquiryCategory, status: string) {
  const params = new URLSearchParams({ format });
  if (category && category !== 'all') params.set('category', category);
  if (status) params.set('status', status);
  return `${API_BASE}/enquiries/export.php?${params.toString()}`;
}

// --- CMS Content ---
export async function fetchCmsSections(pageKey?: string) {
  const qs = pageKey ? `?pageKey=${encodeURIComponent(pageKey)}` : '';
  return v2Request<{ sections: CmsSectionRecord[] } & ApiJsonBase>(`/content.php${qs}`, {
    method: 'GET',
  });
}

export async function fetchCmsRevisions(sectionId: number) {
  return v2Request<{ revisions: CmsRevisionRecord[] } & ApiJsonBase>(
    `/content.php?revisionsFor=${sectionId}`,
    { method: 'GET' }
  );
}

export async function saveCmsSection(payload: {
  action: 'save_draft' | 'publish';
  pageKey: string;
  sectionKey: string;
  title: string;
  content: Record<string, unknown>;
  isEnabled: boolean;
  sortOrder?: number;
}) {
  return v2Request<{ message: string } & ApiJsonBase>('/content.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify(payload),
  });
}

export async function toggleCmsSection(id: number, isEnabled: boolean) {
  return v2Request<{ message: string } & ApiJsonBase>('/content.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'toggle', id, isEnabled }),
  });
}

export async function reorderCmsSections(orderedIds: number[]) {
  return v2Request<{ message: string } & ApiJsonBase>('/content.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'reorder', orderedIds }),
  });
}

export async function restoreCmsRevision(revisionId: number) {
  return v2Request<{ message: string } & ApiJsonBase>('/content.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'restore_revision', revisionId }),
  });
}

// --- Media Library ---
export async function fetchMediaAssets(folder?: string, search?: string) {
  const params = new URLSearchParams();
  if (folder && folder !== 'all') params.set('folder', folder);
  if (search?.trim()) params.set('search', search.trim());
  const qs = params.toString() ? `?${params.toString()}` : '';
  return v2Request<{ assets: MediaAssetRecord[]; folders: string[] } & ApiJsonBase>(
    `/media.php${qs}`,
    { method: 'GET' }
  );
}

export async function uploadMediaAsset(formData: FormData) {
  return v2Request<{ url: string; id?: number; message: string } & ApiJsonBase>('/media.php', {
    method: 'POST',
    requireCsrf: true,
    body: formData,
  });
}

export async function updateMediaAsset(payload: {
  id: number;
  title: string;
  altText: string;
  folder: string;
}) {
  return v2Request<{ message: string } & ApiJsonBase>('/media.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'update', ...payload }),
  });
}

export async function deleteMediaAsset(id: number) {
  return v2Request<{ message: string } & ApiJsonBase>('/media.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'delete', id }),
  });
}

export async function deleteMediaByUrl(url: string) {
  return v2Request<{ message: string; deletedS3: boolean; shared: boolean; references?: string[] } & ApiJsonBase>('/media.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'delete_by_url', url }),
  });
}

// --- Products ---
export async function fetchAdminProducts() {
  return v2Request<
    { products: AdminProductRecord[]; categories: AdminProductCategory[] } & ApiJsonBase
  >('/products.php', { method: 'GET' });
}

export async function saveAdminProduct(payload: Record<string, unknown>) {
  return v2Request<{ message: string; id?: number } & ApiJsonBase>('/products.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'save_product', ...payload }),
  });
}

export async function deleteAdminProduct(id: number) {
  return v2Request<{ message: string } & ApiJsonBase>('/products.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'delete_product', id }),
  });
}

export async function saveProductCategory(payload: Record<string, unknown>) {
  return v2Request<{ message: string } & ApiJsonBase>('/products.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'save_category', ...payload }),
  });
}

// --- Gallery & Reviews ---
export async function fetchAdminGallery() {
  return v2Request<
    {
      categories: { id: number; slug: string; name: string; sort_order: number; is_visible?: boolean | number }[];
      items: GalleryItemRecord[];
      reviews: ClientReviewRecord[];
    } & ApiJsonBase
  >('/gallery.php', { method: 'GET' });
}

export async function saveGalleryCategory(payload: {
  id?: number;
  name: string;
  slug?: string;
  sortOrder?: number;
  isVisible?: boolean;
}) {
  return v2Request<{ message: string } & ApiJsonBase>('/gallery.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'save_category', ...payload }),
  });
}

export async function deleteGalleryCategory(id: number) {
  return v2Request<{ message: string } & ApiJsonBase>('/gallery.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'delete_category', id }),
  });
}

export async function reorderGalleryItems(orderedIds: number[]) {
  return v2Request<{ message: string } & ApiJsonBase>('/gallery.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'reorder_items', orderedIds }),
  });
}

export async function saveGalleryItem(payload: Record<string, unknown>) {
  return v2Request<{ message: string } & ApiJsonBase>('/gallery.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'save_item', ...payload }),
  });
}

export async function deleteGalleryItem(id: number) {
  return v2Request<{ message: string } & ApiJsonBase>('/gallery.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'delete_item', id }),
  });
}

export async function saveClientReview(payload: Record<string, unknown>) {
  return v2Request<{ message: string } & ApiJsonBase>('/gallery.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'save_review', ...payload }),
  });
}

export async function deleteClientReview(id: number) {
  return v2Request<{ message: string } & ApiJsonBase>('/gallery.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'delete_review', id }),
  });
}

// --- Forms ---
export async function fetchFormConfigs() {
  return v2Request<{ forms: FormConfigRecord[] } & ApiJsonBase>('/forms.php', { method: 'GET' });
}

export async function saveFormConfig(payload: {
  action?: 'save_draft' | 'publish';
  formKey: string;
  formName: string;
  pagePath: string;
  description: string;
  confirmationMessage: string;
  notifyEmails: string;
  fields: unknown[];
  isActive: boolean;
}) {
  return v2Request<{ message: string; version?: number } & ApiJsonBase>('/forms.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify(payload),
  });
}

export async function fetchFormRevisions(formKey: string) {
  return v2Request<{
    revisions: {
      id: number;
      form_key: string;
      version: number;
      fields: FormConfigRecord['fields'];
      action: string;
      created_by_name: string;
      created_at: string;
    }[];
  } & ApiJsonBase>(`/forms.php?revisionsFor=${encodeURIComponent(formKey)}`);
}

export interface AnalyticsDashboardResponse extends ApiJsonBase {
  range: { from: string; to: string; key: string };
  overview: {
    totalEnquiries: number;
    newEnquiries: number;
    contactedEnquiries: number;
    quotationsSent: number;
    completedEnquiries: number;
    totalVisitors: number;
    uniqueVisitors: number;
    avgSessionDuration: number;
    totalPageViews: number;
  };
  enquiriesByYear: { label: string; count: number }[];
  enquiriesByMonth: { label: string; count: number }[];
  enquiriesByDay: { label: string; count: number }[];
  enquiriesByCategory: { category: string; count: number }[];
  enquiriesByStatus: { status: string; count: number }[];
  trafficByDay: { label: string; page_views: number; visitors: number }[];
  topPages: { page_path: string; views: number; unique_visitors: number }[];
  deviceBreakdown: { device_category: string; sessions: number }[];
}

export async function fetchAdminAnalytics(
  range: string,
  dateFrom?: string,
  dateTo?: string
): Promise<AnalyticsDashboardResponse> {
  const params = new URLSearchParams({ range });
  if (dateFrom) params.set('dateFrom', dateFrom);
  if (dateTo) params.set('dateTo', dateTo);
  return v2Request<AnalyticsDashboardResponse>(`/analytics.php?${params.toString()}`);
}

// --- Notifications ---
export async function fetchNotificationsConfig() {
  return v2Request<
    {
      smtpStatus: SmtpStatusInfo;
      templates: EmailTemplateRecord[];
      logs: UnifiedEmailLog[];
    } & ApiJsonBase
  >('/notifications.php', { method: 'GET' });
}

export async function saveEmailTemplate(payload: {
  templateKey: string;
  category: string;
  recipientType: 'admin' | 'customer';
  subject: string;
  bodyHtml: string;
  isEnabled: boolean;
}) {
  return v2Request<{ message: string } & ApiJsonBase>('/notifications.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'save_template', ...payload }),
  });
}

export async function sendTestEmail(to: string) {
  return v2Request<{ message: string } & ApiJsonBase>('/notifications.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'send_test', to }),
  });
}

// --- Users & Audit Logs ---
export async function fetchAdminUsers() {
  return v2Request<{ users: AdminUserRecord[]; auditLogs: AuditLogRecord[] } & ApiJsonBase>(
    '/users.php',
    { method: 'GET' }
  );
}

export async function createAdminUser(payload: {
  name: string;
  email: string;
  password: string;
  role: string;
}) {
  return v2Request<{ message: string } & ApiJsonBase>('/users.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'create_user', ...payload }),
  });
}

export async function updateAdminUser(payload: {
  id: number;
  name?: string;
  role: string;
  isActive: boolean;
  newPassword?: string;
}) {
  return v2Request<{ message: string } & ApiJsonBase>('/users.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ action: 'update_user', ...payload }),
  });
}

// --- Settings & SEO ---
export async function fetchSiteSettings() {
  return v2Request<{ settings: Record<string, string> } & ApiJsonBase>('/settings.php', {
    method: 'GET',
  });
}

export async function saveSiteSettings(group: string, settings: Record<string, string>) {
  return v2Request<{ message: string } & ApiJsonBase>('/settings.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ group, settings }),
  });
}
