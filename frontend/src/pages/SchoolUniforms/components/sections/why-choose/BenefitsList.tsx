import { useEffect, useRef, useState, type RefObject } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { whyTeesZoneBenefits } from '@/data/schoolUniforms/benefits';
import { useCmsContent } from '@/hooks/useCmsContent';
import { cn } from '@/lib/utils';
import { Icon } from '../../ui/Icon';

interface BenefitsListProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export function BenefitsList({ sectionRef }: BenefitsListProps) {
  const { getSectionList } = useCmsContent();
  const cmsBenefits = getSectionList<{ title: string; description: string }>(
    'school-uniforms',
    'why_teeszone',
    'benefits',
    []
  );
  const benefits = whyTeesZoneBenefits.map((b, idx) => ({
    ...b,
    title: cmsBenefits[idx]?.title || b.title,
    description: cmsBenefits[idx]?.description || b.description,
  }));

  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const inView = useInView(sectionRef, { once: false, amount: 0.12 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    let isInViewport = false;
    let rafId: number | null = null;

    const updateActiveFromScroll = () => {
      rafId = null;
      const targetY = window.innerHeight * 0.52;
      let closestIdx = 0;
      let smallestDistance = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.height === 0) return;
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - targetY);
        if (dist < smallestDistance) {
          smallestDistance = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
    };

    const onScroll = () => {
      if (!isInViewport || rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveFromScroll);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewport = Boolean(entries[0]?.isIntersecting);
        if (isInViewport) {
          updateActiveFromScroll();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(sectionEl);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [prefersReducedMotion, sectionRef]);

  return (
    <ul className="space-y-4 sm:space-y-5 lg:space-y-5 xl:space-y-6">
      {benefits.map((benefit, index) => {
        const isActive = prefersReducedMotion || activeIndex === index;

        return (
          <motion.li
            key={benefit.id}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={
              inView || prefersReducedMotion
                ? {
                    opacity: prefersReducedMotion || isActive ? 1 : 0.72,
                    y: 0,
                    scale: prefersReducedMotion ? 1 : isActive ? 1.02 : 0.98,
                  }
                : { opacity: 0, y: 18, scale: 0.96 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion ? 0 : inView ? index * 0.08 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex origin-left items-start gap-3 sm:gap-4 lg:gap-4"
          >
            <span
              className={cn(
                'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-500 sm:h-10 sm:w-10 lg:h-11 lg:w-11',
                isActive ? 'bg-[#800020] text-[#FFF7ED]' : 'bg-[#FDF2F4] text-[#800020]/80'
              )}
            >
              <Icon
                name={benefit.iconName}
                className="h-4 w-4 stroke-[1.75] sm:h-[18px] sm:w-[18px] lg:h-[20px] lg:w-[20px]"
              />
            </span>

            <div className="min-w-0 flex-1">
              <h3
                className={cn(
                  'font-heading text-[15px] leading-[1.3] transition-colors duration-500 sm:text-[17px] lg:text-[19px] xl:text-[20px]',
                  isActive ? 'font-bold text-[#59061A]' : 'font-semibold text-[#1E293B]'
                )}
              >
                {benefit.title}
              </h3>
              <p
                className={cn(
                  'mt-0.5 text-[13px] leading-[1.45] transition-colors duration-500 sm:text-[14px] lg:text-[15px]',
                  isActive ? 'text-[#475569]' : 'text-[#64748B]'
                )}
              >
                {benefit.description}
              </p>
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}
