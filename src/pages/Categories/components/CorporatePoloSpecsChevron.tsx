import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Layers,
  Scale,
  SlidersHorizontal,
  Shirt,
  CircleDot,
  Ruler,
  Sparkles,
  PackageCheck,
  CheckCircle2,
} from 'lucide-react';
import { CORPORATE_AEROSOFT_SPECS } from '@/data/corporateUniforms';

interface CorporatePoloSpecsChevronProps {
  onOpenSizeChart: () => void;
}

const SPEC_ICONS = [
  Layers,
  Scale,
  SlidersHorizontal,
  Shirt,
  CircleDot,
  Ruler,
  Sparkles,
  PackageCheck,
  CheckCircle2,
] as const;

const CHEVRON_GRADIENTS = [
  'linear-gradient(135deg, #D47A8D 0%, #B84B64 100%)',
  'linear-gradient(135deg, #BD4E68 0%, #A12A47 100%)',
  'linear-gradient(135deg, #A32A48 0%, #89122F 100%)',
  'linear-gradient(135deg, #8E1533 0%, #73041E 100%)',
  'linear-gradient(135deg, #770520 0%, #560014 100%)',
] as const;

export const CorporatePoloSpecsChevron: React.FC<CorporatePoloSpecsChevronProps> = ({
  onOpenSizeChart,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const firstRow = CORPORATE_AEROSOFT_SPECS.slice(0, 5);
  const secondRow = CORPORATE_AEROSOFT_SPECS.slice(5);

  const renderDesktopRow = (
    specs: readonly (typeof CORPORATE_AEROSOFT_SPECS)[number][],
    rowOffset: number
  ) => (
    <div
      className="hidden md:grid gap-0 items-stretch"
      style={{
        gridTemplateColumns: `repeat(${specs.length}, minmax(0, 1fr))`,
        perspective: '1200px',
      }}
    >
      {specs.map((spec, idx) => {
        const globalIdx = rowOffset + idx;
        const Icon = SPEC_ICONS[globalIdx % SPEC_ICONS.length];
        const bgGradient = CHEVRON_GRADIENTS[idx % CHEVRON_GRADIENTS.length];
        const isFirst = idx === 0;

        const clipPath = isFirst
          ? 'polygon(0% 0%, calc(100% - 24px) 0%, 100% 50%, calc(100% - 24px) 100%, 0% 100%)'
          : 'polygon(0% 0%, calc(100% - 24px) 0%, 100% 50%, calc(100% - 24px) 100%, 0% 100%, 24px 50%)';

        return (
          <motion.div
            key={spec.label}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, x: -72, rotateY: -28, rotateZ: -2 }
            }
            whileInView={{ opacity: 1, x: 0, rotateY: 0, rotateZ: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              marginLeft: isFirst ? 0 : '-16px',
              zIndex: specs.length - idx,
              transformStyle: 'preserve-3d',
            }}
            className="flex flex-col"
          >
            {/* 3D Layered Chevron Banner */}
            <div className="relative h-24 lg:h-28 drop-shadow-[0_10px_18px_rgba(86,0,20,0.18)]">
              <div
                className="w-full h-full flex items-center justify-center transition-transform duration-300 hover:scale-[1.03]"
                style={{
                  background: bgGradient,
                  clipPath,
                }}
              >
                <Icon className="w-8 h-8 lg:w-9 lg:h-9 text-white stroke-[1.7]" />
              </div>
            </div>

            {/* Clean Spec Label & Value Below Chevron (No Numbers) */}
            <div className="pt-4 pr-4 pl-2 lg:pl-5 text-left">
              <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-burgundy-700 block">
                {spec.label}
              </span>
              <p className="text-sm lg:text-base font-heading font-bold text-charcoal-900 mt-1 leading-snug">
                {spec.value}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );

  return (
    <section
      aria-labelledby="corp-polo-specs-heading"
      className="py-12 sm:py-16 lg:py-20 bg-[#FFFDF9] overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Section Header: Consistent Two-Tone Typography, No Description, No Brochure/AeroSoft Text */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-3.5 py-1 rounded-full inline-block">
              PRODUCT SPECIFICATIONS
            </span>
            <h2
              id="corp-polo-specs-heading"
              className="text-2xl sm:text-3xl lg:text-[36px] font-heading font-extrabold text-charcoal-900 mt-2.5 tracking-tight"
            >
              Corporate Polo <span className="text-burgundy-700">T-Shirts</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenSizeChart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-burgundy-50 hover:bg-burgundy-100 text-burgundy-700 font-heading font-semibold text-xs sm:text-sm transition-colors self-start sm:self-auto cursor-pointer shrink-0"
          >
            <Ruler className="w-4 h-4" />
            <span>View Size Chart</span>
          </button>
        </div>

        {/* DESKTOP: 2-Row Interlocking 3D Chevron Flow (No Card Border / No Box Background) */}
        <div className="hidden md:block space-y-10">
          {renderDesktopRow(firstRow, 0)}
          {renderDesktopRow(secondRow, 5)}
        </div>

        {/* MOBILE: Vertical Chevron Flow with Sliding-Roll 3D Animation */}
        <div className="md:hidden space-y-3" style={{ perspective: '900px' }}>
          {CORPORATE_AEROSOFT_SPECS.map((spec, idx) => {
            const Icon = SPEC_ICONS[idx % SPEC_ICONS.length];
            const bgGradient = CHEVRON_GRADIENTS[idx % CHEVRON_GRADIENTS.length];

            return (
              <motion.div
                key={spec.label}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: -56, rotateY: -24 }
                }
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: (idx % 4) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-stretch gap-3.5"
              >
                {/* Vertical Downward Chevron Icon Badge */}
                <div className="w-16 shrink-0 drop-shadow-[0_6px_12px_rgba(86,0,20,0.16)]">
                  <div
                    className="w-full h-full min-h-[68px] flex items-center justify-center"
                    style={{
                      background: bgGradient,
                      clipPath:
                        'polygon(0% 0%, 100% 0%, 100% calc(100% - 14px), 50% 100%, 0% calc(100% - 14px))',
                    }}
                  >
                    <Icon className="w-6 h-6 text-white stroke-[1.8]" />
                  </div>
                </div>

                {/* Spec Label & Value */}
                <div className="flex-1 py-2 flex flex-col justify-center">
                  <span className="text-[10.5px] font-heading font-bold uppercase tracking-wider text-burgundy-700">
                    {spec.label}
                  </span>
                  <p className="text-sm font-heading font-bold text-charcoal-900 mt-0.5 leading-snug">
                    {spec.value}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer Note & Link */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-charcoal-500">
            Note: Paid samples are available for evaluation before bulk order confirmation.
          </p>
          <Link
            to="/category/corporate"
            className="text-xs sm:text-sm font-heading font-semibold text-burgundy-700 hover:text-burgundy-800 underline underline-offset-4"
          >
            View Dedicated Corporate Polo Details →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CorporatePoloSpecsChevron;
