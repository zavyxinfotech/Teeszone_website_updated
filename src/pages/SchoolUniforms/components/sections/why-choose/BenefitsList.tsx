import { useEffect, useRef, useState, type RefObject } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { whyTeesZoneBenefits } from '@/data/schoolUniforms/benefits';
import { cn } from '@/lib/utils';
import { Icon } from '../../ui/Icon';

interface BenefitsListProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export function BenefitsList({ sectionRef }: BenefitsListProps) {
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const inView = useInView(sectionRef, { once: false, amount: 0.15 });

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
    <ul className="space-y-3.5 sm:space-y-5 lg:space-y-7 xl:space-y-8">
      {whyTeesZoneBenefits.map((benefit, index) => {
        const isActive = prefersReducedMotion || activeIndex === index;

        return (
          <motion.li
            key={benefit.id}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.94 }}
            animate={
              inView || prefersReducedMotion
                ? {
                    opacity: prefersReducedMotion || isActive ? 1 : 0.6,
                    y: 0,
                    scale: prefersReducedMotion ? 1 : isActive ? 1.05 : 0.95,
                  }
                : { opacity: 0, y: 18, scale: 0.94 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion ? 0 : inView ? index * 0.08 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex origin-left items-start gap-2.5 sm:items-center sm:gap-4 lg:gap-5"
          >
            <span
              className={cn(
                'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-500 sm:mt-0 sm:h-10 sm:w-10 lg:h-12 lg:w-12',
                isActive ? 'bg-[#800020] text-[#FFF7ED]' : 'bg-[#FDF2F4] text-[#800020]/75'
              )}
            >
              <Icon
                name={benefit.iconName}
                className="h-3.5 w-3.5 stroke-[1.7] sm:h-[18px] sm:w-[18px] lg:h-[22px] lg:w-[22px]"
              />
            </span>

            <span
              className={cn(
                'text-[12.5px] leading-[1.38] transition-colors duration-500 min-[375px]:text-[13.5px] sm:text-[15px] lg:text-[22px] lg:leading-[1.38] xl:text-[24px] 2xl:text-[25px]',
                isActive ? 'font-medium text-[#59061A]' : 'font-normal text-[#475569]'
              )}
            >
              {benefit.text}
            </span>
          </motion.li>
        );
      })}
    </ul>
  );
}
