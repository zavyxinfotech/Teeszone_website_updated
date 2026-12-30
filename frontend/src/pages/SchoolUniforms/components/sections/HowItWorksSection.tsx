import { useCallback, useEffect, useRef, useState } from 'react';
import { processSteps } from '@/data/schoolUniforms/process';
import { cn } from '@/lib/utils';
import { Container } from '../ui/Container';
import { OrganicIconShape } from './how-it-works/OrganicIconShape';
import { ProcessStepItem } from './how-it-works/ProcessStepItem';

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileListRef = useRef<HTMLOListElement>(null);
  const stepItemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const lastStepChangeRef = useRef<number>(0);

  const [prefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    );
  });
  const [mobileStep, setMobileStep] = useState(0);
  const [desktopStep, setDesktopStep] = useState(0);
  const [ballTop, setBallTop] = useState(28);

  const maxMobileStep = processSteps.length - 1;

  useEffect(() => {
    if (isVisible) return;
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  const updateBallPosition = useCallback((stepIndex: number) => {
    const listEl = mobileListRef.current;
    const itemEl = stepItemRefs.current[stepIndex];
    if (!listEl || !itemEl) return;
    const centerOffset = itemEl.offsetTop + itemEl.offsetHeight / 2;
    setBallTop(centerOffset);
  }, []);

  useEffect(() => {
    updateBallPosition(mobileStep);
    const onResize = () => updateBallPosition(mobileStep);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [mobileStep, updateBallPosition]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId: number | null = null;
    let pendingTimer: number | null = null;

    const evaluateClosestStep = () => {
      rafId = null;
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;
      const rect = sectionEl.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      if (window.innerWidth >= 1024) {
        // Desktop: map section scroll position cleanly to 0..maxMobileStep, advancing at most 1 step at a time
        const startY = window.innerHeight * 0.72;
        const endY = window.innerHeight * 0.25;
        const totalTravel = Math.max(1, startY - endY + rect.height * 0.25);
        const progress = Math.max(0, Math.min(1, (startY - rect.top) / totalTravel));
        const targetIdx = Math.min(maxMobileStep, Math.floor(progress * (maxMobileStep + 1)));

        setDesktopStep((prev) => {
          if (prev === targetIdx) return prev;
          const now = Date.now();
          const elapsed = now - lastStepChangeRef.current;
          if (elapsed < 320) {
            if (pendingTimer === null) {
              pendingTimer = window.setTimeout(() => {
                pendingTimer = null;
                evaluateClosestStep();
              }, 320 - elapsed);
            }
            return prev;
          }
          lastStepChangeRef.current = now;
          const dir = targetIdx > prev ? 1 : -1;
          return Math.max(0, Math.min(maxMobileStep, prev + dir));
        });
        return;
      }

      const viewportFocusY = window.innerHeight * 0.48;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      stepItemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const dist = Math.abs(center - viewportFocusY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setMobileStep((prev) => {
        if (prev === closestIdx) return prev;
        const now = Date.now();
        const elapsed = now - lastStepChangeRef.current;
        if (elapsed < 320) {
          if (pendingTimer === null) {
            pendingTimer = window.setTimeout(() => {
              pendingTimer = null;
              evaluateClosestStep();
            }, 320 - elapsed);
          }
          return prev;
        }
        lastStepChangeRef.current = now;
        // Advance by at most ONE step per scroll interaction
        const dir = closestIdx > prev ? 1 : -1;
        return Math.max(0, Math.min(maxMobileStep, prev + dir));
      });
    };

    const schedule = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluateClosestStep);
    };

    evaluateClosestStep();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (pendingTimer !== null) window.clearTimeout(pendingTimer);
    };
  }, [maxMobileStep, prefersReducedMotion]);

  const headingBlock = (
    <div
      className={`mx-auto max-w-[540px] text-center transition-all duration-700 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      }`}
    >
      <h2 className="relative inline-block font-heading text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#59061A] sm:text-[36px] lg:text-[42px]">
        <span>How It Works</span>

        {/* Subtle golden hand-drawn curved underline */}
        <svg
          aria-hidden="true"
          viewBox="0 0 210 14"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-2 left-1/2 h-2.5 w-[86%] -translate-x-1/2 sm:-bottom-2.5 sm:h-3"
        >
          <path
            d="M 4 10 C 68 3, 146 3, 206 9"
            stroke="#C9A227"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Restrained decorative golden strokes top-right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 28 24"
          fill="none"
          className="pointer-events-none absolute -right-6 -top-3 h-5 w-6 sm:-right-8 sm:-top-3.5"
        >
          <path
            d="M4 16 L8 6 M13 18 L21 11 M16 22 L24 20"
            stroke="#C9A227"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </h2>

      <p className="mt-4 text-[14.5px] font-normal text-[#475569] sm:mt-5 sm:text-[16px]">
        Simple. Structured. Professional.
      </p>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative scroll-mt-20 overflow-x-clip bg-[#FFF7ED]/60 py-8 sm:py-10 lg:py-16"
    >
      {/* Subtle upper-corner soft cream/rose tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <svg
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 h-[260px] w-full sm:h-[300px]"
        >
          <path
            d="M 0 0 L 290 0 C 215 65, 130 98, 45 142 C 18 156, 6 172, 0 190 Z"
            fill="#FDF2F4"
            opacity="0.75"
          />
          <path
            d="M 1180 0 L 1440 0 L 1440 165 C 1345 140, 1245 78, 1180 0 Z"
            fill="#FDF2F4"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* Desktop 5-Column Horizontal Timeline (>= 1024px) */}
      <Container className="relative z-10 hidden lg:block">
        {headingBlock}

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-[10%] right-[10%] top-[98px] transition-opacity duration-700 ease-out xl:top-[106px] ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transitionDelay: '220ms' }}
          >
            <svg
              viewBox="0 0 1000 28"
              fill="none"
              preserveAspectRatio="none"
              className="h-7 w-full"
            >
              <path
                d="M 0 14 Q 62.5 2, 125 14 T 250 14 Q 312.5 2, 375 14 T 500 14 Q 562.5 2, 625 14 T 750 14 Q 812.5 2, 875 14 T 1000 14"
                stroke="#EBD5DA"
                strokeWidth="2"
                fill="none"
              />
              <circle cx="125" cy="14" r="4.5" fill="#C9A227" />
              <circle cx="375" cy="14" r="4.5" fill="#C9A227" />
              <circle cx="625" cy="14" r="4.5" fill="#C9A227" />
              <circle cx="875" cy="14" r="4.5" fill="#C9A227" />
            </svg>
            {/* Active Yellow Progress Indicator gliding one step at a time */}
            <span
              aria-hidden="true"
              style={{ left: `${(desktopStep / maxMobileStep) * 100}%` }}
              className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#C9A227] ring-4 ring-[#FFFDF9] shadow-sm transition-all duration-300 ease-out"
            />
          </div>

          <ol className="grid grid-cols-5 gap-4">
            {processSteps.map((step, index) => (
              <ProcessStepItem
                key={step.stepNumber}
                step={step}
                index={index}
                isVisible={isVisible}
                isActive={index === desktopStep}
                onSelect={() => {
                  lastStepChangeRef.current = Date.now();
                  setDesktopStep(index);
                }}
              />
            ))}
          </ol>
        </div>
      </Container>

      {/* Mobile & Tablet Vertical Timeline Layout (< 1024px) */}
      <Container className="relative z-10 lg:hidden">
        {headingBlock}

        <div className="relative mx-auto mt-6 max-w-md sm:mt-8">
          {/* Vertical connecting line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-7 left-[7px] top-7 w-[2px] bg-[#EBD5DA]"
          />

          {/* Animated progress ball gliding along vertical timeline */}
          <span
            aria-hidden="true"
            style={{ transform: `translate3d(0, ${ballTop - 7}px, 0)` }}
            className="pointer-events-none absolute left-[1px] top-0 z-20 h-3.5 w-3.5 rounded-full bg-[#C9A227] ring-4 ring-[#FFFDF9] shadow-sm transition-transform duration-300 ease-out"
          />

          <ol ref={mobileListRef} className="relative flex flex-col gap-3">
            {processSteps.map((step, index) => {
              const isActive = index === mobileStep;
              return (
                <li
                  key={step.stepNumber}
                  ref={(el) => {
                    stepItemRefs.current[index] = el;
                  }}
                  onClick={() => {
                    lastStepChangeRef.current = Date.now();
                    setMobileStep(index);
                  }}
                  className={cn(
                    'relative flex items-center gap-3 rounded-2xl py-2.5 pl-6 pr-3 transition-all duration-300',
                    isActive
                      ? 'bg-[#FFFDF9] shadow-soft ring-1 ring-[#E8D2AF]/70'
                      : 'bg-[#FFFDF9]/55 opacity-90'
                  )}
                >
                  {/* Burgundy circular step number */}
                  <span
                    className={cn(
                      'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold transition-all duration-300',
                      isActive
                        ? 'scale-105 bg-[#800020] text-white shadow-sm'
                        : 'bg-[#800020]/85 text-white'
                    )}
                  >
                    {step.stepNumber}
                  </span>

                  {/* Circular icon illustration */}
                  <OrganicIconShape
                    iconName={step.iconName}
                    index={index}
                    isVisible={true}
                    isActive={isActive}
                    size="sm"
                  />

                  {/* Step description */}
                  <p
                    className={cn(
                      'min-w-0 flex-1 text-left text-[13.5px] leading-[1.42] transition-colors duration-300 sm:text-[14.5px]',
                      isActive ? 'font-semibold text-[#59061A]' : 'font-normal text-[#0F172A]'
                    )}
                  >
                    {step.label}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
