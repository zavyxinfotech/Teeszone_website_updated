import { fetchApiJson, type ApiJsonBase } from '@/lib/apiResponse';
import type {
  SchoolEnquiryFormData,
  SchoolEnquirySubmissionResult,
} from '@/types/schoolEnquiry';

let isRequestInFlight = false;

interface CreateEnquiryApiResponse extends ApiJsonBase {
  enquiryId?: number | string;
  emailStatus?: 'sent' | 'failed';
}

export async function submitSchoolEnquiry(
  payload: SchoolEnquiryFormData
): Promise<SchoolEnquirySubmissionResult> {
  if (payload.website && payload.website.trim().length > 0) {
    throw new Error('Submission rejected by spam protection.');
  }

  if (isRequestInFlight) {
    throw new Error('Your proposal request is already being submitted. Please wait.');
  }

  const { website: _honeypot, ...sanitizedPayload } = payload;

  isRequestInFlight = true;
  try {
    const data = await fetchApiJson<CreateEnquiryApiResponse>('/api/school-enquiries/create.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(sanitizedPayload),
    });

    return {
      success: true,
      message:
        data.message ||
        'Thank you! Your school uniform proposal request has been saved. Our institutional team will reach out shortly.',
      enquiryId: data.enquiryId,
      emailStatus: data.emailStatus,
    };
  } finally {
    isRequestInFlight = false;
  }
}
