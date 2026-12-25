import { Sprout } from 'lucide-react';
import { useCmsContent } from '@/hooks/useCmsContent';

export function WhyChooseContent() {
  const { getSectionText } = useCmsContent();
  const eyebrow = getSectionText('school-uniforms', 'why_teeszone', 'eyebrow', 'WHY CHOOSE TEESZONE');
  const heading = getSectionText('school-uniforms', 'why_teeszone', 'heading', '');

  return (
    <div className="flex flex-col items-start text-left">
      {/* Eyebrow Section Label */}
      <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#6B021C] sm:text-[12.5px]">
        <Sprout className="h-3.5 w-3.5 stroke-[1.75] text-[#800020]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      {/* Headline: 1 single line on desktop, 2 lines on mobile */}
      <h2 className="mt-4 font-heading text-[22px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#59061A] min-[375px]:text-[24px] sm:text-[30px] lg:whitespace-nowrap lg:text-[32px] xl:text-[38px] 2xl:text-[42px]">
        {heading ? (
          heading
        ) : (
          <>
            <span>More Than Uniforms.</span>
            <br className="lg:hidden" />
            <span className="text-[#800020] lg:ml-2">A Complete Apparel Partnership.</span>
          </>
        )}
      </h2>

      {/* Subtle Golden Underline Below Heading */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 14"
        fill="none"
        preserveAspectRatio="none"
        className="mt-2.5 h-2.5 w-44 sm:w-52 lg:w-64"
      >
        <path
          d="M 3 10 C 70 3, 152 3, 217 8"
          stroke="#C9A227"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
