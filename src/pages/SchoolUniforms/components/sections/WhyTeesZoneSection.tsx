import { useEffect, useRef, useState } from 'react';
import { whyTeesZoneBenefits, type BenefitItem } from '@/data/schoolUniforms/benefits';
import { cn } from '@/lib/utils';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { BenefitsList } from './why-choose/BenefitsList';
import { WhyChooseContent } from './why-choose/WhyChooseContent';

function MobileBenefitItem({
  benefit,
  prefersReducedMotion,
}: {
  benefit: BenefitItem;
  prefersReducedMotion: boolean;
}) {
  const itemRef = useRef<HTMLLIElement>(null);
  const [isShown, setIsShown] = useState(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion || isShown) return;
    const el = itemRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isShown, prefersReducedMotion]);

  return (
    <li
      ref={itemRef}
      className={cn(
        'flex items-start gap-2.5 rounded-xl bg-[#FFF7ED]/70 px-3 py-2.5 transition-all duration-500 ease-out',
        isShown ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      )}
    >
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#800020] text-[#FFF7ED] shadow-xs">
        <Icon name={benefit.iconName} className="h-3.5 w-3.5 stroke-[1.7]" />
      </span>
      <span className="text-[13.5px] font-medium leading-[1.38] text-[#59061A]">
        {benefit.text}
      </span>
    </li>
  );
}

export function WhyTeesZoneSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [prefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  return (
    <section
      ref={sectionRef}
      id="why-teeszone"
      className="relative scroll-mt-20 overflow-x-clip bg-[#FFFDF9] py-8 sm:py-10 lg:py-14"
    >
      {/* Desktop Layout (>= 1024px) */}
      <Container className="hidden lg:block">
        <WhyChooseContent />

        <div className="mt-6 grid grid-cols-12 items-center gap-10 xl:gap-14">
          <div className="col-span-5">
            <div className="w-full max-w-[440px] xl:max-w-[480px]">
              <img
                src="/images/why-teeszone-models.png"
                alt="Boy and girl students wearing TeesZone light-blue and navy customised school uniforms"
                className="block h-auto w-full object-contain"
                width={640}
                height={960}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="col-span-7 pl-4">
            <BenefitsList sectionRef={sectionRef} />
          </div>
        </div>
      </Container>

      {/* Compact Mobile & Tablet Layout (< 1024px) with all 5 points visible */}
      <Container className="lg:hidden">
        <WhyChooseContent />

        <div className="mt-5 flex flex-col gap-5 sm:mt-6 sm:flex-row sm:items-center sm:gap-6">
          <div className="mx-auto w-[56%] max-w-[210px] shrink-0 sm:mx-0 sm:w-[38%]">
            <img
              src="/images/why-teeszone-models.png"
              alt="Boy and girl students wearing TeesZone light-blue and navy customised school uniforms"
              className="block h-auto w-full object-contain"
              width={640}
              height={960}
              loading="lazy"
              decoding="async"
            />
          </div>

          <ul className="min-w-0 flex-1 space-y-2.5">
            {whyTeesZoneBenefits.map((benefit) => (
              <MobileBenefitItem
                key={benefit.id}
                benefit={benefit}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
