import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { whyTeesZoneBenefits, type BenefitItem } from '@/data/schoolUniforms/benefits';
import { useCmsContent } from '@/hooks/useCmsContent';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { BenefitsList } from './why-choose/BenefitsList';
import { WhyChooseContent } from './why-choose/WhyChooseContent';

function MobileBenefitItem({
  benefit,
  index,
  prefersReducedMotion,
}: {
  benefit: BenefitItem;
  index: number;
  prefersReducedMotion: boolean;
}) {
  return (
    <motion.li
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.45,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.06, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex items-start gap-3 rounded-xl border border-[#800020]/10 bg-[#FFF7ED]/75 px-3.5 py-3 shadow-2xs"
    >
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#800020] text-[#FFF7ED] shadow-xs">
        <Icon name={benefit.iconName} className="h-4 w-4 stroke-[1.75]" />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-[14px] font-bold leading-[1.3] text-[#59061A]">
          {benefit.title}
        </h3>
        <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#475569]">
          {benefit.description}
        </p>
      </div>
    </motion.li>
  );
}

export function WhyTeesZoneSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { getSectionList, getSectionText } = useCmsContent();
  const modelImage = getSectionText('school-uniforms', 'why_teeszone', 'modelImage', '/images/why-teeszone-models.png');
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
                src={modelImage}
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

      {/* Compact Mobile & Tablet Layout (< 1024px) with all 7 points visible */}
      <Container className="lg:hidden">
        <WhyChooseContent />

        <div className="mt-5 flex flex-col gap-5 sm:mt-6 sm:flex-row sm:items-start sm:gap-6">
          <div className="mx-auto w-[56%] max-w-[210px] shrink-0 sm:mx-0 sm:w-[38%]">
            <img
              src={modelImage}
              alt="Boy and girl students wearing TeesZone light-blue and navy customised school uniforms"
              className="block h-auto w-full object-contain"
              width={640}
              height={960}
              loading="lazy"
              decoding="async"
            />
          </div>

          <ul className="min-w-0 flex-1 space-y-2.5">
            {benefits.map((benefit, index) => (
              <MobileBenefitItem
                key={benefit.id}
                benefit={benefit}
                index={index}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
