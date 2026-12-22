import type { ProcessStep } from '@/data/schoolUniforms/process';
import { Icon } from '../../ui/Icon';
import { cn } from '@/lib/utils';

interface OrganicIconShapeProps {
  iconName: ProcessStep['iconName'];
  index: number;
  isVisible: boolean;
  isActive?: boolean;
  size?: 'sm' | 'lg';
}

export function OrganicIconShape({
  iconName,
  index,
  isActive = false,
  size = 'lg',
}: OrganicIconShapeProps) {
  const isWarm = index % 2 === 1;
  const dimensions =
    size === 'sm' ? 'h-14 w-14 sm:h-16 sm:w-16' : 'h-[76px] w-[76px] xl:h-[84px] xl:w-[84px]';
  const iconSize = size === 'sm' ? 'h-5 w-5 sm:h-6 sm:w-6' : 'h-7 w-7';

  return (
    <div className={`relative flex shrink-0 items-center justify-center ${dimensions}`}>
      {/* Circular background design */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 rounded-full border transition-all duration-300 ease-out group-hover:scale-110',
          isWarm ? 'bg-[#FBF2D8]' : 'bg-[#FDF2F4]',
          isActive
            ? 'scale-105 border-[#C9A227] ring-4 ring-[#C9A227]/20 shadow-sm'
            : 'border-[#EBD5DA]/70'
        )}
      />

      {/* Subtle thin golden decorative curve along lower-left contour */}
      <svg
        aria-hidden="true"
        viewBox="0 0 84 84"
        fill="none"
        className={cn(
          'pointer-events-none absolute -inset-1 h-[calc(100%+8px)] w-[calc(100%+8px)] transition-transform duration-300 ease-out group-hover:rotate-6',
          isActive ? 'rotate-6' : ''
        )}
      >
        <path
          d="M 10 48 C 12 64, 24 74, 42 76"
          stroke="#C9A227"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Sharp, stable burgundy line icon */}
      <Icon
        name={iconName}
        className={cn(
          'relative z-10 stroke-[1.6] text-[#800020] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:rotate-3',
          isActive ? '-translate-y-0.5 scale-110' : '',
          iconSize
        )}
      />
    </div>
  );
}
