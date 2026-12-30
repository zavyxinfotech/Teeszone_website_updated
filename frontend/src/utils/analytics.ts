// Analytics & Lead Tracking Utility (GA4 / Google Tag Manager compatible)
// Never sends sensitive PII (name, email, phone, message) to analytics.

export type AnalyticsEventName =
  | 'quote_cta_click'
  | 'whatsapp_click'
  | 'phone_click'
  | 'form_start'
  | 'form_validation_error'
  | 'form_submit_success'
  | 'product_category_view'
  | 'file_upload_success';

export interface AnalyticsParams {
  cta_location?: string;
  page_path?: string;
  category?: string;
  requirement_type?: string;
  error_fields?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function getUTMParams(): {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
} {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const utm_source = params.get('utm_source') || undefined;
  const utm_medium = params.get('utm_medium') || undefined;
  const utm_campaign = params.get('utm_campaign') || undefined;
  return { utm_source, utm_medium, utm_campaign };
}

export function trackEvent(eventName: AnalyticsEventName, params: AnalyticsParams = {}): void {
  if (typeof window === 'undefined') return;

  const utms = getUTMParams();
  const payload: Record<string, unknown> = {
    event: eventName,
    page_path: params.page_path || window.location.pathname,
    ...utms,
    ...params,
  };

  // Push to GTM dataLayer if present
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  // Forward to gtag if loaded
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }
}
