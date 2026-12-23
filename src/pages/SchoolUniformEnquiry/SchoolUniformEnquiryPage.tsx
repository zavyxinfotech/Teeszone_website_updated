import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type FieldErrors } from 'react-hook-form';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Calendar,
  CalendarCheck2,
  CalendarDays,
  Check,
  CheckCircle2,
  Coins,
  FileCheck2,
  Info,
  Layers,
  Loader2,
  MapPin,
  PenTool,
  Phone,
  Send,
  Settings,
  Shirt,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { usePageSEO } from '@/hooks/usePageSEO';
import { Navbar } from '@/components/layout/Navbar';
import { TeesZoneDatePicker } from './components/TeesZoneDatePicker';
import '@/styles/schoolUniforms.css';
import { trackEvent } from '@/utils/analytics';
import { cn } from '@/lib/utils';
import {
  CURRENT_CHALLENGES_OPTIONS,
  DELIVERY_REQUIREMENT_OPTIONS,
  STUDENT_STRENGTH_RADIO_OPTIONS,
  UNIFORM_REQUIREMENT_OPTIONS,
  schoolEnquirySchema,
  type SchoolEnquirySchemaInput,
} from '@/lib/schoolUniformsValidation';
import { submitSchoolEnquiry } from '@/services/schoolEnquiryService';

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

const BENEFIT_HIGHLIGHTS = [
  { icon: Award, line1: 'Consistent', line2: 'Quality' },
  { icon: PenTool, line1: 'Custom', line2: 'Design Support' },
  { icon: Layers, line1: 'Right', line2: 'Fabric Selection' },
  { icon: CalendarCheck2, line1: 'Planned', line2: 'Delivery' },
] as const;

const MOBILE_STEP_MESSAGES = [
  {
    step: 1,
    icon: Sparkles,
    text: "Let's get started! Tell us about your school.",
  },
  {
    step: 2,
    icon: Shirt,
    text: 'Great! Now, tell us your uniform requirements.',
  },
  {
    step: 3,
    icon: Users,
    text: 'Almost there! How many students are you planning for?',
  },
  {
    step: 4,
    icon: Settings,
    text: 'Help us understand your current challenges.',
  },
  {
    step: 5,
    icon: Calendar,
    text: 'Final step! Let us know your delivery requirement.',
  },
] as const;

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

export function SchoolUniformEnquiryPage() {
  const isMobile = useIsMobileViewport();
  const shouldReduceMotion = useReducedMotion();
  const [mobileStep, setMobileStep] = useState<number>(0); // 0 = mobile hero, 1..5 = form steps
  const [startInteracted, setStartInteracted] = useState<boolean>(false);
  const [validationToast, setValidationToast] = useState<{ id: number; message: string } | null>(null);
  const [successToast, setSuccessToast] = useState<{ id: number } | null>(null);
  const [successInfo, setSuccessInfo] = useState<{ referenceNo?: string; message: string } | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const successToastTimerRef = useRef<number | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (successToastTimerRef.current !== null) {
        window.clearTimeout(successToastTimerRef.current);
      }
    };
  }, []);

  const showSuccessToast = () => {
    if (successToastTimerRef.current !== null) {
      window.clearTimeout(successToastTimerRef.current);
    }
    setSuccessToast({ id: Date.now() });
    successToastTimerRef.current = window.setTimeout(() => {
      setSuccessToast(null);
      successToastTimerRef.current = null;
    }, 3600);
  };

  const showValidationToast = (message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setValidationToast({ id: Date.now(), message });
    toastTimerRef.current = window.setTimeout(() => {
      setValidationToast(null);
      toastTimerRef.current = null;
    }, 3500);
  };

  usePageSEO({
    title: 'Plan Your School Uniform Requirement | TeesZone',
    description:
      'Share your school uniform details, student strength, challenges and delivery timeline to request a customised uniform proposal from TeesZone.',
    canonicalPath: '/school-uniform-enquiry',
    ogImage: 'https://www.teeszone.in/images/hero-school-students-desktop.jpg',
  });

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    reset,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<SchoolEnquirySchemaInput>({
    resolver: zodResolver(schoolEnquirySchema),
    defaultValues: {
      schoolName: '',
      contactPerson: '',
      mobileNumber: '',
      cityDistrict: '',
      uniformRequirements: [],
      studentStrength: '',
      currentChallenges: [],
      otherChallenge: '',
      deliveryRequirement: '',
      specificDeliveryDate: '',
      submissionToken: generateSubmissionToken(),
      website: '',
    },
  });

  const selectedUniforms = watch('uniformRequirements');
  const selectedStrength = watch('studentStrength');
  const selectedChallenges = watch('currentChallenges');
  const selectedDelivery = watch('deliveryRequirement');
  const hasOtherChallenge = selectedChallenges.includes('Other');
  const isSpecificDateSelected = selectedDelivery === 'Other Specific Date';

  const toggleCheckboxValue = (
    field: 'uniformRequirements' | 'currentChallenges',
    current: string[],
    option: string
  ) => {
    const exists = current.includes(option);
    const next = exists ? current.filter((item) => item !== option) : [...current, option];
    setValue(field, next, { shouldValidate: true });
    if (field === 'currentChallenges' && option === 'Other' && exists) {
      setValue('otherChallenge', '', { shouldValidate: true });
    }
  };

  const onSubmit = async (data: SchoolEnquirySchemaInput) => {
    setSubmitError(null);
    setSuccessToast(null);

    try {
      const result = await submitSchoolEnquiry(data);
      trackEvent('form_submit_success', {
        cta_location: 'school_uniform_enquiry_page',
        requirement_type: data.uniformRequirements.join(', '),
      });

      if (result.success) {
        showSuccessToast();
        setSuccessInfo({
          referenceNo: result.enquiryId ? `TZ-SCH-${String(result.enquiryId).padStart(5, '0')}` : undefined,
          message:
            result.message ||
            'Thank you! Your school uniform proposal request has been saved. Our team will contact you shortly.',
        });
        reset({
          schoolName: '',
          contactPerson: '',
          mobileNumber: '',
          cityDistrict: '',
          uniformRequirements: [],
          studentStrength: '',
          currentChallenges: [],
          otherChallenge: '',
          deliveryRequirement: '',
          specificDeliveryDate: '',
          submissionToken: generateSubmissionToken(),
          website: '',
        });
        setMobileStep(0);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to submit your proposal request right now. Please try again or call +91 75500 67704.'
      );
    }
  };

  const handleNextStep = async () => {
    let fieldsToValidate: (keyof SchoolEnquirySchemaInput)[] = [];
    if (mobileStep === 1) {
      fieldsToValidate = ['schoolName', 'contactPerson', 'mobileNumber', 'cityDistrict'];
    } else if (mobileStep === 2) {
      fieldsToValidate = ['uniformRequirements'];
    } else if (mobileStep === 3) {
      fieldsToValidate = ['studentStrength'];
    } else if (mobileStep === 4) {
      fieldsToValidate = ['currentChallenges', 'otherChallenge'];
    }

    const isValid = fieldsToValidate.length === 0 ? true : await trigger(fieldsToValidate);
    if (isValid) {
      setValidationToast(null);
      setMobileStep((prev) => Math.min(5, prev + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const parsed = schoolEnquirySchema.safeParse(getValues());
    if (!parsed.success) {
      const relevantIssue = parsed.error.issues.find((issue) =>
        fieldsToValidate.includes(issue.path[0] as keyof SchoolEnquirySchemaInput)
      );
      if (relevantIssue?.message) {
        showValidationToast(relevantIssue.message);
      }
    }
  };

  const onInvalidSubmit = (formErrors: FieldErrors<SchoolEnquirySchemaInput>) => {
    if (!isMobile) return;
    const priorityOrder: (keyof SchoolEnquirySchemaInput)[] = [
      'deliveryRequirement',
      'specificDeliveryDate',
      'schoolName',
      'contactPerson',
      'mobileNumber',
      'cityDistrict',
      'uniformRequirements',
      'studentStrength',
      'otherChallenge',
    ];
    for (const key of priorityOrder) {
      const err = formErrors[key];
      if (err?.message) {
        showValidationToast(String(err.message));
        return;
      }
    }
  };

  const handlePrevStep = () => {
    setMobileStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeMobileBanner = MOBILE_STEP_MESSAGES.find((item) => item.step === mobileStep);

  const inputBaseClass =
    'w-full rounded-t-md border-0 border-b border-[#E2D6CA] bg-[#FDF9F3]/75 px-3 py-2.5 text-[14px] font-normal text-[#0F172A] placeholder:text-[#64748B]/75 transition-colors focus:border-[#800020] focus:bg-[#FFFDF9] focus:outline-none focus:ring-0';

  return (
    <div className="school-uniforms-landing flex min-h-[100svh] w-full flex-col overflow-x-hidden bg-gradient-to-b from-[#FDF9F3] via-[#FCF6EE] to-[#FAF1E6] text-[#0F172A] selection:bg-[#800020] selection:text-white">
      {/* Floating Animated Success Toast Notification (independent of document flow) */}
      {successToast && (
        <div
          key={successToast.id}
          role="status"
          aria-live="polite"
          className="animate-toast-slide-down fixed left-3 right-3 top-14 z-[75] mx-auto flex max-w-sm items-center gap-3 rounded-xl border border-[#E2D6CA] border-l-4 border-l-[#800020] bg-[#FFFDF9]/95 px-4 py-3 text-[#0F172A] shadow-[0_12px_30px_rgba(89,6,26,0.16)] backdrop-blur-xs sm:left-auto sm:right-6 sm:top-6"
        >
          <CheckCircle2
            className="animate-success-check h-6 w-6 shrink-0 text-[#800020]"
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <p className="font-heading text-[13.5px] font-bold leading-snug text-[#59061A]">
              Proposal Submitted Successfully!
            </p>
            <p className="mt-0.5 text-[12.5px] leading-snug text-[#334155]">
              Thank you! Our team will contact you shortly.
            </p>
          </div>
        </div>
      )}

      {/* Mobile Top Slide-Down Validation Notification */}
      {isMobile && validationToast && (
        <div
          key={validationToast.id}
          role="alert"
          aria-live="assertive"
          className="animate-toast-slide-down fixed left-3 right-3 top-3 z-[70] mx-auto flex max-w-md items-center gap-2.5 rounded-xl border border-[#E2C799]/45 bg-[#6B021C] px-3.5 py-2.5 text-[13px] font-medium text-white shadow-[0_10px_28px_rgba(89,6,26,0.35)]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-[#E2C799]" aria-hidden="true" />
          <span className="truncate">{validationToast.message}</span>
        </div>
      )}

      {/* Shared Navbar on Mobile (matches Custom Corporate Polo T-Shirts enquiry form) */}
      {isMobile && <Navbar sticky forceSolid />}

      {/* Top Curved Burgundy Header & Hero Banner */}
      {isMobile ? (
        <header
          className={cn(
            'relative w-full overflow-hidden',
            mobileStep === 0 && 'flex flex-1 flex-col'
          )}
        >
          {/* Curved Burgundy Header Ribbon */}
          <div className="w-full overflow-hidden leading-none" aria-hidden="true">
            <svg
              viewBox="0 0 600 44"
              fill="none"
              preserveAspectRatio="none"
              className="block h-[18px] w-full"
            >
              <path d="M0 0 L600 0 L600 10 C420 42, 180 42, 0 28 Z" fill="#E8D2AF" opacity="0.75" />
              <path d="M0 0 L600 0 L600 4 C400 36, 160 36, 0 22 Z" fill="#800020" />
            </svg>
          </div>

          {/* Mobile Hero Section with School Background Image & Bottom-Center Start Enquiry Button (Step 0) */}
          {mobileStep === 0 && (
            <div
              className="relative z-10 flex flex-1 w-full flex-col justify-between overflow-hidden px-4 pb-[max(1.5rem,env(safe-area-inset-bottom,1.5rem))] pt-4"
              style={{
                backgroundImage: "url('/images/hero-school-students-mobile.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center 72%',
              }}
            >
              <div
                className="relative z-10"
                style={{
                  textShadow:
                    '0 1px 10px rgba(255, 253, 249, 0.92), 0 0 3px rgba(255, 253, 249, 0.95)',
                }}
              >
                <h1 className="font-heading text-[26px] font-semibold leading-[1.14] tracking-tight text-[#1E293B]">
                  Plan Your
                  <span className="mt-0.5 block font-semibold text-[#800020]">
                    School Uniform Requirement
                  </span>
                </h1>
                <p className="mt-2 max-w-[310px] text-[13.5px] font-medium leading-relaxed text-[#0F172A]">
                  Share a few details and let our team suggest the best uniform solution for your school.
                </p>
              </div>

              {/* Start Enquiry Button horizontally centered at the bottom of the Hero Section */}
              <div className="relative z-10 mt-auto flex justify-center pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setStartInteracted(true);
                    setMobileStep(1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onMouseEnter={() => setStartInteracted(true)}
                  className={cn(
                    'inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#800020] px-8 py-2.5 font-heading text-[14.5px] font-semibold text-white shadow-[0_8px_20px_rgba(89,6,26,0.3)] transition-colors duration-200 hover:bg-[#6B021C] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800020] focus-visible:ring-offset-2',
                    !startInteracted && 'animate-start-enquiry-pulse'
                  )}
                >
                  <span>Start Enquiry</span>
                  <ArrowRight className="h-4.5 w-4.5 stroke-[2.2]" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </header>
      ) : (
        <header className="relative w-full overflow-hidden">
          {/* Top-left curved burgundy ribbon shape matching reference */}
          <div className="relative z-10 flex w-full items-start justify-between">
            <div className="relative w-[82%] sm:w-[58%] lg:w-[46%]">
              <svg
                viewBox="0 0 600 130"
                fill="none"
                preserveAspectRatio="none"
                className="block h-[86px] w-full sm:h-[108px] lg:h-[124px]"
                aria-hidden="true"
              >
                <path
                  d="M0 0 L600 0 C475 55, 290 120, 0 118 Z"
                  fill="#E8D2AF"
                  opacity="0.7"
                />
                <path
                  d="M0 0 L565 0 C435 58, 260 112, 0 110 Z"
                  fill="#800020"
                />
                <path
                  d="M0 0 L430 0 C310 52, 165 88, 0 92 Z"
                  fill="#6B021C"
                  opacity="0.75"
                />
              </svg>

              <Link
                to="/"
                aria-label="TeesZone Home"
                className="absolute left-4 top-3.5 inline-flex items-center sm:left-8 sm:top-4 lg:left-12 lg:top-5"
              >
                <img
                  src="/assets/logo/teeszone-logo.webp"
                  alt="TeesZone — Elevate your style with custom tees"
                  className="h-9 w-auto object-contain brightness-0 invert sm:h-11 lg:h-[52px]"
                />
              </Link>
            </div>
          </div>

          {/* Desktop & Tablet Blended Right-Side Student Visual (Image 3) */}
          <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[54%] overflow-hidden md:block lg:w-[52%]">
            <img
              src="/images/hero-school-students-desktop.jpg"
              alt="Students wearing TeesZone custom school uniforms in front of school building"
              className="h-full w-full object-cover object-[58%_22%]"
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

          {/* Main Header Copy */}
          <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 pb-5 pt-2 sm:px-6 sm:pb-6 lg:px-10 lg:pb-8">
            <div className="max-w-xl md:max-w-[50%]">
              <h1 className="font-heading text-[26px] font-semibold leading-[1.15] tracking-tight text-[#1E293B] sm:text-[34px] lg:text-[40px]">
                Plan Your
                <span className="mt-0.5 block font-semibold text-[#800020]">
                  School Uniform Requirement
                </span>
              </h1>
              <p className="mt-2.5 max-w-lg text-[14px] font-normal leading-relaxed text-[#334155] sm:text-[15.5px]">
                Share a few details and let our team suggest the best uniform solution for your school.
              </p>
            </div>

            {/* Four Benefit Highlights Strip */}
            <div className="mt-6 grid grid-cols-2 divide-y divide-[#EFE4D8] rounded-xl bg-[#FFFDF9]/85 backdrop-blur-xs sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {BENEFIT_HIGHLIGHTS.map((item) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={item.line2}
                    className="flex items-center gap-3 px-4 py-3 sm:justify-center sm:px-3 sm:py-3.5"
                  >
                    <IconComp
                      className="h-5 w-5 shrink-0 stroke-[1.6] text-[#800020] sm:h-6 sm:w-6"
                      aria-hidden="true"
                    />
                    <div className="leading-tight">
                      <span className="block text-[12.5px] font-medium text-[#1E293B] sm:text-[13px]">
                        {item.line1}
                      </span>
                      <span className="block text-[12.5px] font-medium text-[#1E293B] sm:text-[13px]">
                        {item.line2}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </header>
      )}

      {/* Main Full-Width Form Section */}
      <main
        className={cn(
          'mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10',
          isMobile
            ? mobileStep === 0 && !submitError
              ? 'hidden'
              : 'flex flex-1 flex-col pb-4 pt-2'
            : 'flex-1 pb-12 pt-2 lg:pb-16'
        )}
      >

        {submitError && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-[14px] text-red-900"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
            <div>
              <p className="font-semibold">Unable to Submit Proposal Request</p>
              <p className="mt-0.5 text-[13.5px]">{submitError}</p>
            </div>
          </div>
        )}

        {isMobile ? (
          mobileStep >= 1 && (
            <div className="mx-auto w-full max-w-md pt-0.5">
              {/* Minimal Encouraging Message (no background, border, or card styling) */}
              {activeMobileBanner && (
                <div className="mb-2.5 flex items-center gap-2 px-0.5">
                  <activeMobileBanner.icon
                    className="h-4 w-4 shrink-0 stroke-[1.8] text-[#800020]"
                    aria-hidden="true"
                  />
                  <p className="text-[13px] font-medium leading-snug text-[#59061A]">
                    {activeMobileBanner.text}
                  </p>
                </div>
              )}

              {/* 1–5 Progress Indicator */}
              <nav aria-label="Form progress" className="mb-3 px-0.5">
                <ol className="flex items-center justify-between">
                  {[1, 2, 3, 4, 5].map((stepNum, idx) => {
                    const isCompleted = stepNum < mobileStep;
                    const isCurrent = stepNum === mobileStep;
                    return (
                      <React.Fragment key={stepNum}>
                        <li className="flex items-center">
                          <span
                            aria-current={isCurrent ? 'step' : undefined}
                            className={cn(
                              'flex h-7 w-7 items-center justify-center rounded-full font-heading text-[12px] font-bold transition-colors',
                              isCompleted || isCurrent
                                ? 'bg-[#800020] text-white shadow-xs'
                                : 'bg-[#F3EAE0] text-[#64748B]'
                            )}
                          >
                            {isCompleted ? (
                              <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                            ) : (
                              stepNum
                            )}
                          </span>
                        </li>
                        {idx < 4 && (
                          <li
                            aria-hidden="true"
                            className={cn(
                              'mx-1.5 h-[2px] flex-1 rounded-full transition-colors',
                              stepNum < mobileStep ? 'bg-[#800020]' : 'bg-[#E8D8C8]'
                            )}
                          />
                        )}
                      </React.Fragment>
                    );
                  })}
                </ol>
              </nav>

              <form onSubmit={handleSubmit(onSubmit, onInvalidSubmit)} noValidate className="space-y-3">
                {/* Honeypot anti-spam trap */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-trap">Website</label>
                  <input id="website-trap" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
                </div>

                {/* Step 1: School Details */}
                {mobileStep === 1 && (
                  <section className="rounded-2xl bg-[#FFFDF9]/95 p-4 shadow-xs">
                    <SectionRibbon title="1. School Details" />

                    <div className="space-y-2.5">
                      <div>
                        <label
                          htmlFor="schoolName"
                          className="mb-0.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#1E293B]"
                        >
                          <Building2 className="h-3.5 w-3.5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                          <span>School Name</span>
                          <span className="text-[#800020]">*</span>
                        </label>
                        <input
                          id="schoolName"
                          type="text"
                          placeholder="Enter your school or institution name"
                          aria-invalid={Boolean(errors.schoolName)}
                          className={cn(inputBaseClass, 'py-2', errors.schoolName && 'border-red-500')}
                          {...register('schoolName')}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contactPerson"
                          className="mb-0.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#1E293B]"
                        >
                          <UserCheck className="h-3.5 w-3.5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                          <span>Contact Person &amp; Designation</span>
                          <span className="text-[#800020]">*</span>
                        </label>
                        <input
                          id="contactPerson"
                          type="text"
                          placeholder="e.g. Rajesh Kumar – Principal"
                          aria-invalid={Boolean(errors.contactPerson)}
                          className={cn(inputBaseClass, 'py-2', errors.contactPerson && 'border-red-500')}
                          {...register('contactPerson')}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="mobileNumber"
                          className="mb-0.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#1E293B]"
                        >
                          <Phone className="h-3.5 w-3.5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                          <span>Mobile Number</span>
                          <span className="text-[#800020]">*</span>
                        </label>
                        <div className="flex items-stretch">
                          <span className="inline-flex items-center rounded-tl-md border-b border-r border-[#E2D6CA] bg-[#FAF1E4]/80 px-2.5 text-[13px] font-semibold text-[#59061A]">
                            +91
                          </span>
                          <input
                            id="mobileNumber"
                            type="tel"
                            inputMode="tel"
                            placeholder="Enter 10-digit mobile number"
                            aria-invalid={Boolean(errors.mobileNumber)}
                            className={cn(
                              inputBaseClass,
                              'rounded-tl-none py-2',
                              errors.mobileNumber && 'border-red-500'
                            )}
                            {...register('mobileNumber')}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="cityDistrict"
                          className="mb-0.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#1E293B]"
                        >
                          <MapPin className="h-3.5 w-3.5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                          <span>City / District</span>
                          <span className="text-[#800020]">*</span>
                        </label>
                        <input
                          id="cityDistrict"
                          type="text"
                          placeholder="e.g. Erode, Tamil Nadu"
                          aria-invalid={Boolean(errors.cityDistrict)}
                          className={cn(inputBaseClass, 'py-2', errors.cityDistrict && 'border-red-500')}
                          {...register('cityDistrict')}
                        />
                      </div>
                    </div>
                  </section>
                )}

                {/* Step 2: Uniform Requirement */}
                {mobileStep === 2 && (
                  <section className="rounded-2xl bg-[#FFFDF9]/95 p-5 shadow-xs">
                    <SectionRibbon title="2. Uniform Requirement" />

                    <p className="mb-3.5 text-[13.5px] font-normal text-[#475569]">
                      Select all that apply <span className="text-[#800020]">*</span>
                    </p>

                    <div className="space-y-3.5">
                      {UNIFORM_REQUIREMENT_OPTIONS.map((option) => {
                        const isChecked = selectedUniforms.includes(option.value);
                        return (
                          <label
                            key={option.value}
                            className="group flex min-h-[44px] cursor-pointer items-start gap-3 select-none"
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() =>
                                toggleCheckboxValue('uniformRequirements', selectedUniforms, option.value)
                              }
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={cn(
                                'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors',
                                isChecked
                                  ? 'border-[#800020] bg-[#800020] text-white'
                                  : 'border-[#800020]/70 bg-white text-transparent group-hover:border-[#800020]'
                              )}
                            >
                              {isChecked && <Check className="h-3.5 w-3.5 stroke-[2.75]" />}
                            </span>
                            <span className="leading-snug">
                              <span className="block text-[14px] font-medium text-[#0F172A]">
                                {option.title}
                              </span>
                              <span className="block text-[12.5px] font-normal text-[#475569]">
                                {option.subtitle}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Step 3: Approximate Student Strength (Options first, Image 2 centered below) */}
                {mobileStep === 3 && (
                  <section className="rounded-2xl bg-[#FFFDF9]/95 p-4 shadow-xs">
                    <SectionRibbon title="3. Approximate Student Strength" />

                    <div className="space-y-2">
                      {STUDENT_STRENGTH_RADIO_OPTIONS.map((option) => {
                        const isSelected = selectedStrength === option;
                        return (
                          <label
                            key={option}
                            className="group flex min-h-[36px] cursor-pointer items-center gap-3 select-none"
                          >
                            <input
                              type="radio"
                              value={option}
                              checked={isSelected}
                              onChange={() =>
                                setValue('studentStrength', option, { shouldValidate: true })
                              }
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={cn(
                                'flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors',
                                isSelected
                                  ? 'bg-[#800020]/15'
                                  : 'bg-[#F3EAE0] group-hover:bg-[#EBDCCF]'
                              )}
                            >
                              {isSelected && <span className="h-2.5 w-2.5 rounded-full bg-[#800020]" />}
                            </span>
                            <span className="text-[14px] font-medium text-[#0F172A]">{option}</span>
                          </label>
                        );
                      })}
                    </div>

                    {/* Supplied Image 2 centered below the four options */}
                    <div className="mt-3 flex justify-center">
                      <img
                        src="/images/enquiry-uniform-box.png"
                        alt="TeesZone custom school uniforms box"
                        className="h-32 w-auto max-w-[220px] object-contain"
                      />
                    </div>
                  </section>
                )}

                {/* Step 4: Current Challenges */}
                {mobileStep === 4 && (
                  <section className="rounded-2xl bg-[#FFFDF9]/95 p-5 shadow-xs">
                    <SectionRibbon title="4. Current Challenges" />

                    <p className="mb-3 text-[13.5px] font-normal text-[#475569]">
                      What challenges do you face? Select all that apply
                    </p>

                    <div className="space-y-2">
                      {CURRENT_CHALLENGES_OPTIONS.map((challenge) => {
                        const isChecked = selectedChallenges.includes(challenge);
                        return (
                          <label
                            key={challenge}
                            className="group flex min-h-[38px] cursor-pointer items-center gap-3 select-none"
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() =>
                                toggleCheckboxValue('currentChallenges', selectedChallenges, challenge)
                              }
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={cn(
                                'flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors',
                                isChecked
                                  ? 'border-[#800020] bg-[#800020] text-white'
                                  : 'border-[#800020]/70 bg-white text-transparent group-hover:border-[#800020]'
                              )}
                            >
                              {isChecked && <Check className="h-3.5 w-3.5 stroke-[2.75]" />}
                            </span>
                            <span className="text-[14px] font-medium text-[#0F172A]">
                              {challenge === 'Other' ? 'Other (please specify)' : challenge}
                            </span>
                          </label>
                        );
                      })}
                    </div>

                    {hasOtherChallenge && (
                      <div className="mt-2.5">
                        <label
                          htmlFor="otherChallenge"
                          className="mb-1 block text-[12px] font-medium text-[#59061A]"
                        >
                          Specify Challenge <span className="text-[#800020]">*</span>
                        </label>
                        <input
                          id="otherChallenge"
                          type="text"
                          placeholder="Please describe your specific uniform challenge..."
                          aria-invalid={Boolean(errors.otherChallenge)}
                          className={cn(inputBaseClass, 'py-2', errors.otherChallenge && 'border-red-500')}
                          {...register('otherChallenge')}
                        />
                      </div>
                    )}
                  </section>
                )}

                {/* Step 5: Delivery Requirement & Order & Service Terms */}
                {mobileStep === 5 && (
                  <div className="space-y-3">
                    <section className="rounded-2xl bg-[#FFFDF9]/95 p-4 shadow-xs">
                      <SectionRibbon title="5. Delivery Requirement" />

                      <div className="space-y-2">
                        {DELIVERY_REQUIREMENT_OPTIONS.map((option) => {
                          const isSelected = selectedDelivery === option;
                          return (
                            <div key={option}>
                              <label className="group flex min-h-[36px] cursor-pointer items-center gap-3 select-none">
                                <input
                                  type="radio"
                                  value={option}
                                  checked={isSelected}
                                  onChange={() => {
                                    setValue('deliveryRequirement', option, { shouldValidate: true });
                                    if (option !== 'Other Specific Date') {
                                      setValue('specificDeliveryDate', '', { shouldValidate: true });
                                    }
                                  }}
                                  className="sr-only"
                                />
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors',
                                    isSelected
                                      ? 'bg-[#800020]/15'
                                      : 'bg-[#F3EAE0] group-hover:bg-[#EBDCCF]'
                                  )}
                                >
                                  {isSelected && <span className="h-2.5 w-2.5 rounded-full bg-[#800020]" />}
                                </span>
                                <span className="text-[14px] font-medium text-[#0F172A]">{option}</span>
                              </label>

                              {option === 'Other Specific Date' && isSpecificDateSelected && (
                                <div className="mt-1.5 pl-8">
                                  <label
                                    htmlFor="specificDeliveryDate"
                                    className="mb-1 block text-[12px] font-medium text-[#59061A]"
                                  >
                                    Select Target Date <span className="text-[#800020]">*</span>
                                  </label>
                                  <TeesZoneDatePicker
                                    id="specificDeliveryDate"
                                    value={watch('specificDeliveryDate') || ''}
                                    min={new Date().toISOString().split('T')[0]}
                                    hasError={Boolean(errors.specificDeliveryDate)}
                                    onChange={(val) =>
                                      setValue('specificDeliveryDate', val, { shouldValidate: true })
                                    }
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Order & Service Terms inside Step 5 matching Reference Image 1 */}
                      <div className="mt-3.5 border-t border-[#EFE4D8] pt-3">
                        <div className="mb-2.5 inline-flex items-center gap-2 rounded-full bg-[#FAF1E4] px-3 py-1">
                          <FileCheck2 className="h-3.5 w-3.5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                          <h2 className="font-heading text-[13px] font-semibold text-[#800020]">
                            Order &amp; Service Terms
                          </h2>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div className="space-y-0.5">
                            <Coins className="h-3.5 w-3.5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                            <h3 className="font-heading text-[11.5px] font-semibold text-[#800020]">
                              Payment Terms
                            </h3>
                            <p className="text-[10.5px] font-semibold leading-snug text-[#1E293B]">
                              50% advance on order confirmation, 50% before dispatch.
                            </p>
                          </div>

                          <div className="space-y-0.5">
                            <BadgeCheck className="h-3.5 w-3.5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                            <h3 className="font-heading text-[11.5px] font-semibold text-[#800020]">
                              Logo &amp; Design
                            </h3>
                            <p className="text-[10.5px] font-normal leading-snug text-[#334155]">
                              Production will start after your final approval.
                            </p>
                          </div>

                          <div className="space-y-0.5">
                            <CalendarDays className="h-3.5 w-3.5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                            <h3 className="font-heading text-[11.5px] font-semibold text-[#800020]">
                              Production Timeline
                            </h3>
                            <p className="text-[10.5px] font-normal leading-snug text-[#334155]">
                              Depends on order quantity and final approval.
                            </p>
                          </div>
                        </div>

                        <div className="mt-2.5 flex items-start gap-2 rounded-lg bg-[#FDF9F3] px-2.5 py-1.5 text-[11px] font-normal text-[#334155]">
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                          <p>
                            <span className="font-medium text-[#1E293B]">Other Terms:</span> Fabric and
                            specifications as per approval.{' '}
                            <span className="mx-1 text-[#CBD5E1]">|</span> Delivery as per agreed schedule.
                          </p>
                        </div>
                      </div>
                    </section>
                  </div>
                )}

                {/* Mobile Step Navigation */}
                {mobileStep < 5 ? (
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      disabled={mobileStep === 1}
                      className={cn(
                        'inline-flex min-h-[44px] min-w-[116px] items-center justify-center gap-2 rounded-full border px-5 py-2.5 font-heading text-[13.5px] font-semibold transition-colors',
                        mobileStep === 1
                          ? 'cursor-not-allowed border-[#E8DCD2] bg-[#F5EDE4]/70 text-[#94A3B8]'
                          : 'border-[#E2D6CA] bg-white text-[#59061A] hover:bg-[#FAF1E4]'
                      )}
                    >
                      {mobileStep > 1 && <ArrowLeft className="h-4 w-4 stroke-[2]" aria-hidden="true" />}
                      <span>Previous</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="inline-flex min-h-[44px] min-w-[126px] items-center justify-center gap-2 rounded-full bg-[#800020] px-6 py-2.5 font-heading text-[13.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#6B021C] active:scale-[0.98]"
                    >
                      <span>Next</span>
                      <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-[#800020] px-6 py-3 font-heading text-[15px] font-semibold text-white shadow-soft transition-colors hover:bg-[#6B021C] disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                          <span>Submitting Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4.5 w-4.5 stroke-[1.9]" aria-hidden="true" />
                          <span>Submit Enquiry</span>
                        </>
                      )}
                    </button>

                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full px-4 py-1.5 font-heading text-[13px] font-semibold text-[#59061A] transition-colors hover:bg-[#FAF1E4]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
                        <span>Previous</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          )
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
          {/* Honeypot anti-spam trap */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website-trap">Website</label>
            <input id="website-trap" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
          </div>

          {/* Row 1: Section 1 (School Details) & Section 2 (Uniform Requirement) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Section 1: School Details */}
            <section className="rounded-2xl bg-[#FFFDF9]/85 p-5 sm:p-6">
              <SectionRibbon title="1. School Details" />

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="schoolName"
                    className="mb-1 flex items-center gap-1.5 text-[13px] font-medium text-[#1E293B]"
                  >
                    <Building2 className="h-3.5 w-3.5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                    <span>School Name</span>
                    <span className="text-[#800020]">*</span>
                  </label>
                  <input
                    id="schoolName"
                    type="text"
                    placeholder="Enter your school or institution name"
                    aria-invalid={Boolean(errors.schoolName)}
                    className={cn(inputBaseClass, errors.schoolName && 'border-red-500')}
                    {...register('schoolName')}
                  />
                  {errors.schoolName && (
                    <p role="alert" className="mt-1 text-[12px] font-medium text-red-600">
                      {errors.schoolName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contactPerson"
                    className="mb-1 flex items-center gap-1.5 text-[13px] font-medium text-[#1E293B]"
                  >
                    <UserCheck className="h-3.5 w-3.5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                    <span>Contact Person &amp; Designation</span>
                    <span className="text-[#800020]">*</span>
                  </label>
                  <input
                    id="contactPerson"
                    type="text"
                    placeholder="e.g. Rajesh Kumar – Principal / Correspondent"
                    aria-invalid={Boolean(errors.contactPerson)}
                    className={cn(inputBaseClass, errors.contactPerson && 'border-red-500')}
                    {...register('contactPerson')}
                  />
                  {errors.contactPerson && (
                    <p role="alert" className="mt-1 text-[12px] font-medium text-red-600">
                      {errors.contactPerson.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="mb-1 flex items-center gap-1.5 text-[13px] font-medium text-[#1E293B]"
                  >
                    <Phone className="h-3.5 w-3.5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                    <span>Mobile Number</span>
                    <span className="text-[#800020]">*</span>
                  </label>
                  <input
                    id="mobileNumber"
                    type="tel"
                    inputMode="tel"
                    placeholder="+91 10-digit mobile number"
                    aria-invalid={Boolean(errors.mobileNumber)}
                    className={cn(inputBaseClass, errors.mobileNumber && 'border-red-500')}
                    {...register('mobileNumber')}
                  />
                  {errors.mobileNumber && (
                    <p role="alert" className="mt-1 text-[12px] font-medium text-red-600">
                      {errors.mobileNumber.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cityDistrict"
                    className="mb-1 flex items-center gap-1.5 text-[13px] font-medium text-[#1E293B]"
                  >
                    <MapPin className="h-3.5 w-3.5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                    <span>City / District</span>
                    <span className="text-[#800020]">*</span>
                  </label>
                  <input
                    id="cityDistrict"
                    type="text"
                    placeholder="e.g. Erode, Tamil Nadu"
                    aria-invalid={Boolean(errors.cityDistrict)}
                    className={cn(inputBaseClass, errors.cityDistrict && 'border-red-500')}
                    {...register('cityDistrict')}
                  />
                  {errors.cityDistrict && (
                    <p role="alert" className="mt-1 text-[12px] font-medium text-red-600">
                      {errors.cityDistrict.message}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Section 2: Uniform Requirement */}
            <section className="rounded-2xl bg-[#FFFDF9]/85 p-5 sm:p-6">
              <SectionRibbon title="2. Uniform Requirement" />

              <p className="mb-3.5 text-[13.5px] font-normal text-[#475569]">
                Select all that apply <span className="text-[#800020]">*</span>
              </p>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1 space-y-3.5">
                  {UNIFORM_REQUIREMENT_OPTIONS.map((option) => {
                    const isChecked = selectedUniforms.includes(option.value);
                    return (
                      <label
                        key={option.value}
                        className="group flex min-h-[44px] cursor-pointer items-start gap-3 select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() =>
                            toggleCheckboxValue('uniformRequirements', selectedUniforms, option.value)
                          }
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={cn(
                            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded transition-colors',
                            isChecked
                              ? 'bg-[#800020] text-white'
                              : 'bg-[#F3EAE0] text-transparent group-hover:bg-[#EBDCCF]'
                          )}
                        >
                          {isChecked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                        </span>
                        <span className="leading-snug">
                          <span className="block text-[14px] font-medium text-[#0F172A]">
                            {option.title}
                          </span>
                          <span className="block text-[13px] font-normal text-[#475569]">
                            {option.subtitle}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>

                {/* Supplied School Uniform Box Illustration */}
                <div className="hidden shrink-0 sm:block sm:w-[165px] lg:w-[190px]" aria-hidden="true">
                  <img
                    src="/images/enquiry-uniform-box.png"
                    alt="TeesZone custom school uniforms box"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>

              {errors.uniformRequirements && (
                <p role="alert" className="mt-2.5 text-[12px] font-medium text-red-600">
                  {errors.uniformRequirements.message}
                </p>
              )}
            </section>
          </div>

          {/* Row 2: Section 3 (Approximate Student Strength) & Section 4 (Current Challenges) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Section 3: Approximate Student Strength */}
            <section className="rounded-2xl bg-[#FFFDF9]/85 p-5 sm:p-6">
              <SectionRibbon title="3. Approximate Student Strength" />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-3">
                  {STUDENT_STRENGTH_RADIO_OPTIONS.map((option) => {
                    const isSelected = selectedStrength === option;
                    return (
                      <label
                        key={option}
                        className="group flex min-h-[40px] cursor-pointer items-center gap-3 select-none"
                      >
                        <input
                          type="radio"
                          value={option}
                          checked={isSelected}
                          onChange={() =>
                            setValue('studentStrength', option, { shouldValidate: true })
                          }
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={cn(
                            'flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors',
                            isSelected
                              ? 'bg-[#800020]/15'
                              : 'bg-[#F3EAE0] group-hover:bg-[#EBDCCF]'
                          )}
                        >
                          {isSelected && <span className="h-2.5 w-2.5 rounded-full bg-[#800020]" />}
                        </span>
                        <span className="text-[14.5px] font-medium text-[#0F172A]">{option}</span>
                      </label>
                    );
                  })}
                </div>

                {/* Refined Architectural Three-Person Uniform Composition */}
                <div
                  className="mx-auto w-[200px] shrink-0 sm:mx-0 sm:w-[215px] lg:w-[235px]"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 240 165" fill="none" className="h-auto w-full">
                    {/* Soft warm architectural halo */}
                    <ellipse cx="120" cy="144" rx="94" ry="12" fill="#F2E6D7" />
                    <circle cx="120" cy="78" r="64" fill="#FAF2E7" />

                    {/* Left student figure */}
                    <g>
                      <path
                        d="M26 140 C26 108, 42 93, 62 93 C82 93, 94 108, 94 140 Z"
                        fill="#EAD4B8"
                        stroke="#800020"
                        strokeWidth="1.7"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="60"
                        cy="66"
                        r="16.5"
                        fill="#FFFDF9"
                        stroke="#800020"
                        strokeWidth="1.7"
                      />
                      <path
                        d="M44 63 C46 50, 74 50, 76 63"
                        fill="#C89F72"
                        stroke="#800020"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M50 94 L60 105 L70 94"
                        fill="#FFFDF9"
                        stroke="#800020"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <line x1="60" y1="105" x2="60" y2="124" stroke="#800020" strokeWidth="1.4" strokeLinecap="round" />
                    </g>

                    {/* Right student figure */}
                    <g>
                      <path
                        d="M146 140 C146 108, 158 93, 178 93 C198 93, 214 108, 214 140 Z"
                        fill="#EAD4B8"
                        stroke="#800020"
                        strokeWidth="1.7"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="180"
                        cy="66"
                        r="16.5"
                        fill="#FFFDF9"
                        stroke="#800020"
                        strokeWidth="1.7"
                      />
                      <path
                        d="M164 63 C167 49, 193 49, 196 63"
                        fill="#C89F72"
                        stroke="#800020"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M170 94 L180 105 L190 94"
                        fill="#FFFDF9"
                        stroke="#800020"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <line x1="180" y1="105" x2="180" y2="124" stroke="#800020" strokeWidth="1.4" strokeLinecap="round" />
                    </g>

                    {/* Center primary student figure (prominent foreground) */}
                    <g>
                      <path
                        d="M72 146 C72 104, 92 84, 120 84 C148 84, 168 104, 168 146 Z"
                        fill="#800020"
                        stroke="#59061A"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                      {/* Uniform blazer lapels & crisp shirt collar */}
                      <path
                        d="M104 85 L120 112 L136 85 Z"
                        fill="#FFFDF9"
                        stroke="#59061A"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M120 96 L116 122 L120 128 L124 122 Z"
                        fill="#E2C799"
                      />
                      {/* Subtle school crest emblem */}
                      <rect
                        x="136"
                        y="108"
                        width="11"
                        height="13"
                        rx="3"
                        fill="#E2C799"
                        opacity="0.95"
                      />
                      <circle
                        cx="120"
                        cy="52"
                        r="20.5"
                        fill="#FFFDF9"
                        stroke="#59061A"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M100 49 C103 31, 137 31, 140 49 C132 43, 108 43, 100 49 Z"
                        fill="#59061A"
                      />
                    </g>
                  </svg>
                </div>
              </div>

              {errors.studentStrength && (
                <p role="alert" className="mt-2.5 text-[12px] font-medium text-red-600">
                  {errors.studentStrength.message}
                </p>
              )}
            </section>

            {/* Section 4: Current Challenges */}
            <section className="rounded-2xl bg-[#FFFDF9]/85 p-5 sm:p-6">
              <SectionRibbon title="4. Current Challenges" />

              <p className="mb-3.5 text-[13.5px] font-normal text-[#475569]">
                What challenges do you face? Select all that apply
              </p>

              <div className="grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
                {CURRENT_CHALLENGES_OPTIONS.map((challenge) => {
                  const isChecked = selectedChallenges.includes(challenge);
                  return (
                    <label
                      key={challenge}
                      className="group flex min-h-[40px] cursor-pointer items-center gap-2.5 select-none"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() =>
                          toggleCheckboxValue('currentChallenges', selectedChallenges, challenge)
                        }
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex h-5 w-5 shrink-0 items-center justify-center rounded transition-colors',
                          isChecked
                            ? 'bg-[#800020] text-white'
                            : 'bg-[#F3EAE0] text-transparent group-hover:bg-[#EBDCCF]'
                        )}
                      >
                        {isChecked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                      </span>
                      <span className="text-[14px] font-medium text-[#0F172A]">
                        {challenge === 'Other' ? 'Other (please specify)' : challenge}
                      </span>
                    </label>
                  );
                })}
              </div>

              {hasOtherChallenge && (
                <div className="mt-3.5">
                  <label
                    htmlFor="otherChallenge"
                    className="mb-1 block text-[12.5px] font-medium text-[#59061A]"
                  >
                    Specify Challenge <span className="text-[#800020]">*</span>
                  </label>
                  <input
                    id="otherChallenge"
                    type="text"
                    placeholder="Please describe your specific uniform challenge..."
                    aria-invalid={Boolean(errors.otherChallenge)}
                    className={cn(inputBaseClass, errors.otherChallenge && 'border-red-500')}
                    {...register('otherChallenge')}
                  />
                  {errors.otherChallenge && (
                    <p role="alert" className="mt-1 text-[12px] font-medium text-red-600">
                      {errors.otherChallenge.message}
                    </p>
                  )}
                </div>
              )}
            </section>
          </div>

          {/* Row 3: Section 5 (Delivery Requirement) & Section 6 (Order & Service Terms) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Section 5: Delivery Requirement */}
            <section className="rounded-2xl bg-[#FFFDF9]/85 p-5 sm:p-6 lg:col-span-5">
              <SectionRibbon title="5. Delivery Requirement" />

              <div className="space-y-3">
                {DELIVERY_REQUIREMENT_OPTIONS.map((option) => {
                  const isSelected = selectedDelivery === option;
                  return (
                    <div key={option}>
                      <label className="group flex min-h-[42px] cursor-pointer items-center gap-3 select-none">
                        <input
                          type="radio"
                          value={option}
                          checked={isSelected}
                          onChange={() => {
                            setValue('deliveryRequirement', option, { shouldValidate: true });
                            if (option !== 'Other Specific Date') {
                              setValue('specificDeliveryDate', '', { shouldValidate: true });
                            }
                          }}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={cn(
                            'flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors',
                            isSelected
                              ? 'bg-[#800020]/15'
                              : 'bg-[#F3EAE0] group-hover:bg-[#EBDCCF]'
                          )}
                        >
                          {isSelected && <span className="h-2.5 w-2.5 rounded-full bg-[#800020]" />}
                        </span>
                        <span className="text-[14.5px] font-medium text-[#0F172A]">{option}</span>
                      </label>

                      {option === 'Other Specific Date' && isSpecificDateSelected && (
                        <div className="mt-2 pl-8">
                          <label
                            htmlFor="specificDeliveryDate"
                            className="mb-1 block text-[12px] font-medium text-[#59061A]"
                          >
                            Select Target Date <span className="text-[#800020]">*</span>
                          </label>
                          <input
                            id="specificDeliveryDate"
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            aria-invalid={Boolean(errors.specificDeliveryDate)}
                            className={cn(
                              inputBaseClass,
                              'max-w-xs',
                              errors.specificDeliveryDate && 'border-red-500'
                            )}
                            {...register('specificDeliveryDate')}
                          />
                          {errors.specificDeliveryDate && (
                            <p role="alert" className="mt-1 text-[12px] font-medium text-red-600">
                              {errors.specificDeliveryDate.message}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {errors.deliveryRequirement && (
                <p role="alert" className="mt-2.5 text-[12px] font-medium text-red-600">
                  {errors.deliveryRequirement.message}
                </p>
              )}
            </section>

            {/* Section 6: Order & Service Terms */}
            <section className="flex flex-col justify-between rounded-2xl bg-[#FFFDF9]/85 p-5 sm:p-6 lg:col-span-7">
              <div>
                <div className="mb-5 inline-flex items-center gap-2.5 rounded-full bg-[#FAF1E4] px-4 py-1.5">
                  <FileCheck2 className="h-4 w-4 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                  <h2 className="font-heading text-[15px] font-semibold text-[#800020] sm:text-[16px]">
                    Order &amp; Service Terms
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div className="space-y-1.5">
                    <Coins className="h-5 w-5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                    <h3 className="font-heading text-[14px] font-semibold text-[#800020]">
                      Payment Terms
                    </h3>
                    <p className="text-[13px] font-semibold leading-relaxed text-[#1E293B]">
                      50% advance on order confirmation, 50% before dispatch.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <BadgeCheck className="h-5 w-5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                    <h3 className="font-heading text-[14px] font-semibold text-[#800020]">
                      Logo &amp; Design
                    </h3>
                    <p className="text-[13px] font-normal leading-relaxed text-[#334155]">
                      Production will start after your final approval.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <CalendarDays className="h-5 w-5 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                    <h3 className="font-heading text-[14px] font-semibold text-[#800020]">
                      Production Timeline
                    </h3>
                    <p className="text-[13px] font-normal leading-relaxed text-[#334155]">
                      Depends on order quantity and final approval.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-lg bg-[#FDF9F3] px-3.5 py-2.5 text-[12.5px] font-normal text-[#334155]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#800020]" aria-hidden="true" />
                <p>
                  <span className="font-medium text-[#1E293B]">Other Terms:</span> Fabric and
                  specifications as per approval. <span className="mx-1.5 text-[#CBD5E1]">|</span>{' '}
                  Delivery as per agreed schedule.
                </p>
              </div>
            </section>
          </div>

          {/* Final Centered CTA Button */}
          <div className="flex flex-col items-center pt-3">
            <div className="relative inline-flex w-full items-center justify-center sm:w-auto">
              <span
                aria-hidden="true"
                className="hidden h-10 w-6 bg-[#E2C799] sm:block"
                style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-lg bg-[#800020] px-10 py-3.5 font-heading text-[15px] font-bold uppercase tracking-wider text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6B021C] hover:shadow-soft-lg active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800020] focus-visible:ring-offset-2 sm:w-auto sm:min-w-[320px] sm:rounded-none sm:text-[16.5px]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    <span>Submitting Proposal...</span>
                  </>
                ) : (
                  <>
                    <Send
                      className="h-5 w-5 stroke-[1.85] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span>REQUEST A PROPOSAL</span>
                  </>
                )}
              </button>
              <span
                aria-hidden="true"
                className="hidden h-10 w-6 bg-[#E2C799] sm:block"
                style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }}
              />
            </div>
          </div>
        </form>
        )}
      </main>

      {/* Bottom Curved Burgundy + Gold Footer Ribbon (hidden on mobile full-screen hero step 0) */}
      {(!isMobile || mobileStep >= 1) && (
        <div className="mt-auto w-full overflow-hidden leading-none" aria-hidden="true">
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-14"
          >
            <path
              d="M0 10 C320 65, 980 68, 1440 8 L1440 70 L0 70 Z"
              fill="#E8D2AF"
              opacity="0.7"
            />
            <path
              d="M0 24 C360 66, 980 66, 1440 16 L1440 70 L0 70 Z"
              fill="#800020"
            />
          </svg>
        </div>
      )}
      {/* Final Submission Confirmation Modal (matches ProductEnquiryPage) */}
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
                Proposal Submitted Successfully!
              </h2>
              {successInfo.referenceNo && (
                <p className="mt-2 inline-block rounded-full bg-[#FDF2F4] px-3.5 py-1 text-xs font-medium text-[#800020]">
                  Reference: {successInfo.referenceNo}
                </p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-[#5C4448]">
                {successInfo.message}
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
}

export default SchoolUniformEnquiryPage;
