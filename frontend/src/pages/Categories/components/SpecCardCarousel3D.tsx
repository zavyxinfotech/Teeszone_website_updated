import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Sparkles, Shirt, Users, Layers, Ruler, Clock, Package } from 'lucide-react';
import { ProductCategory } from '@/data/products';

interface SpecTechnique {
  name: string;
  description: string;
}

interface SpecCardCarousel3DProps {
  slug: ProductCategory;
  badge: string;
  heading: string;
  subtitle: string;
  techniques: SpecTechnique[];
}

function getCardIcons(slug: ProductCategory) {
  if (slug === 'sports-academics') return [Sparkles, Shirt, Users] as const;
  if (slug === 'school') return [Layers, Ruler, Sparkles] as const;
  return [Layers, Clock, Package] as const;
}

export const SpecCardCarousel3D: React.FC<SpecCardCarousel3DProps> = ({
  slug,
  badge,
  heading,
  subtitle,
  techniques,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.25 });
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [activeIndex, setActiveIndex] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const isDesktop = viewportWidth >= 1024;
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024;

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onVisibility = () => setIsTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const total = techniques.length;
  const isAutoPlaying =
    isInView && isTabVisible && !isHovered && !isUserPaused && !shouldReduceMotion && total > 1;

  // Auto-scroll after cards align into view
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, total]);

  const icons = getCardIcons(slug);

  const handleCardClick = (idx: number) => {
    setIsUserPaused(true);
    setActiveIndex(idx);
  };

  return (
    <div ref={sectionRef} className="w-full space-y-8 sm:space-y-10 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-3xl">
        <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-3.5 py-1 rounded-full inline-block">
          {badge}
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-heading font-extrabold text-charcoal-900 mt-2.5 tracking-tight leading-tight">
          {heading}
        </h2>
        <p className="text-sm sm:text-base text-charcoal-600 mt-2 leading-relaxed">{subtitle}</p>
      </div>

      {/* 3D Perspective Carousel Stage (No bottom round frame) */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ perspective: '1300px' }}
        className="relative w-full h-[320px] sm:h-[340px] md:h-[360px] flex items-center justify-center select-none"
      >
        {/* Subtle Ambient Burgundy/Pink Glow Behind Center Card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[280px] sm:w-[420px] h-[220px] sm:h-[260px] rounded-full bg-radial from-[#80011F]/16 via-pink-200/25 to-transparent blur-2xl"
        />

        {techniques.map((tech, idx) => {
          // Compute circular relative offset: -1 (left), 0 (center), +1 (right)
          let offset = idx - activeIndex;
          if (offset > Math.floor(total / 2)) offset -= total;
          if (offset < -Math.floor(total / 2)) offset += total;

          const isCenter = offset === 0;
          const Icon = icons[idx % icons.length];

          const targetX = isDesktop ? offset * 300 : isTablet ? offset * 220 : offset * 175;
          const targetScale = isCenter
            ? isDesktop
              ? 1.05
              : 1
            : isDesktop
              ? 0.85
              : isTablet
                ? 0.82
                : 0.78;
          const targetRotateY = offset * (isDesktop ? -16 : -18);
          const targetRotateZ = offset * 2.5;
          const targetOpacity = isCenter ? 1 : isDesktop ? 0.88 : 0.55;

          // Scroll-in entrance from left & right on every scroll into view
          const entryX =
            offset < 0 ? targetX - 110 : offset > 0 ? targetX + 110 : 0;
          const entryY = isCenter ? 28 : 10;

          return (
            <motion.div
              key={tech.name}
              onClick={() => handleCardClick(idx)}
              role="button"
              tabIndex={0}
              aria-pressed={isCenter}
              aria-label={`${tech.name}: ${tech.description}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(idx);
                }
              }}
              initial={
                shouldReduceMotion
                  ? { opacity: targetOpacity, x: targetX, scale: targetScale }
                  : { opacity: 0, x: entryX, y: entryY, scale: targetScale * 0.9 }
              }
              animate={
                isInView || shouldReduceMotion
                  ? {
                      opacity: targetOpacity,
                      x: targetX,
                      y: isCenter ? -6 : 6,
                      scale: targetScale,
                      rotateY: shouldReduceMotion ? 0 : targetRotateY,
                      rotateZ: shouldReduceMotion ? 0 : targetRotateZ,
                    }
                  : {
                      opacity: 0,
                      x: entryX,
                      y: entryY,
                      scale: targetScale * 0.9,
                    }
              }
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                zIndex: isCenter ? 30 : 15,
                transformStyle: 'preserve-3d',
              }}
              className={`absolute w-[265px] sm:w-[300px] md:w-[320px] min-h-[250px] sm:min-h-[270px] rounded-[28px] p-6 sm:p-7 flex flex-col items-center justify-center text-center cursor-pointer transition-shadow duration-500 bg-gradient-to-br from-white via-[#FFFDFD] to-[#F7F0F2] ${
                isCenter
                  ? 'ring-2 ring-[#80011F]/70 shadow-[0_24px_52px_-12px_rgba(128,1,31,0.28),0_0_26px_rgba(219,39,119,0.16),0_6px_0_0_#E6CCD4]'
                  : 'border border-white/90 shadow-[0_16px_34px_-10px_rgba(32,12,18,0.14),0_5px_0_0_#EAE0E3]'
              }`}
            >
              {/* Soft Top Inner Gloss */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
              />

              {/* Circular Icon Medallion */}
              <div
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mb-4 transition-colors duration-300 ${
                  isCenter
                    ? 'bg-burgundy-50 text-burgundy-700 ring-1 ring-burgundy-200/80 shadow-2xs'
                    : 'bg-[#FAF5F6] text-burgundy-700/85'
                }`}
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.9]" />
              </div>

              <h3 className="font-heading font-extrabold text-base sm:text-lg text-charcoal-900 leading-snug">
                {tech.name}
              </h3>

              <p className="text-xs sm:text-[13px] text-charcoal-600 mt-2 leading-relaxed">
                {tech.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2">
        {techniques.map((tech, idx) => (
          <button
            key={tech.name}
            type="button"
            onClick={() => handleCardClick(idx)}
            aria-label={`Focus ${tech.name}`}
            className={`h-2.5 rounded-full transition-all cursor-pointer ${
              idx === activeIndex
                ? 'w-7 bg-burgundy-700'
                : 'w-2.5 bg-burgundy-200 hover:bg-burgundy-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default SpecCardCarousel3D;
