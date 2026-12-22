import { fetchApiJson, type ApiJsonBase } from '@/lib/apiResponse';

export type UnifiedEnquiryCategory =
  | 'school'
  | 'corporate'
  | 'custom_tshirt'
  | 'bulk'
  | 'quick_quote'
  | 'general';

export interface UnifiedEnquiryPayload {
  category?: UnifiedEnquiryCategory;
  name: string;
  company?: string;
  email?: string;
  phone: string;
  cityDistrict?: string;
  requirementType?: string;
  quantity?: string;
  preferredContact?: string;
  message?: string;
  sourcePage?: string;
  submissionToken?: string;
  website?: string;
  details?: Record<string, unknown>;
}

export interface UnifiedEnquiryResult {
  success: boolean;
  message: string;
  enquiryId?: number;
  referenceNo?: string;
  emailStatus?: string;
}

interface UnifiedEnquiryApiResponse extends ApiJsonBase {
  enquiryId?: number;
  referenceNo?: string;
  emailStatus?: string;
}

export function generateEnquiryToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `tz-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export async function submitUnifiedEnquiry(
  payload: UnifiedEnquiryPayload
): Promise<UnifiedEnquiryResult> {
  if (payload.website && payload.website.trim().length > 0) {
    throw new Error('Submission rejected by spam protection.');
  }

  const { website: _honeypot, ...cleanPayload } = payload;

  const data = await fetchApiJson<UnifiedEnquiryApiResponse>('/api/enquiries/create.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...cleanPayload,
      submissionToken: cleanPayload.submissionToken || generateEnquiryToken(),
    }),
  });

  return {
    success: true,
    message: data.message || 'Thank you! Your enquiry has been received.',
    enquiryId: data.enquiryId,
    referenceNo: data.referenceNo,
    emailStatus: data.emailStatus,
  };
}
