import React, { useState, useRef } from 'react';
import { Button } from '@/components/common/Button';
import { CheckCircle2, AlertCircle, MessageCircle, RefreshCw } from 'lucide-react';
import { trackEvent } from '@/utils/analytics';
import { buildQuoteWhatsappUrl } from '@/utils/whatsapp';

const CONTACT_WHATSAPP_NUMBER = '917550067704';
import { submitUnifiedEnquiry } from '@/services/unifiedEnquiryService';

interface ContactFormProps {
  initialProduct?: string;
  initialSector?: string;
}

const REQUIREMENT_OPTIONS = [
  'Corporate Polo T-shirts',
  'Corporate Uniforms',
  'Blank Apparel',
  'Promotional / Event T-shirts',
  'Institutional Apparel',
  'Sportswear',
  'Other',
] as const;

function mapInitialRequirement(initial: string): string {
  const lower = initial.toLowerCase();
  if (lower.includes('polo')) return 'Corporate Polo T-shirts';
  if (lower.includes('corp')) return 'Corporate Uniforms';
  if (lower.includes('blank')) return 'Blank Apparel';
  if (lower.includes('promo') || lower.includes('event')) return 'Promotional / Event T-shirts';
  if (lower.includes('school') || lower.includes('instit')) return 'Institutional Apparel';
  if (lower.includes('sport')) return 'Sportswear';
  return 'Corporate Polo T-shirts';
}

export const ContactForm: React.FC<ContactFormProps> = ({
  initialProduct = '',
  initialSector = '',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    preferredContact: 'WhatsApp',
    requirementType: mapInitialRequirement(initialProduct || initialSector),
    quantity: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string>('');
  const [referenceNo, setReferenceNo] = useState<string>('');
  const hasStartedRef = useRef(false);

  const handleFormStart = () => {
    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      trackEvent('form_start', { cta_location: 'contact_enquiry_form' });
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';

    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      errs.phone = 'Mobile or WhatsApp number is required';
    } else if (digitsOnly.length < 10 || digitsOnly.length > 15 || !/^[0-9+\-\s()]{7,18}$/.test(formData.phone.trim())) {
      errs.phone = 'Please enter a valid 10–15 digit phone number';
    }

    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }

    const qtyNum = Number(formData.quantity.trim());
    if (!formData.quantity.trim()) {
      errs.quantity = 'Approximate quantity is required';
    } else if (Number.isNaN(qtyNum) || qtyNum <= 0 || !Number.isInteger(qtyNum)) {
      errs.quantity = 'Please enter a valid positive whole number';
    }

    if (!formData.message.trim()) {
      errs.message = 'Please provide brief details about your requirement';
    }

    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      trackEvent('form_validation_error', {
        cta_location: 'contact_enquiry_form',
        error_fields: Object.keys(errs).join(','),
      });
    }
    return Object.keys(errs).length === 0;
  };

  const submitEnquiry = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    const sourcePage = typeof window !== 'undefined' ? window.location.pathname : '/contact';
    const whatsappUrl = buildQuoteWhatsappUrl(
      {
        sourceLabel: 'Corporate Apparel Enquiry - TeesZone',
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        company: formData.company,
        preferredContact: formData.preferredContact,
        requirementType: formData.requirementType,
        quantity: `${formData.quantity.trim()} pcs`,
        notes: formData.message,
        sourcePage,
      },
      CONTACT_WHATSAPP_NUMBER
    );

    try {
      const res = await submitUnifiedEnquiry({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        company: formData.company,
        preferredContact: formData.preferredContact,
        requirementType: formData.requirementType,
        quantity: `${formData.quantity.trim()} pcs`,
        message: formData.message,
        sourcePage,
      });
      setReferenceNo(res.referenceNo || '');
      setSubmittedWhatsappUrl(whatsappUrl);
      setIsSubmitted(true);
      trackEvent('form_submit_success', {
        cta_location: 'contact_enquiry_form',
        requirement_type: formData.requirementType,
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? `${err.message} You can retry or message us directly on WhatsApp (+91 75500 67704).`
          : 'Unable to submit enquiry right now. Please retry or message us on WhatsApp (+91 75500 67704).'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    void submitEnquiry();
  };

  const whatsappPrefillUrl = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi TeesZone, I would like a quote for ${formData.requirementType}${
      formData.quantity ? ` (Approx. Qty: ${formData.quantity})` : ''
    }.${formData.company ? ` Company: ${formData.company}.` : ''} ${formData.message}`.trim()
  )}`;

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-burgundy-100 shadow-soft text-center animate-fadeIn">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-heading font-black text-charcoal-900 mb-2">
          Thank You, {formData.name.split(' ')[0]}!
        </h3>
        <p className="text-sm text-charcoal-600 max-w-md mx-auto mb-4 leading-relaxed">
          Your enquiry for <strong>{formData.requirementType}</strong> (Approx.{' '}
          {formData.quantity} pcs) has been received by the TeesZone team.
        </p>
        <div className="p-4 rounded-2xl bg-warm-50 border border-burgundy-100 text-xs text-charcoal-700 max-w-md mx-auto mb-6 text-left space-y-1">
          {referenceNo && (
            <p>
              <strong>Reference Number:</strong> <span className="font-mono font-bold text-burgundy-700">{referenceNo}</span>
            </p>
          )}
          <p>
            <strong>Next Steps:</strong> Your enquiry has been saved to our system and our apparel team will review your quantity, fabric and branding specification shortly. You can also continue the conversation on WhatsApp.
          </p>
          <p>
            <strong>Reference Email:</strong> {formData.email}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {submittedWhatsappUrl && (
            <a
              href={submittedWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#25D366] text-white font-heading font-semibold text-xs hover:bg-[#20ba5a] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Open WhatsApp Again</span>
            </a>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setIsSubmitted(false);
              setSubmitError(null);
              hasStartedRef.current = false;
              setFormData({
                name: '',
                phone: '',
                email: '',
                company: '',
                preferredContact: 'WhatsApp',
                requirementType: 'Corporate Polo T-shirts',
                quantity: '',
                message: '',
              });
            }}
          >
            Send Another Enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10">
      <div className="mb-6">
        <h3 className="text-2xl sm:text-3xl font-heading font-black text-charcoal-900">
          Request a Corporate <span className="text-burgundy-700">Apparel Quote</span>
        </h3>
        <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
          Share your requirement and our team will respond with fabric options and a tailored bulk quotation.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mb-5 p-4 rounded-2xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800 space-y-3"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{submitError}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pl-6">
            <button
              type="button"
              onClick={() => void submitEnquiry()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-red-300 text-red-700 font-heading font-semibold text-xs hover:bg-red-100/60 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Submission</span>
            </button>
            <a
              href={whatsappPrefillUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { cta_location: 'contact_form_fallback' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#25D366] text-white font-heading font-semibold text-xs hover:bg-[#20ba5a] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Chat with Our Apparel Team</span>
            </a>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} onFocus={handleFormStart} noValidate className="space-y-4">
        {/* Name and Mobile / WhatsApp */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-heading font-bold text-charcoal-800 uppercase tracking-wider mb-1.5"
            >
              Name <span className="text-burgundy-700">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="e.g. Ramesh Kumar"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              aria-invalid={Boolean(errors.name)}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-burgundy-700/20 ${
                errors.name
                  ? 'border-red-400 bg-red-50/30'
                  : 'border-burgundy-100/90 bg-warm-50/40 focus:border-burgundy-700 focus:bg-white'
              }`}
            />
            {errors.name && (
              <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block text-xs font-heading font-bold text-charcoal-800 uppercase tracking-wider mb-1.5"
            >
              Mobile / WhatsApp <span className="text-burgundy-700">*</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              placeholder="e.g. +91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              aria-invalid={Boolean(errors.phone)}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-burgundy-700/20 ${
                errors.phone
                  ? 'border-red-400 bg-red-50/30'
                  : 'border-burgundy-100/90 bg-warm-50/40 focus:border-burgundy-700 focus:bg-white'
              }`}
            />
            {errors.phone && (
              <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>
        </div>

        {/* Email & Optional Company / Organisation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-heading font-bold text-charcoal-800 uppercase tracking-wider mb-1.5"
            >
              Email <span className="text-burgundy-700">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="e.g. ramesh@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              aria-invalid={Boolean(errors.email)}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-burgundy-700/20 ${
                errors.email
                  ? 'border-red-400 bg-red-50/30'
                  : 'border-burgundy-100/90 bg-warm-50/40 focus:border-burgundy-700 focus:bg-white'
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-company"
              className="block text-xs font-heading font-bold text-charcoal-800 uppercase tracking-wider mb-1.5"
            >
              Company / Organisation <span className="text-charcoal-400 font-normal normal-case">(Optional)</span>
            </label>
            <input
              id="contact-company"
              type="text"
              placeholder="e.g. Acme Tech Pvt Ltd"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-burgundy-100/90 bg-warm-50/40 focus:border-burgundy-700 focus:bg-white text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-700/20"
            />
          </div>
        </div>

        {/* Requirement Type, Approximate Quantity & Preferred Contact Method */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="contact-requirement"
              className="block text-xs font-heading font-bold text-charcoal-800 uppercase tracking-wider mb-1.5"
            >
              Requirement Type <span className="text-burgundy-700">*</span>
            </label>
            <select
              id="contact-requirement"
              value={formData.requirementType}
              onChange={(e) => setFormData({ ...formData, requirementType: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-burgundy-100/90 bg-warm-50/40 focus:border-burgundy-700 focus:bg-white text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-700/20"
            >
              {REQUIREMENT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-quantity"
              className="block text-xs font-heading font-bold text-charcoal-800 uppercase tracking-wider mb-1.5"
            >
              Approx. Quantity <span className="text-burgundy-700">*</span>
            </label>
            <input
              id="contact-quantity"
              type="number"
              min={1}
              step={1}
              placeholder="e.g. 150"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              aria-invalid={Boolean(errors.quantity)}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-burgundy-700/20 ${
                errors.quantity
                  ? 'border-red-400 bg-red-50/30'
                  : 'border-burgundy-100/90 bg-warm-50/40 focus:border-burgundy-700 focus:bg-white'
              }`}
            />
            {errors.quantity && (
              <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.quantity}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-preferred"
              className="block text-xs font-heading font-bold text-charcoal-800 uppercase tracking-wider mb-1.5"
            >
              Preferred Contact <span className="text-charcoal-400 font-normal normal-case">(Optional)</span>
            </label>
            <select
              id="contact-preferred"
              value={formData.preferredContact}
              onChange={(e) => setFormData({ ...formData, preferredContact: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-burgundy-100/90 bg-warm-50/40 focus:border-burgundy-700 focus:bg-white text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-700/20"
            >
              <option value="WhatsApp">WhatsApp</option>
              <option value="Phone">Phone Call</option>
              <option value="Email">Email</option>
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-heading font-bold text-charcoal-800 uppercase tracking-wider mb-1.5"
          >
            Message <span className="text-burgundy-700">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            placeholder="Share your garment type, preferred fabric/GSM, colour, embroidery or printing placement, and delivery timeline..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            aria-invalid={Boolean(errors.message)}
            className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-burgundy-700/20 ${
              errors.message
                ? 'border-red-400 bg-red-50/30'
                : 'border-burgundy-100/90 bg-warm-50/40 focus:border-burgundy-700 focus:bg-white'
            }`}
          />
          {errors.message && (
            <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full justify-center shadow-soft hover:shadow-soft-lg"
            isLoading={isSubmitting}
            withArrow
          >
            Send My Requirement
          </Button>
        </div>
      </form>
    </div>
  );
};
