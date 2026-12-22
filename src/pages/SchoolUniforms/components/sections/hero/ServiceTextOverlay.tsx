import { useEffect, useState } from 'react';

const SERVICE_NAMES = [
  'Custom Manufacturing',
  'Quality Fabrics',
  'Custom Branding',
  'Supply Coordination',
  'Institutional Apparel Solutions',
] as const;

interface ServiceTextOverlayProps {
  isPlaying: boolean;
}

export function ServiceTextOverlay({ isPlaying }: ServiceTextOverlayProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (prefersReducedMotion || !isPlaying) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICE_NAMES.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion, isPlaying]);

  return (
    <div
      aria-live="polite"
      className="service-text-overlay pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6 sm:px-14 lg:px-20"
    >
      <div className="max-w-4xl overflow-hidden px-3 py-3">
        <p
          key={prefersReducedMotion ? 'reduced' : activeIndex}
          className={`animated-service-text font-heading text-center text-[22px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#FFFDF9] drop-shadow-[0_4px_18px_rgba(20,0,5,0.85)] min-[375px]:text-[25px] sm:text-[34px] md:text-[40px] lg:text-[46px] xl:text-[52px] ${
            prefersReducedMotion || !isPlaying ? '' : 'animate-service-text-cycle'
          }`}
        >
          {SERVICE_NAMES[activeIndex]}
        </p>
      </div>
    </div>
  );
}
