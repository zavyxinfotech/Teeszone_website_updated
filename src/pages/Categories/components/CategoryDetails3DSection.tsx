import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Clock, Layers, ShieldCheck, Shirt, Sparkles, Users } from 'lucide-react';
import { ProductCategory } from '@/data/products';
import { Button } from '@/components/common/Button';

export interface CategorySpecItem {
  label: string;
  value: string;
}

interface CategoryDetails3DSectionProps {
  slug: ProductCategory;
  heading: string;
  specs: CategorySpecItem[];
  ctaText: string;
  onCtaClick: () => void;
}

function getLayerIcons(slug: ProductCategory) {
  if (slug === 'sports-academics') return [Sparkles, Shirt, Users] as const;
  if (slug === 'school') return [Shirt, ShieldCheck, Layers] as const;
  return [Layers, Sparkles, Clock] as const;
}

const LAYER_STYLES = [
  {
    surface:
      'linear-gradient(135deg, rgba(255, 255, 255, 0.92) 0%, rgba(253, 242, 244, 0.84) 55%, rgba(255, 247, 237, 0.88) 100%)',
    border: 'rgba(128, 0, 32, 0.22)',
    rim: '#E7D5D9',
    glow: 'rgba(128, 0, 32, 0.14)',
    iconColor: '#800020',
  },
  {
    surface:
      'linear-gradient(135deg, rgba(255, 253, 249, 0.92) 0%, rgba(254, 239, 216, 0.86) 58%, rgba(245, 230, 179, 0.78) 100%)',
    border: 'rgba(212, 175, 55, 0.42)',
    rim: '#E5CFA0',
    glow: 'rgba(212, 175, 55, 0.22)',
    iconColor: '#6B021C',
  },
  {
    surface:
      'linear-gradient(135deg, rgba(232, 204, 110, 0.92) 0%, rgba(212, 175, 55, 0.88) 55%, rgba(184, 134, 11, 0.86) 100%)',
    border: 'rgba(128, 0, 32, 0.28)',
    rim: '#9E7410',
    glow: 'rgba(212, 175, 55, 0.34)',
    iconColor: '#59061A',
  },
] as const;

export const CategoryDetails3DSection: React.FC<CategoryDetails3DSectionProps> = ({
  slug,
  heading,
  specs,
  ctaText,
  onCtaClick,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const isInView = useInView(stageRef, { once: false, amount: 0.16 });

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [progressIndex, setProgressIndex] = useState(0);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const total = specs.length;
  const maxIndex = Math.max(0, total - 1);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 30,
    mass: 0.45,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (shouldReduceMotion || maxIndex === 0) return;
    const clamped = Math.min(1, Math.max(0, latest));
    setProgressIndex(clamped * maxIndex);
  });

  const activeIndex = Math.min(maxIndex, Math.max(0, Math.round(progressIndex)));

  const activeLayer =
    maxIndex > 0 ? Math.min(2, Math.floor((activeIndex / maxIndex) * 2.99)) : 0;

  const layerIcons = getLayerIcons(slug);

  const handleSelectCard = (targetIdx: number) => {
    if (shouldReduceMotion || !trackRef.current || maxIndex === 0) {
      setProgressIndex(targetIdx);
      return;
    }

    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(1, trackRef.current.offsetHeight - window.innerHeight);
    const ratio = targetIdx / maxIndex;
    const destinationY = trackTop + ratio * scrollableDistance;

    window.scrollTo({
      top: destinationY,
      behavior: 'smooth',
    });
  };

  if (shouldReduceMotion) {
    return (
      <div ref={stageRef} className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-heading font-extrabold text-charcoal-900 tracking-tight leading-tight">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex justify-center py-4">
            <div className="flex flex-col gap-3 w-full max-w-[300px]">
              {layerIcons.map((Icon, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-4 border border-[#D4AF37]/40 bg-white/90 shadow-soft flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {specs.map((spec, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={spec.label}
                  type="button"
                  onClick={() => handleSelectCard(idx)}
                  className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-colors ${
                    isSelected
                      ? 'bg-white border-burgundy-700 ring-1 ring-[#D4AF37]/60'
                      : 'bg-white/80 border-burgundy-100 hover:bg-white'
                  }`}
                >
                  <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700 block">
                    {spec.label}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-charcoal-900 block mt-1">
                    {spec.value}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex justify-center lg:justify-end">
          <Button
            variant="primary"
            size="md"
            onClick={onCtaClick}
            className="w-full sm:w-auto min-w-[260px] justify-center rounded-xl bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium py-3.5 px-8 text-sm"
          >
            {ctaText}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={trackRef}
      className="relative w-full"
      style={{
        height: isDesktop ? `${Math.max(200, total * 48)}vh` : `${Math.max(190, total * 42)}vh`,
      }}
    >
      {/* Sticky Full-Viewport Composition */}
      <div
        ref={stageRef}
        className="sticky top-[64px] md:top-[72px] lg:top-[76px] w-full min-h-[calc(100svh-76px)] flex items-center py-5 sm:py-7 lg:py-10 pb-8 sm:pb-10 overflow-x-clip"
      >
        {/* Subtle Ambient Burgundy & Gold Atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -left-20 top-1/4 w-[340px] sm:w-[460px] h-[340px] sm:h-[460px] rounded-full bg-[radial-gradient(circle,rgba(128,0,32,0.08)_0%,rgba(212,175,55,0.08)_45%,transparent_72%)] blur-2xl" />
          <div className="absolute -right-16 bottom-1/4 w-[320px] sm:w-[440px] h-[320px] sm:h-[440px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.11)_0%,rgba(128,0,32,0.05)_48%,transparent_74%)] blur-2xl" />
        </div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading (No Badge, No Count Indicator) */}
          <div className="mb-3 sm:mb-5 lg:mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-heading font-extrabold text-charcoal-900 tracking-tight leading-tight">
              {heading}
            </h2>
          </div>

          {/* Two-Column Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-8 items-center">
            {/* LEFT: Layered 3D Floating Glass Cards (Synchronized with Right Active Card) */}
            <div className="lg:col-span-5 flex items-center justify-center relative">
              <div
                className="relative w-[210px] h-[155px] sm:w-[260px] sm:h-[200px] md:w-[290px] md:h-[225px] lg:w-[340px] lg:h-[320px] flex items-center justify-center select-none"
                style={{ perspective: '1200px' }}
              >
                {/* Ground Shadow Ring */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-1 sm:bottom-2 w-[160px] sm:w-[210px] lg:w-[260px] h-[34px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(128,0,32,0.18)_0%,rgba(212,175,55,0.12)_50%,transparent_75%)] blur-md"
                />

                {[2, 1, 0].map((layerIdx) => {
                  const Icon = layerIcons[layerIdx];
                  const styleCfg = LAYER_STYLES[layerIdx];
                  const isHighlighted = activeLayer === layerIdx;

                  // Slot 0 = top/front, Slot 1 = middle, Slot 2 = bottom/rear
                  // Active layer always pops forward and rises to Slot 0 (top/front)
                  const slotPosition = isHighlighted
                    ? 0
                    : layerIdx < activeLayer
                      ? layerIdx + 1
                      : layerIdx;

                  const slotOffsetsDesktop = [-62, 2, 62];
                  const slotOffsetsMobile = [-34, 2, 36];
                  const targetY = isDesktop
                    ? slotOffsetsDesktop[slotPosition]
                    : slotOffsetsMobile[slotPosition];

                  const slotScales = [1.06, 0.96, 0.91];
                  const targetScale = slotScales[slotPosition];

                  // Sequential slide-up from below on section entry
                  const staggerDelay = (2 - layerIdx) * 0.14;

                  return (
                    <motion.div
                      key={layerIdx}
                      initial={{ opacity: 0, y: targetY + 75, scale: 0.9 }}
                      animate={
                        isInView
                          ? {
                              opacity: 1,
                              y: targetY,
                              scale: targetScale,
                            }
                          : { opacity: 0, y: targetY + 75, scale: 0.9 }
                      }
                      transition={{
                        opacity: { duration: 0.55, delay: staggerDelay, ease: [0.22, 1, 0.36, 1] },
                        y: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                        scale: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                      }}
                      style={{
                        zIndex: isHighlighted ? 40 : 30 - slotPosition * 10,
                        transformStyle: 'preserve-3d',
                      }}
                      className="absolute flex items-center justify-center"
                    >
                      <div
                        style={{
                          transform: isDesktop
                            ? 'rotateX(56deg) rotateZ(-42deg)'
                            : 'rotateX(56deg) rotateZ(-42deg) scale(0.74)',
                          background: styleCfg.surface,
                          borderColor: isHighlighted ? '#800020' : styleCfg.border,
                          boxShadow: isHighlighted
                            ? `0 11px 0 0 ${styleCfg.rim}, 0 26px 40px -10px ${styleCfg.glow}, 0 0 24px rgba(212, 175, 55, 0.38)`
                            : `0 8px 0 0 ${styleCfg.rim}, 0 16px 26px -12px rgba(32, 12, 18, 0.16)`,
                        }}
                        className="relative w-[148px] h-[148px] sm:w-[172px] sm:h-[172px] lg:w-[205px] lg:h-[205px] rounded-[28px] border backdrop-blur-md flex items-center justify-center transition-[box-shadow,border-color] duration-500"
                      >
                        {/* Specular Glass Reflection */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[28px] bg-gradient-to-br from-white/70 via-transparent to-transparent"
                        />
                        {/* Inner Gold/Burgundy Hairline */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-[6px] rounded-[22px] border border-white/50"
                        />
                        {/* Centered Icon (Exclusive to Left-Side 3D Cards) */}
                        <div
                          style={{
                            transform: 'rotateZ(42deg)',
                            color: styleCfg.iconColor,
                          }}
                          className="relative z-10 flex items-center justify-center"
                        >
                          <Icon className="w-11 h-11 lg:w-14 lg:h-14 stroke-[1.6]" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Curved Connector Arc (Desktop) */}
              <div
                aria-hidden="true"
                className="hidden lg:flex items-center justify-center absolute -right-5 top-1/2 -translate-y-1/2 pointer-events-none"
              >
                <svg width="46" height="240" viewBox="0 0 46 240" fill="none">
                  <path
                    d="M6 16 C34 72, 34 168, 6 224"
                    stroke="url(#tzGoldBurgundyArc)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  {[0, 1, 2].map((nodeIdx) => {
                    const cy = nodeIdx === 0 ? 46 : nodeIdx === 1 ? 120 : 194;
                    const cx = nodeIdx === 1 ? 26 : 18;
                    const active = activeLayer === nodeIdx;
                    return (
                      <circle
                        key={nodeIdx}
                        cx={cx}
                        cy={cy}
                        r={active ? 5.5 : 3.5}
                        fill={active ? '#800020' : '#FFFDF9'}
                        stroke={active ? '#D4AF37' : '#C59B27'}
                        strokeWidth={active ? 2 : 1.5}
                      />
                    );
                  })}
                  <defs>
                    <linearGradient id="tzGoldBurgundyArc" x1="0" y1="0" x2="0" y2="240" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#D4AF37" stopOpacity="0.2" />
                      <stop offset="0.5" stopColor="#800020" stopOpacity="0.55" />
                      <stop offset="1" stopColor="#D4AF37" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* RIGHT: Vertical Scroll-Driven 3D Card Stack (No Icons, No Shadows, No Counts) */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-stretch">
              <div
                style={{ perspective: '1200px' }}
                className="relative w-full h-[230px] sm:h-[260px] lg:h-[340px] flex items-center justify-center overflow-hidden"
              >
                {specs.map((spec, idx) => {
                  const delta = idx - progressIndex;
                  const absDelta = Math.abs(delta);
                  const isVisible = absDelta <= 2.25;

                  if (!isVisible) return null;

                  const isActive = idx === activeIndex;
                  const translateY = delta * (isDesktop ? 108 : 66);
                  const scale = Math.max(0.76, 1 - absDelta * 0.1);
                  const opacity = Math.max(0, 1 - absDelta * 0.44);
                  const blurPx = absDelta < 0.18 ? 0 : Math.min(4.5, absDelta * 2.1);
                  const rotateX = delta * -6.5;
                  const zIndex = 40 - Math.round(absDelta * 12);

                  return (
                    <button
                      key={spec.label}
                      type="button"
                      onClick={() => handleSelectCard(idx)}
                      aria-current={isActive ? 'true' : undefined}
                      style={{
                        zIndex,
                        opacity,
                        filter: blurPx > 0 ? `blur(${blurPx.toFixed(2)}px)` : 'none',
                        transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateX(${rotateX.toFixed(2)}deg)`,
                        transformStyle: 'preserve-3d',
                      }}
                      className={`absolute w-full max-w-[580px] h-[114px] sm:h-[126px] lg:h-[144px] rounded-[24px] px-5 sm:px-7 lg:px-8 py-4 text-left flex flex-col justify-center cursor-pointer transition-[border-color,background-color] duration-300 ${
                        isActive
                          ? 'bg-white/95 backdrop-blur-md border border-[#800020]/55 ring-1 ring-[#D4AF37]/60'
                          : 'bg-white/80 backdrop-blur-sm border border-[#D4AF37]/25 hover:bg-white/90'
                      }`}
                    >
                      {/* Top Specular Edge */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent"
                      />

                      {/* Original Category Content (Text Only) */}
                      <div className="min-w-0 w-full">
                        <span
                          className={`text-[11px] sm:text-xs font-heading font-bold uppercase tracking-wider block ${
                            isActive ? 'text-burgundy-700' : 'text-charcoal-500'
                          }`}
                        >
                          {spec.label}
                        </span>
                        <p className="text-xs sm:text-sm lg:text-[15px] font-medium text-charcoal-900 mt-1 leading-snug line-clamp-3">
                          {spec.value}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Progress Dots + Unobstructed CTA Row */}
              <div className="relative z-30 mt-5 sm:mt-6 w-full max-w-[580px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2" role="tablist" aria-label={heading}>
                  {specs.map((spec, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={spec.label}
                        type="button"
                        onClick={() => handleSelectCard(idx)}
                        aria-label={`View ${spec.label}`}
                        aria-selected={isActive}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? 'w-8 bg-gradient-to-r from-burgundy-700 to-[#D4AF37]'
                            : 'w-2.5 bg-burgundy-200/80 hover:bg-burgundy-400'
                        }`}
                      />
                    );
                  })}
                </div>

                <Button
                  variant="primary"
                  size="md"
                  onClick={onCtaClick}
                  className="relative z-30 w-full sm:w-auto justify-center rounded-xl bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium py-3.5 px-7 text-sm border border-[#D4AF37]/25"
                >
                  {ctaText}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryDetails3DSection;
