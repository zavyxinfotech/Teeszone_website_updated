import type { SolutionItem } from '@/data/schoolUniforms/solutions';
import { cn } from '@/lib/utils';

interface ShowcaseCardProps {
  solution: SolutionItem;
  isFirst?: boolean;
  isActive: boolean;
  showDesktopText: boolean;
  isMobileExpanded: boolean;
  onToggleMobileExpand: () => void;
}

export function ShowcaseCard({
  solution,
  isFirst = false,
  isActive,
  showDesktopText,
  onToggleMobileExpand,
}: ShowcaseCardProps) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#FFFDF9] lg:flex-row">
      {/* Image Area (Desktop: 100% -> 55% on text stage; Mobile: clean upper visual frame) */}
      <button
        type="button"
        onClick={onToggleMobileExpand}
        aria-label={solution.title}
        className={cn(
          'relative block min-h-0 w-full flex-1 overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#800020] lg:h-full lg:flex-none lg:cursor-default',
          'transition-[width] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]',
          showDesktopText ? 'lg:w-[55%]' : 'lg:w-full'
        )}
      >
        {/* Desktop Image */}
        <img
          src={solution.image}
          alt={solution.imageAlt}
          style={{ objectPosition: solution.desktopObjectPosition || 'center center' }}
          className="hidden h-full w-full object-cover lg:block"
          width={1920}
          height={1080}
          loading={isFirst ? 'eager' : 'eager'}
          decoding="async"
        />

        {/* Mobile & Tablet Image */}
        <img
          src={solution.image}
          alt={solution.imageAlt}
          style={{ objectPosition: solution.mobileObjectPosition || 'center 18%' }}
          className="block h-full w-full object-cover lg:hidden"
          width={1200}
          height={750}
          loading={isFirst ? 'eager' : 'eager'}
          decoding="async"
        />

        {/* Desktop White Title Label Sliding In From Left Border (Image Stage Only) */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute bottom-6 left-0 z-10 hidden rounded-r-lg border-l-4 border-[#800020] bg-white px-5 py-3 shadow-[0_6px_20px_rgba(89,6,26,0.14)] transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block',
            isActive && !showDesktopText
              ? 'translate-x-0 opacity-100'
              : '-translate-x-full opacity-0'
          )}
        >
          <p className="font-heading text-[22px] font-semibold leading-snug tracking-[-0.01em] text-[#59061A]">
            {solution.title}
          </p>
        </div>
      </button>

      {/* Desktop Right-Side 45% Description Panel */}
      <div
        className={cn(
          'hidden overflow-hidden bg-[#FFFDF9] lg:flex lg:h-full lg:flex-col lg:justify-center',
          'transition-[width,opacity] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]',
          showDesktopText ? 'lg:w-[45%] lg:opacity-100' : 'pointer-events-none lg:w-0 lg:opacity-0'
        )}
      >
        <div
          className={cn(
            'w-full min-w-[340px] px-8 py-8 transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] xl:px-14',
            showDesktopText ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
          )}
        >
          <h3 className="font-heading text-[28px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#59061A] xl:text-[34px]">
            {solution.title}
          </h3>
          <div className="mt-3 h-[3px] w-16 rounded-full bg-[#C9A227]" aria-hidden="true" />
          <p className="mt-5 max-w-lg text-[16px] font-normal leading-[1.68] text-[#475569] xl:text-[17.5px]">
            {solution.description}
          </p>
        </div>
      </div>

      {/* Mobile & Tablet Visible Card Content Below Image */}
      <div className="shrink-0 border-t border-[#F0E2E5] bg-[#FFFDF9] px-5 py-4 sm:px-7 sm:py-5 lg:hidden">
        <h3 className="font-heading text-[18px] font-semibold leading-snug text-[#59061A] sm:text-[21px]">
          {solution.title}
        </h3>
        <div className="mt-2 h-[2.5px] w-12 rounded-full bg-[#C9A227]" aria-hidden="true" />
        <p className="mt-2 text-[14px] font-normal leading-[1.58] text-[#475569] sm:text-[15.5px]">
          {solution.description}
        </p>
      </div>
    </div>
  );
}
