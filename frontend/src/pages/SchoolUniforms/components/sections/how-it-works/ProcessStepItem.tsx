import type { ProcessStep } from '@/data/schoolUniforms/process';
import { OrganicIconShape } from './OrganicIconShape';

interface ProcessStepItemProps {
  step: ProcessStep;
  index: number;
  isVisible: boolean;
  isActive?: boolean;
  onSelect?: () => void;
}

export function ProcessStepItem({
  step,
  index,
  isVisible,
  isActive = false,
  onSelect,
}: ProcessStepItemProps) {
  return (
    <li
      onClick={onSelect}
      style={{ transitionDelay: `${180 + index * 110}ms` }}
      className={`group relative transition-all duration-500 ease-out ${
        onSelect ? 'cursor-pointer' : ''
      } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}
    >
      {/* Mobile & Tablet Vertical Timeline Layout (< lg) */}
      <div className="flex items-center gap-3.5 py-1.5 sm:gap-5 lg:hidden">
        {/* Timeline golden dot + Burgundy circular step number */}
        <div className="relative z-10 flex shrink-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-[#C9A227] ring-4 ring-[#FFFDF9]"
          />
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#800020] text-[12px] font-medium text-white shadow-sm">
            {step.stepNumber}
          </span>
        </div>

        {/* Organic animated icon background */}
        <OrganicIconShape
          iconName={step.iconName}
          index={index}
          isVisible={isVisible}
          size="sm"
        />

        {/* Step description */}
        <p className="min-w-0 flex-1 text-left text-[14px] font-normal leading-[1.48] text-[#0F172A] sm:text-[15px]">
          {step.label}
        </p>
      </div>

      {/* Desktop Horizontal Timeline Layout (>= lg) */}
      <div
        className={`hidden flex-col items-center text-center lg:flex rounded-2xl px-2 py-3 transition-all duration-300 ${
          isActive ? 'bg-[#FFFDF9]/90 shadow-soft ring-1 ring-[#E8D2AF]/70 -translate-y-1' : ''
        }`}
      >
        {/* Circular animated icon background */}
        <OrganicIconShape
          iconName={step.iconName}
          index={index}
          isVisible={isVisible}
          isActive={isActive}
          size="lg"
        />

        {/* Burgundy circular step number sitting on the curved timeline */}
        <div className="relative z-10 mt-5 flex items-center justify-center">
          <span
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-medium text-white ring-4 ring-[#FFFDF9] transition-all duration-300 group-hover:scale-110 ${
              isActive ? 'scale-110 bg-[#59061A]' : 'bg-[#800020] group-hover:bg-[#59061A]'
            }`}
          >
            {step.stepNumber}
          </span>
        </div>

        {/* Centered step description */}
        <p
          className={`mt-4 max-w-[170px] text-[14px] leading-[1.5] transition-colors duration-300 xl:text-[14.5px] ${
            isActive
              ? 'font-semibold text-[#59061A]'
              : 'font-normal text-[#0F172A] group-hover:text-[#800020]'
          }`}
        >
          {step.label}
        </p>
      </div>
    </li>
  );
}
