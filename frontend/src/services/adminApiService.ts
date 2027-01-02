import { fetchApiJson, UnauthorizedError, type ApiJsonBase } from '@/lib/apiResponse';
import type {
  AdminSessionState,
  AdminUser,
  EmailLogRecord,
  EnquiryFilters,
  EnquiryPagination,
  EnquiryRecord,
  EnquiryStats,
  EnquiryStatus,
} from '@/types/adminEnquiry';

export { UnauthorizedError };

let cachedCsrfToken = '';

const API_BASE = '/api';

async function apiRequest<T extends ApiJsonBase>(
  path: string,
  options: RequestInit & { requireCsrf?: boolean } = {}
): Promise<T> {
  const { requireCsrf = false, headers: customHeaders, ...rest } = options;

  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(customHeaders as Record<string, string> | undefined),
  };

  if (rest.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  if (requireCsrf && cachedCsrfToken) {
    headers['X-CSRF-Token'] = cachedCsrfToken;
  }

  return fetchApiJson<T>(
    `${API_BASE}${path}`,
    {
      ...rest,
      credentials: 'include',
      headers,
    },
    (token) => {
      cachedCsrfToken = token;
    }
  );
}

let inflightSessionPromise: Promise<AdminSessionState> | null = null;

export async function getAdminSession(): Promise<AdminSessionState> {
  if (inflightSessionPromise) {
    return inflightSessionPromise;
  }
  inflightSessionPromise = apiRequest<AdminSessionState & ApiJsonBase>('/admin/session.php', {
    method: 'GET',
  })
    .then((res) => {
      if (res.csrfToken) {
        cachedCsrfToken = res.csrfToken;
      }
      return res;
    })
    .finally(() => {
      inflightSessionPromise = null;
    });
  return inflightSessionPromise;
}

export async function initialAdminSetup(payload: {
  name: string;
  email: string;
  password: string;
}): Promise<{ message: string }> {
  return apiRequest<{ message: string } & ApiJsonBase>('/admin/initial-setup.php', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function adminLogin(payload: {
  email: string;
  password: string;
}): Promise<{ user: AdminUser; csrfToken: string }> {
  const res = await apiRequest<{ user: AdminUser; csrfToken: string } & ApiJsonBase>(
    '/admin/login.php',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
  if (res.csrfToken) {
    cachedCsrfToken = res.csrfToken;
  }
  return res;
}

export async function adminLogout(): Promise<void> {
  await apiRequest<ApiJsonBase>('/admin/logout.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({}),
  });
  cachedCsrfToken = '';
}

export async function changeAdminPassword(payload: {
  currentPassword: string;
  newPassword: string;
}): Promise<{ message: string }> {
  return apiRequest<{ message: string } & ApiJsonBase>('/admin/change-password.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify(payload),
  });
}

function buildFilterSearchParams(filters: EnquiryFilters, includePagination = true): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.search.trim()) params.set('search', filters.search.trim());
  if (filters.schoolName.trim()) params.set('schoolName', filters.schoolName.trim());
  if (filters.contactPerson.trim()) params.set('contactPerson', filters.contactPerson.trim());
  if (filters.mobileNumber.trim()) params.set('mobileNumber', filters.mobileNumber.trim());
  if (filters.cityDistrict.trim()) params.set('cityDistrict', filters.cityDistrict.trim());
  if (filters.uniformRequirement) params.set('uniformRequirement', filters.uniformRequirement);
  if (filters.studentStrength) params.set('studentStrength', filters.studentStrength);
  if (filters.currentChallenge) params.set('currentChallenge', filters.currentChallenge);
  if (filters.deliveryRequirement) params.set('deliveryRequirement', filters.deliveryRequirement);
  if (filters.enquiryStatus) params.set('enquiryStatus', filters.enquiryStatus);
  if (filters.submissionDate) params.set('submissionDate', filters.submissionDate);
  if (filters.dateFrom) params.set('dateFrom', filters.dateFrom);
  if (filters.dateTo) params.set('dateTo', filters.dateTo);
  params.set('sort', filters.sort);
  if (includePagination) {
    params.set('page', String(filters.page));
    params.set('perPage', String(filters.perPage));
  }
  return params;
}

export async function fetchEnquiries(filters: EnquiryFilters): Promise<{
  stats: EnquiryStats;
  pagination: EnquiryPagination;
  enquiries: EnquiryRecord[];
}> {
  const qs = buildFilterSearchParams(filters, true).toString();
  return apiRequest<
    {
      stats: EnquiryStats;
      pagination: EnquiryPagination;
      enquiries: EnquiryRecord[];
    } & ApiJsonBase
  >(`/school-enquiries/list.php?${qs}`, { method: 'GET' });
}

export async function viewEnquiry(id: number): Promise<{
  enquiry: EnquiryRecord;
  emailLogs: EmailLogRecord[];
}> {
  return apiRequest<{ enquiry: EnquiryRecord; emailLogs: EmailLogRecord[] } & ApiJsonBase>(
    `/school-enquiries/view.php?id=${encodeURIComponent(String(id))}`,
    {
      method: 'GET',
    }
  );
}

export async function updateEnquiryStatus(
  id: number,
  enquiryStatus: EnquiryStatus
): Promise<{ enquiry: EnquiryRecord }> {
  return apiRequest<{ enquiry: EnquiryRecord } & ApiJsonBase>('/school-enquiries/update.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ id, enquiryStatus }),
  });
}

export async function deleteEnquiry(id: number): Promise<{ message: string }> {
  return apiRequest<{ message: string } & ApiJsonBase>('/school-enquiries/delete.php', {
    method: 'POST',
    requireCsrf: true,
    body: JSON.stringify({ id }),
  });
}

export function buildExportDownloadUrl(
  scope: 'all' | 'filtered',
  format: 'csv' | 'xlsx',
  filters: EnquiryFilters
): string {
  const params =
    scope === 'filtered'
      ? buildFilterSearchParams(filters, false)
      : new URLSearchParams({ sort: filters.sort });
  params.set('scope', scope);
  params.set('format', format);
  return `${API_BASE}/school-enquiries/export.php?${params.toString()}`;
}
