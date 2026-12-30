import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Coins,
  FileCheck2,
  Info,
  Layers,
  Loader2,
  Menu,
  PenTool,
  Phone,
  Send,
} from 'lucide-react';
import { usePageSEO } from '@/hooks/usePageSEO';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { TeesZoneDatePicker } from '@/pages/SchoolUniformEnquiry/components/TeesZoneDatePicker';
import { TeesZoneSelect } from './components/TeesZoneSelect';
import { TeesZoneColorSelector } from './components/TeesZoneColorSelector';
import {
  PRODUCT_ENQUIRY_CONFIGS,
  type EnquiryFieldConfig,
  type ProductEnquiryCategoryKey,
} from '@/data/productEnquiryConfigs';
import { submitProductEnquiry } from '@/services/productEnquiryService';
import { trackEvent } from '@/utils/analytics';
import { cn } from '@/lib/utils';
import '@/styles/schoolUniforms.css';

function generateSubmissionToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `tz-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

const SectionRibbon: React.FC<{ title: string }> = ({ title }) => (
  <div className="mb-5 flex items-stretch">
    <div
      className="inline-flex items-center bg-[#800020] px-4 py-1.5 pr-7 font-heading text-[15px] font-semibold tracking-tight text-white sm:text-[16px]"
      style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)' }}
    >
      {title}
    </div>
    <div
      aria-hidden="true"
      className="-ml-3 w-5 bg-[#E2C799]"
      style={{ clipPath: 'polygon(14px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)' }}
    />
  </div>
);

const BENEFIT_ICONS = [Award, PenTool, Layers, CalendarCheck2] as const;

function useIsMobileViewport(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(max-width: 767px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isMobile;
}

interface ProductEnquiryPageProps {
  category: ProductEnquiryCategoryKey;
}

export const ProductEnquiryPage: React.FC<ProductEnquiryPageProps> = ({ category }) => {
  const baseConfig = PRODUCT_ENQUIRY_CONFIGS[category];
  const isMobile = useIsMobileViewport();
  const shouldReduceMotion = useReducedMotion();

  usePageSEO({
    title: baseConfig.seoTitle,
    description: baseConfig.seoDescription,
    canonicalPath: baseConfig.route,
  });

  const [values, setValues] = useState<Record<string, string | string[]>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [honeypot, setHoneypot] = useState('');
  const [submissionToken, setSubmissionToken] = useState(() => generateSubmissionToken());
  const [mobileStep, setMobileStep] = useState<number>(() => (baseConfig.mobileHeroImage ? 0 : 1));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [validationToast, setValidationToast] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{ referenceNo?: string; message: string } | null>(null);
  const [dynamicPublishedFields, setDynamicPublishedFields] = useState<EnquiryFieldConfig[] | null>(null);
  const [dynamicConfirmationMsg, setDynamicConfirmationMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setValues({});
    setErrors({});
    setMobileStep(baseConfig.mobileHeroImage ? 0 : 1);
    setSubmitError(null);
    setSuccessInfo(null);
    setDynamicPublishedFields(null);
    setDynamicConfirmationMsg(null);
    setSubmissionToken(generateSubmissionToken());

    fetch('/api/public/bootstrap.php')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const formCfg = data?.forms?.[baseConfig.formKey];
        if (formCfg && Array.isArray(formCfg.fields) && formCfg.fields.length > 0) {
          setDynamicPublishedFields(formCfg.fields as EnquiryFieldConfig[]);
          if (formCfg.confirmation_message) {
            setDynamicConfirmationMsg(String(formCfg.confirmation_message));
          }
        }
      })
      .catch(() => {});
  }, [category, baseConfig.formKey, baseConfig.mobileHeroImage]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const sections = useMemo(() => {
    if (!dynamicPublishedFields) {
      return baseConfig.sections;
    }

    const baseFieldMap = new Map<string, EnquiryFieldConfig>();
    for (const sec of baseConfig.sections) {
      for (const f of sec.fields) {
        baseFieldMap.set(f.name, f);
      }
    }

    const extraFields: EnquiryFieldConfig[] = [];
    const overrideMap = new Map<string, EnquiryFieldConfig>();
    for (const df of dynamicPublishedFields) {
      overrideMap.set(df.name, df);
      if (!baseFieldMap.has(df.name) && df.enabled !== false) {
        extraFields.push({
          ...df,
          colSpan: df.colSpan || (df.type === 'textarea' || df.type === 'checkbox-group' ? 2 : 1),
        });
      }
    }

    const mergedSections = baseConfig.sections.map((sec, idx) => {
      const updatedFields = sec.fields
        .map((f) => {
          const ov = overrideMap.get(f.name);
          if (!ov) return f;
          return {
            ...f,
            label: ov.label || f.label,
            placeholder: ov.placeholder ?? f.placeholder,
            helperText: ov.helperText ?? f.helperText,
            required: typeof ov.required === 'boolean' ? ov.required : f.required,
            enabled: typeof ov.enabled === 'boolean' ? ov.enabled : true,
            options: Array.isArray(ov.options) && ov.options.length > 0 ? ov.options : f.options,
          };
        })
        .filter((f) => f.enabled !== false);

      if (idx === baseConfig.sections.length - 1 && extraFields.length > 0) {
        return { ...sec, fields: [...updatedFields, ...extraFields] };
      }
      return { ...sec, fields: updatedFields };
    });

    return mergedSections.filter((s) => s.fields.length > 0);
  }, [baseConfig.sections, dynamicPublishedFields]);

  const knownFieldNames = useMemo(() => {
    const s = new Set<string>();
    for (const sec of baseConfig.sections) {
      for (const f of sec.fields) {
        s.add(f.name);
      }
    }
    return s;
  }, [baseConfig.sections]);

  const showValidationToast = (msg: string) => {
    setValidationToast(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setValidationToast(null), 4000);
  };

  const setFieldValue = (name: string, val: string | string[]) => {
    setValues((prev) => ({ ...prev, [name]: val }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const toggleMultiOption = (name: string, option: string) => {
    const current = Array.isArray(values[name]) ? (values[name] as string[]) : [];
    const next = current.includes(option)
      ? current.filter((item) => item !== option)
      : [...current, option];
    setFieldValue(name, next);
  };

  const validateFields = (fields: EnquiryFieldConfig[]): Record<string, string> => {
    const nextErrors: Record<string, string> = {};
    for (const f of fields) {
      if (f.enabled === false) continue;
      const val = values[f.name];
      if (f.type === 'checkbox-group' || f.type === 'color-swatches') {
        const arr = Array.isArray(val) ? val : [];
        if (f.required && arr.length === 0) {
          nextErrors[f.name] = `Please select at least one option for ${f.label}.`;
        }
        continue;
      }

      const str = typeof val === 'string' ? val.trim() : '';
      if (f.required && str === '') {
        nextErrors[f.name] = `${f.label} is required.`;
        continue;
      }

      if (f.name === 'mobileNumber' && str !== '') {
        const digits = str.replace(/\D+/g, '');
        const valid =
          (digits.length === 10 && /^[6-9]/.test(digits)) ||
          (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2)));
        if (!valid) {
          nextErrors[f.name] = 'Please enter a valid 10-digit Indian mobile number.';
        }
      }

      if (f.type === 'email' && str !== '') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str)) {
          nextErrors[f.name] = 'Please enter a valid email address.';
        }
      }
    }
    return nextErrors;
  };

  const handleNextStep = () => {
    const currentSection = sections[mobileStep - 1];
    if (!currentSection) return;
    const stepErrors = validateFields(currentSection.fields);
    if (Object.keys(stepErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...stepErrors }));
      showValidationToast(Object.values(stepErrors)[0]);
      return;
    }
    setMobileStep((s) => Math.min(sections.length, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevStep = () => {
    setMobileStep((s) => Math.max(baseConfig.mobileHeroImage ? 0 : 1, s - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const allFields = sections.flatMap((s) => s.fields);
    const allErrors = validateFields(allFields);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      showValidationToast(Object.values(allErrors)[0]);
      return;
    }

    const dynamicFields: Record<string, string | string[]> = {};
    for (const [k, v] of Object.entries(values)) {
      if (!knownFieldNames.has(k)) {
        dynamicFields[k] = v;
      }
    }

    setSubmitting(true);
    try {
      const result = await submitProductEnquiry(baseConfig.apiEndpoint, {
        ...values,
        dynamicFields,
        submissionToken,
        website: honeypot,
      });

      trackEvent('form_submit_success', { category: baseConfig.category });
      setSuccessInfo({
        referenceNo: result.referenceNo,
        message: dynamicConfirmationMsg || result.message,
      });
      setValues({});
      setErrors({});
      setMobileStep(baseConfig.mobileHeroImage ? 0 : 1);
      setSubmissionToken(generateSubmissionToken());
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Failed to submit your quotation request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputBaseClass =
    'min-h-[44px] w-full rounded-xl bg-white px-3.5 py-2.5 text-[14px] text-[#1E1B18] outline-none border-0 focus:ring-0 placeholder:text-[#9A8B82]';

  const renderField = (field: EnquiryFieldConfig) => {
    const err = errors[field.name];
    const strVal = typeof values[field.name] === 'string' ? (values[field.name] as string) : '';
    const arrVal = Array.isArray(values[field.name]) ? (values[field.name] as string[]) : [];

    return (
      <div
        key={field.name}
        className={cn('space-y-1.5', field.colSpan === 2 ? 'sm:col-span-2' : 'sm:col-span-1')}
      >
        <label className="block text-[13px] font-medium text-[#2A1A1D]">
          {field.label}
          {field.required && <span className="ml-1 text-[#800020]">*</span>}
        </label>

        {field.type === 'select' && (
          <TeesZoneSelect
            value={strVal}
            options={field.options || []}
            placeholder={`Select ${field.label}`}
            hasError={Boolean(err)}
            onChange={(next) => setFieldValue(field.name, next)}
          />
        )}

        {field.type === 'color-swatches' && (
          <TeesZoneColorSelector
            selectedValues={arrVal}
            onToggle={(opt) => toggleMultiOption(field.name, opt)}
          />
        )}

        {field.type === 'textarea' && (
          <textarea
            rows={3}
            value={strVal}
            onChange={(e) => setFieldValue(field.name, e.target.value)}
            placeholder={field.placeholder}
            className={cn(inputBaseClass, 'min-h-[88px] resize-y')}
          />
        )}

        {field.type === 'date' && (
          <TeesZoneDatePicker
            value={strVal}
            onChange={(next) => setFieldValue(field.name, next)}
            hasError={Boolean(err)}
            min={new Date().toISOString().split('T')[0]}
          />
        )}

        {field.type === 'radio' && (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {(field.options || []).map((opt) => {
              const selected = strVal === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFieldValue(field.name, opt)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] transition-colors',
                    selected
                      ? 'bg-[#FDF2F4] font-medium text-[#800020]'
                      : 'bg-white text-[#2A1A1D] hover:bg-[#FFF9F2]'
                  )}
                >
                  <span
                    className={cn(
                      'flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
                      selected ? 'bg-[#800020]' : 'bg-[#E8DCD0]'
                    )}
                  >
                    {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {field.type === 'checkbox-group' && (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {(field.options || []).map((opt) => {
              const checked = arrVal.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleMultiOption(field.name, opt)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] transition-colors',
                    checked
                      ? 'bg-[#FDF2F4] font-medium text-[#800020]'
                      : 'bg-white text-[#2A1A1D] hover:bg-[#FFF9F2]'
                  )}
                >
                  <span
                    className={cn(
                      'flex h-4 w-4 shrink-0 items-center justify-center rounded',
                      checked ? 'bg-[#800020] text-white' : 'bg-[#E8DCD0]'
                    )}
                  >
                    {checked && <Check className="h-3 w-3" />}
                  </span>
                  <span className="leading-snug">{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {field.type === 'file' && (
          <input
            type="file"
            onChange={(e) => {
              const f = e.target.files?.[0];
              setFieldValue(field.name, f ? f.name : '');
            }}
            className={inputBaseClass}
          />
        )}

        {(field.type === 'text' || field.type === 'email' || field.type === 'tel' || field.type === 'number') && (
          <input
            type={field.type}
            value={strVal}
            onChange={(e) => setFieldValue(field.name, e.target.value)}
            placeholder={field.placeholder}
            className={inputBaseClass}
          />
        )}

        {field.helperText && (
          <p className="text-[11.5px] text-[#6B5A5D]">{field.helperText}</p>
        )}

        {err && (
          <p className="flex items-center gap-1 text-xs font-medium text-red-600">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {err}
          </p>
        )}
      </div>
    );
  };

  const visibleSections = isMobile
    ? mobileStep >= 1
      ? [sections[mobileStep - 1]].filter(Boolean)
      : []
    : sections;

  return (
    <div
      className={cn(
        'flex flex-col bg-[#FCF7F1] text-[#1E1B18] selection:bg-[#800020] selection:text-white',
        isMobile && mobileStep === 0 ? 'h-[100dvh] overflow-hidden' : 'min-h-screen'
      )}
    >
      {/* Header matching SchoolUniformEnquiryPage */}
      {isMobile ? (
        <header
          className={cn(
            'relative z-30 flex w-full flex-col overflow-hidden',
            mobileStep === 0 ? 'flex-1' : 'shrink-0'
          )}
        >
          <div className="flex items-center justify-between bg-[#800020] px-4 py-3 text-white">
            <Link to="/" aria-label="TeesZone Home" className="inline-flex items-center">
              <img
                src="/assets/logo/teeszone-logo.webp"
                alt="TeesZone"
                className="h-8 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <div className="flex items-center gap-2">
              <a
                href="tel:+917550067704"
                className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                Call
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="rounded-lg p-1.5 text-white"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="w-full overflow-hidden leading-none" aria-hidden="true">
            <svg viewBox="0 0 600 44" fill="none" preserveAspectRatio="none" className="block h-[16px] w-full">
              <path d="M0 0 L600 0 L600 10 C420 42, 180 42, 0 28 Z" fill="#E8D2AF" opacity="0.75" />
              <path d="M0 0 L600 0 L600 4 C400 36, 160 36, 0 22 Z" fill="#800020" />
            </svg>
          </div>

          {mobileStep === 0 && baseConfig.mobileHeroImage && (
            <div
              className="relative z-10 flex w-full flex-1 flex-col justify-between overflow-hidden px-4 pb-[max(1.5rem,env(safe-area-inset-bottom,1.5rem))] pt-4"
              style={{
                backgroundImage: `url('${baseConfig.mobileHeroImage}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center 70%',
              }}
            >
              <div
                className="relative z-10"
                style={{
                  textShadow:
                    '0 1px 10px rgba(255, 253, 249, 0.94), 0 0 3px rgba(255, 253, 249, 0.95)',
                }}
              >
                <h1 className="font-heading text-[26px] font-semibold leading-[1.14] tracking-tight text-[#1E293B]">
                  {baseConfig.heroHeadingLine1}
                  <span className="mt-0.5 block font-semibold text-[#800020]">
                    {baseConfig.heroHeadingLine2}
                  </span>
                </h1>
                <p className="mt-2 max-w-[310px] text-[13.5px] font-medium leading-relaxed text-[#0F172A]">
                  {baseConfig.heroSubtitle}
                </p>
              </div>

              <div className="relative z-10 mt-auto flex justify-center pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileStep(1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#800020] px-8 py-2.5 font-heading text-[14.5px] font-semibold text-white shadow-[0_8px_20px_rgba(89,6,26,0.3)] transition-colors hover:bg-[#6B021C]"
                >
                  <span>Start Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </header>
      ) : (
        <header className="relative w-full overflow-hidden">
          <div className="relative z-10 flex w-full items-start justify-between">
            <div className="relative w-[82%] sm:w-[58%] lg:w-[46%]">
              <svg viewBox="0 0 600 130" fill="none" preserveAspectRatio="none" className="block h-[86px] w-full sm:h-[108px] lg:h-[124px]" aria-hidden="true">
                <path d="M0 0 L600 0 C475 55, 290 120, 0 118 Z" fill="#E8D2AF" opacity="0.7" />
                <path d="M0 0 L565 0 C435 58, 260 112, 0 110 Z" fill="#800020" />
                <path d="M0 0 L430 0 C310 52, 165 88, 0 92 Z" fill="#6B021C" opacity="0.75" />
              </svg>
              <Link to="/" aria-label="TeesZone Home" className="absolute left-4 top-3.5 inline-flex items-center sm:left-8 sm:top-4 lg:left-12 lg:top-5">
                <img
                  src="/assets/logo/teeszone-logo.webp"
                  alt="TeesZone — Elevate your style with custom tees"
                  className="h-9 w-auto object-contain brightness-0 invert sm:h-11 lg:h-[52px]"
                />
              </Link>
            </div>
          </div>

          {baseConfig.desktopHeroImage && (
            <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[54%] overflow-hidden md:block lg:w-[52%]">
              <img
                src={baseConfig.desktopHeroImage}
                alt={`${baseConfig.heroHeadingLine2} hero showcase`}
                className="h-full w-full object-cover object-center"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.88) 22%, black 100%), linear-gradient(to top, transparent 0%, black 18%)',
                  WebkitMaskComposite: 'source-in',
                  maskImage:
                    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.88) 22%, black 100%), linear-gradient(to top, transparent 0%, black 18%)',
                  maskComposite: 'intersect',
                }}
              />
            </div>
          )}

          <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 pb-5 pt-2 sm:px-6 sm:pb-6 lg:px-10 lg:pb-8">
            <div className="max-w-xl md:max-w-[50%]">
              <h1 className="font-heading text-[26px] font-semibold leading-[1.15] tracking-tight text-[#1E293B] sm:text-[34px] lg:text-[40px]">
                {baseConfig.heroHeadingLine1}
                <span className="mt-0.5 block font-semibold text-[#800020]">
                  {baseConfig.heroHeadingLine2}
                </span>
              </h1>
              <p className="mt-2.5 max-w-lg text-[14px] font-normal leading-relaxed text-[#334155] sm:text-[15.5px]">
                {baseConfig.heroSubtitle}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 divide-y divide-[#EFE4D8] rounded-xl bg-[#FFFDF9]/85 backdrop-blur-xs sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {baseConfig.highlights.map((item, idx) => {
                const IconComp = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
                return (
                  <div key={item.line2} className="flex items-center gap-3 px-4 py-3 sm:justify-center sm:px-3 sm:py-3.5">
                    <IconComp className="h-5 w-5 shrink-0 stroke-[1.6] text-[#800020] sm:h-6 sm:w-6" aria-hidden="true" />
                    <div className="leading-tight">
                      <span className="block text-[12.5px] font-medium text-[#1E293B] sm:text-[13px]">{item.line1}</span>
                      <span className="block text-[12.5px] font-medium text-[#1E293B] sm:text-[13px]">{item.line2}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </header>
      )}

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Main Full-Width Form Section matching SchoolUniformEnquiryPage */}
      <main
        className={cn(
          'mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10',
          isMobile
            ? mobileStep === 0 && !submitError
              ? 'hidden'
              : 'flex flex-1 flex-col pb-6 pt-2'
            : 'flex-1 pb-12 pt-2 lg:pb-16'
        )}
      >
        <form onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          {isMobile && mobileStep >= 1 && (
            <div className="mx-auto mb-4 w-full max-w-md pt-0.5">
              <p className="mb-2.5 text-[13px] font-medium leading-snug text-[#59061A]">
                {sections[mobileStep - 1]?.mobilePrompt}
              </p>
              <nav aria-label="Form progress" className="mb-2">
                <ol className="flex items-center justify-between">
                  {sections.map((_, idx) => {
                    const stepNum = idx + 1;
                    const isCompleted = stepNum < mobileStep;
                    const isCurrent = stepNum === mobileStep;
                    return (
                      <React.Fragment key={stepNum}>
                        <li className="flex items-center">
                          <span
                            className={cn(
                              'flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-medium transition-all duration-300',
                              isCurrent
                                ? 'scale-110 bg-[#800020] text-white shadow-xs'
                                : isCompleted
                                  ? 'bg-[#E2C799] text-[#59061A]'
                                  : 'bg-[#EFE5DB] text-[#6B5A5D]'
                            )}
                          >
                            {isCompleted ? <Check className="h-3.5 w-3.5" /> : stepNum}
                          </span>
                        </li>
                        {idx < sections.length - 1 && (
                          <li aria-hidden="true" className="mx-2 h-[2px] flex-1 overflow-hidden rounded-full bg-[#E8DCD0]">
                            <div
                              className={cn(
                                'h-full bg-[#800020] transition-all duration-300 ease-out',
                                isCompleted ? 'w-full' : 'w-0'
                              )}
                            />
                          </li>
                        )}
                      </React.Fragment>
                    );
                  })}
                </ol>
              </nav>
            </div>
          )}

          {submitError && (
            <div className="mb-5 flex items-start gap-2.5 rounded-2xl bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={isMobile ? `mobile-step-${mobileStep}` : 'desktop-all'}
              initial={shouldReduceMotion || !isMobile ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion || !isMobile ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {visibleSections.map((section, idx) => (
                <div
                  key={section.id}
                  className={cn(
                    'rounded-2xl bg-[#FAF4EC] p-5 sm:p-6',
                    !isMobile && idx === visibleSections.length - 1 && visibleSections.length % 2 === 1
                      ? 'md:col-span-2'
                      : ''
                  )}
                >
                  <SectionRibbon title={section.title} />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {section.fields.map(renderField)}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {(!isMobile || mobileStep === sections.length) && (
            <div className="mt-6 rounded-2xl bg-[#FAF4EC] p-5 sm:p-6">
              <SectionRibbon title="Order & Service Terms" />
              <div className="grid grid-cols-1 gap-4 text-xs text-[#475569] sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <Coins className="mt-0.5 h-5 w-5 shrink-0 text-[#800020]" />
                  <div>
                    <div className="font-semibold text-[#1E1B18]">Payment</div>
                    <p className="mt-0.5">50% advance on order confirmation and 50% before dispatch.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-[#800020]" />
                  <div>
                    <div className="font-semibold text-[#1E1B18]">Logo &amp; Design</div>
                    <p className="mt-0.5">Production will start after your final artwork &amp; sample approval.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CalendarCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-[#800020]" />
                  <div>
                    <div className="font-semibold text-[#1E1B18]">Production Timeline</div>
                    <p className="mt-0.5">Depends on order quantity, customisation, and final approval.</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F3E9DC] px-3.5 py-2 text-[11.5px] text-[#5C4448]">
                <Info className="h-3.5 w-3.5 shrink-0 text-[#800020]" />
                <span>Other Terms: Fabric and specifications as per approval | Delivery as per agreed schedule.</span>
              </div>
            </div>
          )}

          <div className="mt-7 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
            {isMobile && mobileStep > (baseConfig.mobileHeroImage ? 0 : 1) && (
              <button
                type="button"
                onClick={handlePrevStep}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#EFE5DB] px-5 py-3 text-sm font-medium text-[#2A1A1D]"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>
            )}

            {isMobile && mobileStep < sections.length ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex w-full sm:w-auto sm:ml-auto items-center justify-center gap-2 rounded-full bg-[#800020] px-7 py-3 text-sm font-semibold text-white"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="mx-auto inline-flex w-full sm:max-w-md items-center justify-center gap-2 rounded-full bg-[#800020] px-4 sm:px-8 py-3.5 font-heading text-[12.5px] min-[375px]:text-[13px] sm:text-sm font-semibold tracking-wide text-white whitespace-nowrap transition-colors hover:bg-[#66001A] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                    <span>SUBMITTING...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 shrink-0" />
                    <span>{baseConfig.submitLabel}</span>
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </main>

      <AnimatePresence>
        {validationToast && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-red-700 shadow-lg"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
            <span>{validationToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {successInfo && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-md rounded-3xl bg-white p-6 text-center sm:p-8"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-4 font-heading text-xl font-semibold text-[#1E1B18]">
                {baseConfig.successTitle}
              </h2>
              {successInfo.referenceNo && (
                <p className="mt-2 inline-block rounded-full bg-[#FDF2F4] px-3.5 py-1 text-xs font-medium text-[#800020]">
                  Reference: {successInfo.referenceNo}
                </p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-[#5C4448]">
                {successInfo.message || baseConfig.successDescription}
              </p>
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                <button
                  type="button"
                  onClick={() => setSuccessInfo(null)}
                  className="rounded-full bg-[#800020] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#66001A] cursor-pointer"
                >
                  Done
                </button>
                <Link
                  to="/products"
                  className="rounded-full bg-[#FAF4EC] px-6 py-2.5 text-sm font-medium text-[#2A1A1D] transition-colors hover:bg-[#EFE5DB]"
                >
                  Explore Products
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductEnquiryPage;
