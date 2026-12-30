export const QUOTE_WHATSAPP_NUMBER = '917550067721';

export interface QuoteWhatsappPayload {
  sourceLabel: string;
  name: string;
  phone: string;
  email: string;
  company?: string;
  preferredContact?: string;
  requirementType?: string;
  quantity: string;
  notes?: string;
  sourcePage?: string;
}

/**
 * Builds a structured WhatsApp prefill URL targeting +91 75500 67721.
 */
export function buildQuoteWhatsappUrl(
  payload: QuoteWhatsappPayload,
  targetNumber: string = QUOTE_WHATSAPP_NUMBER
): string {
  const lines = [
    `*${payload.sourceLabel}*`,
    `Name: ${payload.name.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Email: ${payload.email.trim()}`,
  ];

  if (payload.company?.trim()) {
    lines.push(`Company / Organization: ${payload.company.trim()}`);
  }
  if (payload.requirementType?.trim()) {
    lines.push(`Product / Requirement: ${payload.requirementType.trim()}`);
  }
  if (payload.quantity.trim()) {
    lines.push(`Estimated Quantity: ${payload.quantity.trim()}`);
  }
  if (payload.preferredContact?.trim()) {
    lines.push(`Preferred Contact: ${payload.preferredContact.trim()}`);
  }
  if (payload.notes?.trim()) {
    lines.push(`Details / Notes: ${payload.notes.trim()}`);
  }
  if (payload.sourcePage?.trim()) {
    lines.push(`Page: ${payload.sourcePage.trim()}`);
  }

  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Opens the WhatsApp chat URL in a new tab, falling back to same-tab navigation if popups are blocked.
 */
export function openQuoteWhatsapp(payload: QuoteWhatsappPayload): string {
  const url = buildQuoteWhatsappUrl(payload);
  if (typeof window !== 'undefined') {
    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.href = url;
    }
  }
  return url;
}
