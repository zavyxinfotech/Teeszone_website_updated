import { fetchApiJson, type ApiJsonBase } from '@/lib/apiResponse';

export interface ProductEnquirySubmissionResult {
  success: boolean;
  message: string;
  enquiryId?: number;
  referenceNo?: string;
  emailStatus?: string;
}

interface ProductEnquiryApiResponse extends ApiJsonBase {
  enquiryId?: number;
  referenceNo?: string;
  emailStatus?: string;
}

let inFlight = false;

export async function submitProductEnquiry(
  endpoint: string,
  payload: Record<string, unknown>
): Promise<ProductEnquirySubmissionResult> {
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    throw new Error('Submission rejected by spam protection.');
  }
  if (inFlight) {
    throw new Error('Your quotation request is already being submitted. Please wait.');
  }

  const { website: _honeypot, ...cleanPayload } = payload;
  inFlight = true;

  try {
    const data = await fetchApiJson<ProductEnquiryApiResponse>(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(cleanPayload),
    });

    return {
      success: true,
      message: data.message || 'Thank you! Your quotation request has been saved.',
      enquiryId: data.enquiryId,
      referenceNo: data.referenceNo,
      emailStatus: data.emailStatus,
    };
  } finally {
    inFlight = false;
  }
}
