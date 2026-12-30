import { useEffect, useRef, useState } from 'react';
import { solutionsData, type SolutionItem } from '@/data/schoolUniforms/solutions';
import { useCmsContent } from '@/hooks/useCmsContent';
import { cn } from '@/lib/utils';
import { Container } from '../ui/Container';
import { ShowcaseCard } from './solutions/ShowcaseCard';

export function SolutionsSection() {
  const { getSectionList, getSectionText } = useCmsContent();
  const cmsSolutions = getSectionList<Partial<SolutionItem>>('school-uniforms', 'solutions', 'items', []);
  const solutions: SolutionItem[] = solutionsData.map((item, idx) => ({
    ...item,
    title: cmsSolutions[idx]?.title || item.title,
    description: cmsSolutions[idx]?.description || item.description,
    image: cmsSolutions[idx]?.image || item.image,
    imageAlt: cmsSolutions[idx]?.imageAlt || item.imageAlt,
  }));
  const sectionHeadingLine1 = getSectionText('school-uniforms', 'solutions', 'heading', '');

  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [targetStage, setTargetStage] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth >= 1024;
  });
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [prefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const maxStage = isDesktop ? solutionsData.length * 2 - 1 : solutionsData.length - 1;

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const sectionEl = sectionRef.current;
    const stickyEl = stickyRef.current;
    if (!sectionEl || !stickyEl) return;

    let rafId: number | null = null;

    const updateFromScroll = () => {
      rafId = null;
      const desktop = window.innerWidth >= 1024;
      const currentMax = desktop ? solutionsData.length * 2 - 1 : solutionsData.length - 1;
      const stickyTop = Number.parseFloat(window.getComputedStyle(stickyEl).top) || 64;
      const rect = sectionEl.getBoundingClientRect();
      const maxTravel = Math.max(1, sectionEl.offsetHeight - stickyEl.offsetHeight);
      const scrolled = stickyTop - rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / maxTravel));
      const nextTarget = Math.min(currentMax, Math.floor(progress * (currentMax + 0.999)));

      setTargetStage((prev) => (prev === nextTarget ? prev : nextTarget));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [prefersReducedMotion]);

  // Step progressively one stage at a time so cards never visibly skip
  useEffect(() => {
    if (prefersReducedMotion || stage === targetStage) return;

    const clampedTarget = Math.min(targetStage, maxStage);
    if (stage === clampedTarget) return;

    const stepDirection = clampedTarget > stage ? 1 : -1;
    const timerId = window.setTimeout(() => {
      setStage((prev) => {
        const next = prev + stepDirection;
        return Math.max(0, Math.min(maxStage, next));
      });
    }, Math.abs(clampedTarget - stage) > 1 ? 120 : 0);

    return () => window.clearTimeout(timerId);
  }, [maxStage, prefersReducedMotion, stage, targetStage]);

  const safeStage = Math.min(stage, maxStage);
  const activeCardIndex = isDesktop ? Math.floor(safeStage / 2) : safeStage;
  const showDesktopText = isDesktop && safeStage % 2 === 1;

  const handleToggleMobileExpand = (id: string) => {
    if (window.innerWidth >= 1024) return;
    setExpandedId((prev) => (prev === id ? null : id));
  };

  if (prefersReducedMotion) {
    return (
      <section id="solutions" className="scroll-mt-16 bg-[#FFFDF9] py-8 sm:scroll-mt-[74px] sm:py-10">
        <Container className="mb-5">
          <div className="text-left">
            <h2 className="relative inline-block font-heading text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#59061A] sm:text-[32px] lg:text-[38px]">
              <span>Complete School Apparel Solutions</span>
              <br />
              <span className="relative inline-block text-[#800020]">
                Under One Roof
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 14"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-[92%]"
                >
                  <path
                    d="M 3 10 C 80 3, 182 3, 257 9"
                    stroke="#C9A227"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>
        </Container>

        <div className="w-full space-y-5">
          {solutionsData.map((solution, index) => (
            <div key={solution.id} className="h-[360px] w-full overflow-hidden sm:h-[440px] lg:h-[520px]">
              <ShowcaseCard
                solution={solution}
                isFirst={index === 0}
                isActive={true}
                showDesktopText={true}
                isMobileExpanded={expandedId === solution.id}
                onToggleMobileExpand={() => handleToggleMobileExpand(solution.id)}
              />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="solutions"
      aria-label="Complete School Apparel Solutions Under One Roof"
      className="relative h-[300svh] w-full scroll-mt-16 bg-[#FFFDF9] sm:scroll-mt-[74px] lg:h-[420svh]"
    >
      <div
        ref={stickyRef}
        className="sticky top-[56px] flex h-[calc(100svh-56px)] w-full flex-col overflow-hidden sm:top-[68px] sm:h-[calc(100svh-68px)] lg:top-[84px] lg:h-[calc(100svh-84px)]"
      >
        {/* Top-Left Compact Section Heading + Sequential Step Progress Indicator */}
        <Container className="shrink-0 py-3.5 sm:py-4 lg:py-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="text-left">
              <h2 className="relative inline-block font-heading text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#59061A] min-[375px]:text-[24px] sm:text-[30px] lg:text-[36px] xl:text-[40px]">
                {sectionHeadingLine1 ? (
                  <span>{sectionHeadingLine1}</span>
                ) : (
                  <>
                    <span>Complete School Apparel Solutions</span>
                    <br />
                    <span className="relative inline-block text-[#800020]">
                      Under One Roof
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 260 14"
                        fill="none"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute -bottom-1.5 left-0 h-2 w-[92%] sm:-bottom-2 sm:h-2.5"
                      >
                        <path
                          d="M 3 10 C 80 3, 182 3, 257 9"
                          stroke="#C9A227"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </>
                )}
              </h2>
            </div>

            <div className="flex items-center gap-2 pb-1" aria-hidden="true">
              <span className="font-heading text-[12px] font-medium text-[#800020]">
                0{activeCardIndex + 1} / 0{solutionsData.length}
              </span>
              <div className="flex items-center gap-1.5">
                {solutionsData.map((item, idx) => (
                  <span
                    key={item.id}
                    className={cn(
                      'h-1.5 rounded-full transition-all duration-300',
                      idx === activeCardIndex ? 'w-6 bg-[#800020]' : 'w-1.5 bg-[#E2C799]'
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </Container>

        {/* Full-Screen Remaining Height Card Stack with Subtle 3D Perspective */}
        <div className="relative min-h-0 w-full flex-1 overflow-hidden [perspective:1400px]">
          {solutions.map((solution, index) => {
            const isCurrent = index === activeCardIndex;
            const isPast = index < activeCardIndex;
            const transformValue = isCurrent
              ? 'translate3d(0, 0%, 0) scale(1) rotateX(0deg)'
              : isPast
                ? 'translate3d(0, -102%, -36px) scale(0.96) rotateX(2.5deg)'
                : 'translate3d(0, 100%, -24px) scale(0.97) rotateX(-2deg)';

            return (
              <div
                key={solution.id}
                aria-hidden={!isCurrent}
                style={{ transform: transformValue }}
                className={cn(
                  'absolute inset-0 h-full w-full transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform',
                  isCurrent ? 'z-20 opacity-100' : 'pointer-events-none z-10 opacity-0'
                )}
              >
                <ShowcaseCard
                  solution={solution}
                  isFirst={index === 0}
                  isActive={isCurrent}
                  showDesktopText={isCurrent && showDesktopText}
                  isMobileExpanded={isCurrent && expandedId === solution.id}
                  onToggleMobileExpand={() => handleToggleMobileExpand(solution.id)}
                />
              </div>
            );
          })}
        </div>

        {/* Hidden accessible stage indicator for screen readers */}
        <span className="sr-only" aria-live="polite">
          Showing {solutionsData[activeCardIndex]?.title} ({safeStage + 1} of {maxStage + 1})
        </span>
      </div>
    </section>
  );
}
