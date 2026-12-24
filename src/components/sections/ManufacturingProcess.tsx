import { useCmsContent } from '@/hooks/useCmsContent';
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ClipboardList,
  Cog,
  CreditCard,
  FileText,
  PackageCheck,
  Shirt,
  Truck,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ProcessStepItem {
  number: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Share Requirements',
    subtitle: '(Quantity, style & logo)',
    icon: ClipboardList,
  },
  {
    number: '02',
    title: 'Receive Free Quote',
    subtitle: '(Pricing in 24 hours)',
    icon: FileText,
  },
  {
    number: '03',
    title: 'Approve Mockups',
    subtitle: '(See before you commit)',
    icon: Shirt,
  },
  {
    number: '04',
    title: 'Confirm & Pay',
    subtitle: '(Advance locks your slot)',
    icon: CreditCard,
  },
  {
    number: '05',
    title: 'Production & Quality Check',
    subtitle: '(Manufacturing and inspection)',
    icon: Cog,
  },
  {
    number: '06',
    title: 'Finishing & Packing',
    subtitle: '(Final garment preparation)',
    icon: PackageCheck,
  },
  {
    number: '07',
    title: 'Delivered to Your Door',
    subtitle: '(Pan India delivery)',
    icon: Truck,
  },
];

interface ManufacturingProcessProps {
  theme?: 'light' | 'dark';
  className?: string;
}

export const ManufacturingProcess: React.FC<ManufacturingProcessProps> = ({
  className = '',
}) => {
  const { getSectionText, getSectionList } = useCmsContent();
  const cmsEyebrow = getSectionText('home', 'manufacturing_process', 'eyebrow', 'OUR MANUFACTURING PROCESS');
  const cmsHeading = getSectionText('home', 'manufacturing_process', 'heading', 'From Fabric Selection to Finished Apparel');
  const cmsDescription = getSectionText(
    'home',
    'manufacturing_process',
    'description',
    'From fabric selection and garment specifications to custom branding, manufacturing, and bulk supply, we provide complete apparel solutions tailored to your business needs.'
  );
  const cmsSteps = getSectionList<{ title: string; subtitle: string }>('home', 'manufacturing_process', 'steps', []);
  const steps: ProcessStepItem[] = PROCESS_STEPS.map((step, idx) => ({
    ...step,
    title: cmsSteps[idx]?.title || step.title,
    subtitle: cmsSteps[idx]?.subtitle || step.subtitle,
  }));

  const desktopSectionRef = useRef<HTMLDivElement>(null);
  const desktopStepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const desktopNumberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const desktopProgressPathRef = useRef<SVGPathElement>(null);

  const mobileSectionRef = useRef<HTMLDivElement>(null);
  const mobileStepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeDesktopStep, setActiveDesktopStep] = useState(0);
  const [activeMobileStep, setActiveMobileStep] = useState(0);

  // Desktop: GSAP ScrollTrigger pinned one-step-at-a-time progression
  // Keeps ALL 7 steps clearly visible & readable, highlighting one active step per scroll
  useEffect(() => {
    const triggerEl = desktopSectionRef.current;
    if (!triggerEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setActiveDesktopStep(0);
      return;
    }

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const steps = desktopStepRefs.current.filter(Boolean) as HTMLDivElement[];
        const numbers = desktopNumberRefs.current.filter(Boolean) as HTMLSpanElement[];
        const total = steps.length;
        if (total === 0) return;

        // All 7 steps start clearly visible and readable
        steps.forEach((el, idx) => {
          gsap.set(el, {
            y: idx === 0 ? -8 : 0,
            opacity: idx === 0 ? 1 : 0.88,
            scale: idx === 0 ? 1.06 : 0.97,
          });
        });
        numbers.forEach((el, idx) => {
          gsap.set(el, { scale: idx === 0 ? 0.86 : 1 });
        });

        const pathEl = desktopProgressPathRef.current;
        let pathLen = 0;
        if (pathEl) {
          pathLen = pathEl.getTotalLength();
          gsap.set(pathEl, {
            strokeDasharray: pathLen,
            strokeDashoffset: pathLen,
          });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top 64px',
            end: '+=1300',
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: 1 / (total - 1),
              duration: { min: 0.22, max: 0.45 },
              delay: 0.04,
              ease: 'power2.inOut',
            },
            onUpdate: (self) => {
              const idx = Math.min(total - 1, Math.max(0, Math.round(self.progress * (total - 1))));
              setActiveDesktopStep(idx);
            },
          },
        });

        for (let i = 0; i < total - 1; i++) {
          const prevEl = steps[i];
          const nextEl = steps[i + 1];
          const prevNum = numbers[i];
          const nextNum = numbers[i + 1];
          const label = `step-${i + 1}`;

          // Previous step settles cleanly back to resting position (stays clearly visible)
          tl.addLabel(label)
            .to(
              prevEl,
              {
                y: 0,
                opacity: 0.88,
                scale: 0.97,
                duration: 1,
                ease: 'power2.inOut',
              },
              label
            )
            // Incoming step lifts slightly and enlarges as active step
            .to(
              nextEl,
              {
                y: -8,
                opacity: 1,
                scale: 1.06,
                duration: 1,
                ease: 'power2.inOut',
              },
              label
            );

          if (prevNum) {
            tl.to(prevNum, { scale: 1, duration: 1, ease: 'power2.inOut' }, label);
          }
          if (nextNum) {
            tl.to(nextNum, { scale: 0.86, duration: 1, ease: 'power2.inOut' }, label);
          }

          if (pathEl && pathLen > 0) {
            const targetOffset = pathLen * (1 - (i + 1) / (total - 1));
            tl.to(
              pathEl,
              {
                strokeDashoffset: targetOffset,
                duration: 1,
                ease: 'power2.inOut',
              },
              label
            );
          }
        }
      }, desktopSectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Mobile: Dedicated vertical flow — tracks active step on scroll without overlapping previous steps
  useEffect(() => {
    const mobileEl = mobileSectionRef.current;
    if (!mobileEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        const steps = mobileStepRefs.current.filter(Boolean) as HTMLDivElement[];
        steps.forEach((el, idx) => {
          // Each step slides upward from below the mobile viewport into its dedicated slot
          gsap.fromTo(
            el,
            { y: 90, opacity: 0.2, scale: 0.9 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.65,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                once: true,
              },
            }
          );

          // Active step highlight trigger (forward & reverse)
          ScrollTrigger.create({
            trigger: el,
            start: 'top 62%',
            end: 'bottom 35%',
            onEnter: () => setActiveMobileStep(idx),
            onEnterBack: () => setActiveMobileStep(idx),
          });
        });
      }, mobileSectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      aria-labelledby="manufacturing-process-heading"
      className={`relative w-full bg-[#FAF6F4] text-[#1B2A4A] overflow-x-clip ${className}`}
    >
      {/* Subtle Water-Gel Organic Contour Styles */}
      <style>{`
        @keyframes waterGelActive {
          0%, 100% {
            border-radius: 54% 46% 52% 48% / 48% 54% 46% 52%;
          }
          50% {
            border-radius: 48% 52% 46% 54% / 53% 47% 52% 48%;
          }
        }
        @keyframes waterGelIdle {
          0%, 100% {
            border-radius: 52% 48% 51% 49% / 49% 52% 48% 51%;
          }
          50% {
            border-radius: 49% 51% 48% 52% / 51% 49% 51% 49%;
          }
        }
        .organic-gel-idle {
          border-radius: 52% 48% 51% 49% / 49% 52% 48% 51%;
          animation: waterGelIdle 11s ease-in-out infinite;
        }
        .organic-gel-active {
          border-radius: 54% 46% 52% 48% / 48% 54% 46% 52%;
          animation: waterGelActive 5.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .organic-gel-idle,
          .organic-gel-active {
            animation: none;
            border-radius: 52% 48% 51% 49% / 49% 52% 48% 51%;
          }
        }
      `}</style>

      {/* =====================================================================
          DESKTOP VIEW (lg+): Compact, Balanced 7-Step Horizontal Wavy Timeline
          ===================================================================== */}
      <div
        ref={desktopSectionRef}
        className="hidden lg:flex flex-col justify-center w-full py-10 xl:py-12 px-6 lg:px-8"
      >
        <div className="max-w-[1400px] mx-auto w-full space-y-8 xl:space-y-10">
          {/* Stable Header */}
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center justify-center gap-2.5">
              <span className="w-6 h-[1.5px] bg-[#800020] rounded-full inline-block" />
              <span className="text-xs xl:text-sm font-heading font-semibold uppercase tracking-widest text-[#800020]">
                {cmsEyebrow}
              </span>
              <span className="w-6 h-[1.5px] bg-[#800020] rounded-full inline-block" />
            </div>

            <h2
              id="manufacturing-process-heading"
              className="text-3xl xl:text-[40px] font-heading font-normal text-[#1B2A4A] tracking-tight leading-[1.18]"
            >
              {cmsHeading}
            </h2>

            <p className="text-sm xl:text-base text-[#475569] font-normal leading-relaxed max-w-2xl mx-auto">
              {cmsDescription}
            </p>
          </div>

          {/* 7-Step Horizontal Wavy Timeline Stage */}
          <div className="relative w-full pt-6 pb-2">
            {/* Soft Blush-Pink Flowing Wave Ribbon + Dashed Curved Burgundy Connector (Strictly Behind Icon Frames) */}
            <svg
              viewBox="0 0 1400 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute inset-x-0 top-4 w-full h-[108px] xl:h-[116px] z-0"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="blushPinkWaveGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FCE7EC" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#FADCE3" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#FCE7EC" stopOpacity="0.45" />
                </linearGradient>
              </defs>

              {/* Soft Blush Pink Wave */}
              <path
                d="M 0,56 C 160,24 320,88 500,56 C 680,24 860,88 1040,56 C 1180,30 1300,74 1400,52 L 1400,98 C 1280,116 1150,76 1020,98 C 840,124 670,66 490,98 C 310,126 150,72 0,100 Z"
                fill="url(#blushPinkWaveGrad)"
              />

              {/* Base Subtle Dashed Burgundy Guide Line */}
              <path
                d="M 100,60 C 170,38 230,82 300,60 C 370,38 430,82 500,60 C 570,38 630,82 700,60 C 770,38 830,82 900,60 C 970,38 1030,82 1100,60 C 1170,38 1230,78 1300,60"
                stroke="#800020"
                strokeOpacity="0.24"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />

              {/* Animated Progressive Burgundy Dashed Line */}
              <path
                ref={desktopProgressPathRef}
                d="M 100,60 C 170,38 230,82 300,60 C 370,38 430,82 500,60 C 570,38 630,82 700,60 C 770,38 830,82 900,60 C 970,38 1030,82 1100,60 C 1170,38 1230,78 1300,60"
                stroke="#800020"
                strokeWidth="1.8"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
            </svg>

            {/* 7 Step Columns */}
            <div className="relative z-10 grid grid-cols-7 gap-3 xl:gap-5 items-start">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                const isActive = idx === activeDesktopStep;

                return (
                  <div
                    key={step.number}
                    ref={(el) => {
                      desktopStepRefs.current[idx] = el;
                    }}
                    className="flex flex-col items-center text-center pt-2"
                  >
                    {/* Organic Water-Gel Icon Frame + Half-Shaded Top-Left Number */}
                    <div className="relative flex items-center justify-center mb-4">
                      <span
                        ref={(el) => {
                          desktopNumberRefs.current[idx] = el;
                        }}
                        aria-hidden="true"
                        className={`pointer-events-none select-none absolute -top-5 -left-5 font-heading font-bold text-[32px] xl:text-[36px] leading-none bg-gradient-to-b bg-clip-text text-transparent transition-opacity duration-300 ${
                          isActive
                            ? 'from-[#800020]/65 via-[#A63D55]/45 to-transparent'
                            : 'from-[#800020]/40 via-[#C97B8D]/25 to-transparent'
                        }`}
                      >
                        {step.number}
                      </span>

                      <div
                        className={`w-[84px] h-[84px] xl:w-[92px] xl:h-[92px] bg-white flex items-center justify-center transition-colors duration-300 ${
                          isActive
                            ? 'organic-gel-active border-[1.75px] border-[#800020]'
                            : 'organic-gel-idle border-[1.25px] border-[#800020]/65'
                        }`}
                      >
                        <Icon className="w-7 h-7 xl:w-8 xl:h-8 text-[#800020] stroke-[1.5]" />
                      </div>
                    </div>

                    <h3
                      className={`font-heading text-[14px] xl:text-[15.5px] leading-snug transition-colors ${
                        isActive ? 'font-semibold text-[#800020]' : 'font-medium text-[#1B2A4A]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[12.5px] xl:text-[13px] text-[#334155] font-normal mt-1 leading-snug">
                      {step.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE & TABLET VIEW (< lg): Dedicated Vertical Wavy 7-Step Flow
          - Each step has its own document-flow space (zero overlap)
          - Larger, comfortable mobile typography
          ===================================================================== */}
      <div
        ref={mobileSectionRef}
        className="lg:hidden relative w-full py-10 sm:py-14 px-4 sm:px-6"
      >
        <div className="max-w-md mx-auto space-y-7">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center gap-2">
              <span className="w-4 h-[1.5px] bg-[#800020] rounded-full inline-block" />
              <span className="text-[11px] sm:text-xs font-heading font-semibold uppercase tracking-widest text-[#800020]">
                {cmsEyebrow}
              </span>
              <span className="w-4 h-[1.5px] bg-[#800020] rounded-full inline-block" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading font-normal text-[#1B2A4A] leading-tight">
              {cmsHeading}
            </h2>

            <p className="text-[13px] sm:text-sm text-[#475569] font-normal leading-relaxed">
              {cmsDescription}
            </p>
          </div>

          {/* Vertical Wavy Connector + 7 Dedicated Flow Steps */}
          <div className="relative pl-3 sm:pl-5 space-y-6">
            {/* Vertical Pale Blush-Pink Wave & Burgundy Dashed Line */}
            <svg
              viewBox="0 0 80 700"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute left-3 sm:left-5 top-6 bottom-6 w-16 h-[calc(100%-48px)] z-0"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 24,0 C 52,80 4,170 28,250 C 52,330 4,420 28,500 C 52,580 12,640 28,700 L 54,700 C 38,640 76,580 54,500 C 30,420 76,330 54,250 C 30,170 76,80 50,0 Z"
                fill="#FADCE3"
                fillOpacity="0.45"
              />
              <path
                d="M 38,8 C 56,90 18,175 38,255 C 58,335 18,420 38,500 C 58,580 22,640 38,692"
                stroke="#800020"
                strokeOpacity="0.5"
                strokeWidth="1.5"
                strokeDasharray="5 5"
                strokeLinecap="round"
              />
            </svg>

            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeMobileStep;

              return (
                <div
                  key={`mob-${step.number}`}
                  ref={(el) => {
                    mobileStepRefs.current[idx] = el;
                  }}
                  className={`relative z-10 flex items-center gap-4 sm:gap-5 transition-transform duration-300 ${
                    isActive ? 'scale-[1.03]' : 'scale-100'
                  }`}
                >
                  {/* Top-Left Half-Shaded Number + Organic Water-Gel Icon Frame */}
                  <div className="relative shrink-0 ml-3">
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none select-none absolute -top-4 -left-5 font-heading font-bold text-[26px] leading-none bg-gradient-to-b bg-clip-text text-transparent transition-transform duration-300 ${
                        isActive
                          ? 'scale-115 from-[#800020]/70 via-[#A63D55]/45 to-transparent'
                          : 'scale-100 from-[#800020]/40 via-[#C97B8D]/25 to-transparent'
                      }`}
                    >
                      {step.number}
                    </span>
                    <div
                      className={`w-[66px] h-[66px] sm:w-[74px] sm:h-[74px] bg-white flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'scale-110 organic-gel-active border-[1.75px] border-[#800020]'
                          : 'scale-100 organic-gel-idle border-[1.25px] border-[#800020]/70'
                      }`}
                    >
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#800020] stroke-[1.5]" />
                    </div>
                  </div>

                  {/* Step Title & Subtitle (Comfortable Mobile Readability) */}
                  <div className="min-w-0 flex-1">
                    <h3
                      className={`font-heading text-[15.5px] sm:text-[17px] leading-snug transition-colors ${
                        isActive ? 'font-semibold text-[#800020]' : 'font-medium text-[#1B2A4A]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[13.5px] sm:text-sm text-[#334155] font-normal mt-0.5 leading-snug">
                      {step.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingProcess;
