import React, { useRef, useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { useCmsContent } from '@/hooks/useCmsContent';

export interface Milestone {
  id: string;
  indexStr: string;
  yearOrDate: string;
  title: string;
  description: string;
  image: string;
  leftPct: number;
  curveYPct: number;
  dateSizeClass: string;
}

const MILESTONES: Milestone[] = [
  {
    id: 'chennai',
    indexStr: '01',
    yearOrDate: '2024',
    title: 'Started in Chennai',
    description: 'Launched our custom apparel journey in Chennai.',
    image: '/assets/images/about/milestones/m1_chennai-card.webp',
    leftPct: 5.5,
    curveYPct: 79,
    dateSizeClass: 'w-[44px] h-[44px] xl:w-[50px] xl:h-[50px] text-[9.5px] xl:text-[10.5px]',
  },
  {
    id: 'incorporation',
    indexStr: '02',
    yearOrDate: 'NOV 2025',
    title: 'Official Incorporation',
    description: 'Formally incorporated to scale operations.',
    image: '/assets/images/about/milestones/m2_incorporation-card.webp',
    leftPct: 17.7,
    curveYPct: 74.5,
    dateSizeClass: 'w-[48px] h-[48px] xl:w-[54px] xl:h-[54px] text-[9.5px] xl:text-[10.5px]',
  },
  {
    id: 'bengaluru',
    indexStr: '03',
    yearOrDate: '2025',
    title: 'Bengaluru Branch',
    description: 'Opened our first branch in Bengaluru.',
    image: '/assets/images/about/milestones/m3_bengaluru-card.webp',
    leftPct: 29.9,
    curveYPct: 69.5,
    dateSizeClass: 'w-[52px] h-[52px] xl:w-[58px] xl:h-[58px] text-[10px] xl:text-[11px]',
  },
  {
    id: 'erode',
    indexStr: '04',
    yearOrDate: 'ERODE',
    title: 'Texvalley Corporate Office',
    description: 'Set up our corporate office at Texvalley, Erode.',
    image: '/assets/images/about/milestones/m4_texvalley-card.webp',
    leftPct: 42.1,
    curveYPct: 64,
    dateSizeClass: 'w-[56px] h-[56px] xl:w-[62px] xl:h-[62px] text-[10.5px] xl:text-[11.5px]',
  },
  {
    id: 'puducherry',
    indexStr: '05',
    yearOrDate: 'AUG 2026',
    title: 'Puducherry Expansion',
    description: 'Expanded our apparel services to Puducherry.',
    image: '/assets/images/about/milestones/m5_puducherry-card.webp',
    leftPct: 54.3,
    curveYPct: 57.5,
    dateSizeClass: 'w-[60px] h-[60px] xl:w-[68px] xl:h-[68px] text-[11px] xl:text-[12px]',
  },
  {
    id: 'kanchipuram',
    indexStr: '06',
    yearOrDate: 'SEP 2026',
    title: 'Kanchipuram Expansion',
    description: 'Opened our branch in Kanchipuram.',
    image: '/assets/images/about/milestones/m6_kanchipuram-card.webp',
    leftPct: 66.5,
    curveYPct: 50.5,
    dateSizeClass: 'w-[64px] h-[64px] xl:w-[74px] xl:h-[74px] text-[11px] xl:text-[12.5px]',
  },
  {
    id: 'ilaiyaraaja',
    indexStr: '07',
    yearOrDate: 'NOV 2026',
    title: 'Ilaiyaraaja Event Merchandise',
    description:
      'Delivered official merchandise for the Ilaiyaraaja live event on Nov 1, 2026.',
    image: '/assets/images/about/event-partnership-stage.webp',
    leftPct: 78.7,
    curveYPct: 43,
    dateSizeClass: 'w-[68px] h-[68px] xl:w-[78px] xl:h-[78px] text-[11.5px] xl:text-[13px]',
  },
];

/**
 * Premium multi-tone burgundy mountain peak + waving summit flag motif for "The Journey Continues..."
 */
const JourneyContinuesMotif: React.FC<{ className?: string }> = ({
  className = 'w-10 h-10',
}) => (
  <svg
    viewBox="0 0 48 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="motifMountainMain" x1="6" y1="38" x2="40" y2="12" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#C93B5B" />
        <stop offset="55%" stopColor="#940E2E" />
        <stop offset="100%" stopColor="#5D0015" />
      </linearGradient>
      <linearGradient id="motifMountainBack" x1="16" y1="38" x2="44" y2="20" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E48EA0" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#80011F" stopOpacity="0.85" />
      </linearGradient>
      <linearGradient id="motifFlagGrad" x1="23" y1="4" x2="39" y2="12" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#A6183A" />
        <stop offset="100%" stopColor="#6D0019" />
      </linearGradient>
    </defs>
    {/* Subtle rising summit trail */}
    <path
      d="M4 40C14 39 24 36 39 33"
      stroke="#80011F"
      strokeOpacity="0.22"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeDasharray="3 3"
    />
    {/* Secondary ridge */}
    <path d="M20 36L31 20.5L43 36H20Z" fill="url(#motifMountainBack)" />
    {/* Primary summit */}
    <path d="M5 36L19.5 14.5L29 27L33 22L41 36H5Z" fill="url(#motifMountainMain)" />
    {/* Ridge light highlights */}
    <path d="M19.5 14.5L23.5 21L19.5 23L16 20L19.5 14.5Z" fill="#FFF7F8" fillOpacity="0.85" />
    <path d="M31 20.5L33.5 24.5L31 25.5L28.8 23.5L31 20.5Z" fill="#FFF7F8" fillOpacity="0.7" />
    {/* Summit flag pole & waving pennant */}
    <path d="M19.5 15V4" stroke="#6D0019" strokeWidth="2" strokeLinecap="round" />
    <path
      d="M20.5 4.4C24.5 3.6 28.5 6.4 33 5.2C31.2 7.5 31.2 9.4 33 11.4C28.5 12.2 24.5 9.8 20.5 10.6V4.4Z"
      fill="url(#motifFlagGrad)"
    />
  </svg>
);

interface MilestoneCard3DProps {
  milestone: Milestone;
  isActive?: boolean;
  isLast?: boolean;
  isMobile?: boolean;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
  onClick?: () => void;
  shouldReduceMotion: boolean | null;
}

/**
 * Sculpted 3D perspective card (shadowless surface):
 * - At rest: compact size showing only the milestone photograph.
 * - On scroll-active or hover (desktop & mobile): enlarges smoothly to full size
 *   while the stepped-notch bottom title plate swipes up from the bottom edge.
 */
const MilestoneCard3D: React.FC<MilestoneCard3DProps> = ({
  milestone,
  isActive = false,
  isLast = false,
  isMobile = false,
  onHoverStart,
  onHoverEnd,
  onClick,
  shouldReduceMotion,
}) => {
  const showTitle = isActive;

  return (
    <div
      className="[perspective:950px] w-full"
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onClick={onClick}
    >
      <motion.div
        initial={false}
        animate={{
          scale: isActive ? 1 : 0.84,
          y: shouldReduceMotion ? 0 : isActive ? (isMobile ? -3 : -6) : 0,
          rotateX: shouldReduceMotion ? 0 : isActive ? -2 : 0,
          rotateY: shouldReduceMotion ? 0 : isActive ? 3 : 0,
        }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'bottom center' }}
        className="relative group [transform-style:preserve-3d] cursor-pointer"
      >
        {/* Main 3D sculpted surface (no background shadow) */}
        <div
          className={`relative overflow-hidden bg-[#FFFDFC] border transition-colors duration-300 ${
            isMobile
              ? 'rounded-tl-[14px] rounded-tr-[8px] rounded-bl-[8px] rounded-br-[14px]'
              : 'rounded-tl-[20px] rounded-tr-[10px] rounded-bl-[10px] rounded-br-[20px]'
          } ${
            isActive
              ? 'border-[#80011F]/45'
              : isLast
                ? 'border-[#80011F]/28'
                : 'border-[#80011F]/18'
          }`}
        >
          {/* Milestone Photo Layer */}
          <div
            className={`relative w-full overflow-hidden bg-[#F3E6E3] ${
              isMobile
                ? 'h-[42px] min-[375px]:h-[48px] sm:h-[58px]'
                : 'h-[82px] xl:h-[94px] 2xl:h-[104px]'
            }`}
          >
            <img
              src={milestone.image}
              alt={`${milestone.yearOrDate} - ${milestone.title}`}
              className={`w-full h-full object-cover object-center transition-transform duration-500 ease-out ${
                isActive ? 'scale-[1.06]' : 'group-hover:scale-[1.06]'
              }`}
              loading={isMobile ? 'eager' : 'lazy'}
            />
            {/* Soft depth lighting */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#24030B]/20 via-transparent to-white/10 pointer-events-none"
            />
          </div>

          {/* Sculpted Stepped-Notch Cream Foreground Plate: swipes up from bottom on scroll/hover */}
          <motion.div
            initial={false}
            animate={
              showTitle
                ? { y: 0, opacity: 1, height: 'auto', marginTop: isMobile ? -10 : -14 }
                : { y: '100%', opacity: 0, height: 0, marginTop: 0 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.15 : 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 bg-[#FFFDFC] text-center overflow-visible"
          >
            {/* Organic stepped-notch top silhouette inspired by reference card */}
            <svg
              viewBox="0 0 200 18"
              preserveAspectRatio="none"
              className={`absolute left-0 w-full pointer-events-none ${
                isMobile ? '-top-[11px] h-[12px]' : '-top-[17px] h-[18px]'
              }`}
              aria-hidden="true"
            >
              <path
                d="M0 14C0 6.268 6.268 0 14 0H92C106 0 112 9.5 128 9.5H200V18H0V14Z"
                fill="#FFFDFC"
              />
            </svg>

            <div className={isMobile ? 'px-1.5 pt-0.5 pb-1' : 'px-2.5 pt-1.5 pb-2 xl:px-3 xl:pt-2 xl:pb-2.5'}>
              <h3
                className={`font-roboto font-medium text-[#80011F] leading-[1.2] tracking-normal ${
                  isMobile
                    ? 'text-[11px] min-[375px]:text-xs sm:text-sm'
                    : 'text-[15px] xl:text-[16px] 2xl:text-[17.5px]'
                }`}
              >
                {milestone.title}
              </h3>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export const OurStory: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const desktopScrollRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const { getSectionText, getSectionList } = useCmsContent();

  const storyEyebrow = getSectionText('about', 'our_story', 'eyebrow', 'OUR STORY');
  const storyHeading = getSectionText(
    'about',
    'our_story',
    'heading',
    'From a Small Beginning to a Growing Apparel Brand'
  );
  const storySubtitle = getSectionText(
    'about',
    'our_story',
    'subtitle',
    'A journey of growth, expansion and trusted apparel solutions.'
  );

  const milestones = useMemo<Milestone[]>(() => {
    const cmsItems = getSectionList<{
      yearOrDate?: string;
      period?: string;
      title?: string;
      description?: string;
      image?: string;
    }>('about', 'our_story', 'milestones', []);
    if (!cmsItems || cmsItems.length === 0) return MILESTONES;
    return MILESTONES.map((base, idx) => {
      const override = cmsItems[idx];
      if (!override) return base;
      return {
        ...base,
        yearOrDate: override.yearOrDate || override.period || base.yearOrDate,
        title: override.title || base.title,
        description: override.description || base.description,
        image: override.image || base.image,
      };
    });
  }, [getSectionList]);
  const [scrollActiveIdx, setScrollActiveIdx] = useState<number>(-1);
  const [mobileScrollActiveIdx, setMobileScrollActiveIdx] = useState<number>(-1);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileHoveredIdx, setMobileHoveredIdx] = useState<number | null>(null);
  const lastDesktopStepTimeRef = useRef<number>(0);

  const { scrollYProgress } = useScroll({
    target: desktopScrollRef,
    offset: ['start start', 'end end'],
  });

  const { scrollYProgress: mobileScrollProgress } = useScroll({
    target: mobileScrollRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      if (latest <= 0.02) {
        setScrollActiveIdx(-1);
        return;
      }
      const normalized = (latest - 0.02) / 0.98;
      const targetIdx = Math.min(
        milestones.length - 1,
        Math.max(0, Math.floor(normalized * milestones.length))
      );
      setScrollActiveIdx((prev) => {
        if (prev === targetIdx) return prev;
        const now = Date.now();
        if (now - lastDesktopStepTimeRef.current < 320) {
          return prev;
        }
        lastDesktopStepTimeRef.current = now;
        if (prev === -1) return 0;
        return targetIdx > prev ? prev + 1 : prev - 1;
      });
    });
  }, [scrollYProgress, milestones.length]);

  useEffect(() => {
    return mobileScrollProgress.on('change', (latest) => {
      if (latest <= 0.03) {
        setMobileScrollActiveIdx(-1);
        return;
      }
      const normalized = (latest - 0.03) / 0.97;
      const targetIdx = Math.min(
        milestones.length - 1,
        Math.max(0, Math.floor(normalized * milestones.length))
      );
      setMobileScrollActiveIdx((prev) => {
        if (prev === targetIdx) return prev;
        if (prev === -1) return 0;
        return targetIdx > prev ? prev + 1 : prev - 1;
      });
    });
  }, [mobileScrollProgress, milestones.length]);

  const activeMilestoneIdx = hoveredIdx !== null ? hoveredIdx : scrollActiveIdx;
  const activeMobileMilestoneIdx =
    mobileHoveredIdx !== null ? mobileHoveredIdx : mobileScrollActiveIdx;

  return (
    <section
      id="our-story"
      className="relative w-full bg-gradient-to-b from-[#FAF6F4] via-[#FCF7F6] to-[#F9ECEF] select-none"
      aria-label="TeesZone Our Story - From a Small Beginning to a Growing Apparel Brand"
    >
      {/* =========================================================================
          1. DESKTOP VIEW (lg+): SCROLL-PINNED 100svh VIEWPORT
          - Preserves full horizontal rising progression & TeesZone watermark
          ========================================================================= */}
      <div
        ref={desktopScrollRef}
        className="hidden lg:block relative w-full h-[420vh]"
      >
        <div className="sticky top-0 h-[100svh] min-h-[680px] max-h-[1080px] w-full overflow-hidden flex flex-col justify-between">
          {/* Enlarged TeesZone Emblem Watermark Aligned Behind "The Journey Continues..." */}
          <div
            className="pointer-events-none absolute top-[18%] xl:top-[16%] right-2 xl:right-6 w-[260px] xl:w-[340px] 2xl:w-[390px] opacity-[0.075] z-0"
            aria-hidden="true"
          >
            <img
              src="/assets/logo/teeszone-emblem.webp"
              alt=""
              className="w-full h-auto object-contain"
              loading="lazy"
            />
          </div>

          <div className="flex flex-col flex-1 min-h-0 relative z-10 w-full max-w-[1640px] mx-auto px-6 xl:px-10 pt-[84px] xl:pt-[92px] pb-6 xl:pb-8">
            {/* A. UPPER-LEFT HEADING SECTION */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:absolute lg:top-[84px] xl:top-[92px] lg:left-6 xl:left-10 z-20 max-w-[600px] xl:max-w-[680px] space-y-1.5 pointer-events-none"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-[1.5px] bg-[#80011F] rounded-full inline-block" />
                <span className="text-xs sm:text-sm uppercase font-heading font-bold tracking-[0.22em] text-[#80011F]">
                  {storyEyebrow}
                </span>
              </div>

              <h2 className="text-[34px] xl:text-[44px] 2xl:text-[48px] font-heading font-bold text-[#1A1D20] leading-[1.14] tracking-tight">
                {storyHeading}
              </h2>

              <p className="text-base xl:text-[18px] 2xl:text-lg text-charcoal-700 font-normal leading-snug">
                {storySubtitle}
              </p>
            </motion.div>

            {/* B. FULL-VIEWPORT RISING DIAGONAL TIMELINE STAGE */}
            <div className="relative flex-1 min-h-0 w-full">
              {/* Continuous Rising Tapered Burgundy Curve + Impactful Arrowhead */}
              <svg
                viewBox="0 0 1400 600"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="timelineRibbonGrad" x1="0%" y1="90%" x2="100%" y2="30%">
                    <stop offset="0%" stopColor="#DF7C90" stopOpacity="0.65" />
                    <stop offset="22%" stopColor="#B82B4B" stopOpacity="0.93" />
                    <stop offset="60%" stopColor="#930A2B" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#660017" stopOpacity="1" />
                  </linearGradient>
                  <filter id="timelineShadow" x="-5%" y="-10%" width="110%" height="130%">
                    <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#5A0016" floodOpacity="0.22" />
                  </filter>
                  <clipPath id="timelineRevealClip">
                    <motion.rect
                      x="0"
                      y="0"
                      height="600"
                      initial={{ width: shouldReduceMotion ? 1400 : 0 }}
                      whileInView={{ width: 1400 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </clipPath>
                </defs>

                <g clipPath="url(#timelineRevealClip)" filter="url(#timelineShadow)">
                  {/* Thicker, longer tapered rising curve passing through all 7 year markers + larger arrowhead */}
                  <path
                    d="
                      M 0 483
                      C 240 460, 420 420, 589 375
                      C 790 322, 990 268, 1170 223
                      L 1156 198
                      L 1238 218
                      L 1184 277
                      L 1174 253
                      C 995 298, 795 354, 589 393
                      C 420 434, 240 468, 0 489
                      Z
                    "
                    fill="url(#timelineRibbonGrad)"
                  />
                </g>
              </svg>

              {/* 7 ALIGNED MILESTONES ALONG THE RISING CURVE */}
              {milestones.map((m, idx) => {
                const isLast = idx === milestones.length - 1;
                const isActive = idx === activeMilestoneIdx;

                return (
                  <div
                    key={m.id}
                    style={{
                      left: `${m.leftPct}%`,
                      top: `${m.curveYPct}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-[z-index] ${
                      isActive ? 'z-30' : 'z-20'
                    }`}
                  >
                    {/* Image Card Centered Directly Above Its Year Marker */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 flex flex-col items-center w-[138px] xl:w-[156px] 2xl:w-[174px] text-center">
                      {/* 3D Sculpted Image Card (Photo at rest, title swipes up on scroll/hover) */}
                      <MilestoneCard3D
                        milestone={m}
                        isActive={isActive}
                        isLast={isLast}
                        onHoverStart={() => setHoveredIdx(idx)}
                        onHoverEnd={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                        shouldReduceMotion={shouldReduceMotion}
                      />

                      {/* Vertical Dotted Burgundy Connector */}
                      <div
                        className="w-[1.5px] h-2.5 xl:h-3.5 2xl:h-4 border-l-2 border-dotted border-[#80011F]/70 my-1"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Circular Burgundy Year Marker on the Timeline Ribbon */}
                    <motion.div
                      animate={{
                        scale: shouldReduceMotion ? 1 : isActive ? 1.12 : 1,
                      }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={`${m.dateSizeClass} rounded-full bg-gradient-to-br from-[#9C1436] to-[#6E001A] text-white flex items-center justify-center text-center px-1 shadow-[0_6px_16px_rgba(128,1,31,0.3)] ring-[2.5px] ring-[#FAF6F4]`}
                    >
                      <span className="font-heading font-bold uppercase leading-tight tracking-wide">
                        {m.yearOrDate}
                      </span>
                    </motion.div>

                    {/* Description Aligned Below the Arrow Line & Every Year Round Frame */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[156px] xl:w-[174px] 2xl:w-[192px] text-center pointer-events-none">
                      <p className="text-[14px] xl:text-[15.5px] 2xl:text-[16.5px] text-[#3A3D42] font-normal leading-snug">
                        {m.description}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* D. ENHANCED FINAL ELEMENT: "THE JOURNEY CONTINUES..." AT END OF PROGRESSION */}
              <motion.div
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.45 }}
                className="absolute left-[88.8%] right-0 top-[30%] xl:top-[29%] z-30 text-left pr-2"
              >
                <div className="flex items-center gap-2.5 xl:gap-3">
                  <JourneyContinuesMotif className="w-9 h-9 xl:w-11 xl:h-11 2xl:w-12 2xl:h-12 shrink-0 drop-shadow-[0_4px_10px_rgba(128,1,31,0.18)]" />
                  <div>
                    <p className="text-[19px] xl:text-[22px] 2xl:text-[24px] font-roboto font-semibold text-[#80011F] leading-[1.15] tracking-tight">
                      The Journey
                      <span className="block">Continues...</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. MOBILE & TABLET VIEW (< lg): WAVY SNAKE PATH (BOTTOM-LEFT TO TOP-RIGHT)
          - Larger colloidal water-liquid images spaced cleanly on left & right of path
          - Headings shown alongside every image; years hidden at rest & swipe up on flag line on hover/scroll/tap
          - 3D TeesZone emblem travels along the path to each active milestone
          ========================================================================= */}
      <div
        ref={mobileScrollRef}
        className="block lg:hidden relative w-full h-[340vh]"
      >
        <style>{`
          @keyframes colloidLiquidMorph {
            0%, 100% {
              border-radius: 58% 42% 60% 40% / 44% 56% 42% 58%;
            }
            33% {
              border-radius: 44% 56% 46% 54% / 58% 40% 60% 42%;
            }
            66% {
              border-radius: 62% 38% 48% 52% / 40% 58% 46% 54%;
            }
          }
          .animate-colloid-liquid {
            animation: colloidLiquidMorph 6.5s ease-in-out infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .animate-colloid-liquid {
              animation: none;
              border-radius: 54% 46% 56% 44% / 46% 54% 46% 54%;
            }
          }
        `}</style>

        <div className="sticky top-0 h-[100svh] min-h-[640px] max-h-[960px] w-full max-w-lg mx-auto flex flex-col justify-between px-2.5 min-[375px]:px-3 sm:px-6 pt-16 sm:pt-20 pb-2.5 sm:pb-4 overflow-hidden">
          {/* Enlarged TeesZone Emblem Watermark Behind Top-Right "The Journey Continues..." */}
          <div
            className="pointer-events-none absolute top-[11%] right-1 sm:right-3 w-36 sm:w-44 opacity-[0.075] z-0"
            aria-hidden="true"
          >
            <img
              src="/assets/logo/teeszone-emblem.webp"
              alt=""
              className="w-full h-auto object-contain"
              loading="lazy"
            />
          </div>

          {/* Compact Mobile Heading */}
          <div className="relative z-20 text-center space-y-0.5 shrink-0">
            <div className="flex items-center justify-center gap-2">
              <span className="w-5 h-[1.5px] bg-[#80011F] rounded-full inline-block" />
              <span className="text-[11px] min-[375px]:text-xs uppercase font-heading font-bold tracking-[0.2em] text-[#80011F]">
                {storyEyebrow}
              </span>
              <span className="w-5 h-[1.5px] bg-[#80011F] rounded-full inline-block" />
            </div>

            <h2 className="text-[20px] min-[375px]:text-[22px] sm:text-2xl font-heading font-bold text-[#1A1D20] leading-[1.14] tracking-tight">
              {storyHeading}
            </h2>

            <p className="text-xs min-[375px]:text-[13px] sm:text-sm text-charcoal-700 font-normal leading-snug">
              {storySubtitle}
            </p>
          </div>

          {/* Wavy Snake Path Stage (Bottom-Left to Top-Right) */}
          <div className="relative flex-1 min-h-0 w-full mt-1">
            {/* Tapered Wavy Journey Path (Narrow at Start -> Wide at Finish) + Unified Arrowhead */}
            <svg
              viewBox="0 0 360 560"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute inset-0 w-full h-full z-10"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="mobilePathGrad" x1="15%" y1="95%" x2="74%" y2="6%">
                  <stop offset="0%" stopColor="#D69AA6" />
                  <stop offset="40%" stopColor="#B86B7D" />
                  <stop offset="75%" stopColor="#9C3F56" />
                  <stop offset="100%" stopColor="#80223A" />
                </linearGradient>
              </defs>

              {/* Single unified tapered ribbon + arrowhead (zero join seam) */}
              <path
                d="
                  M 50 510
                  C 96 504, 134 494, 144 487
                  C 162 470, 190 444, 180 424
                  C 168 400, 140 384, 150 362
                  C 162 340, 200 318, 192 295
                  C 180 270, 144 252, 155 228
                  C 166 206, 204 188, 196 166
                  C 186 144, 174 130, 185 108
                  C 196 88, 210 74, 222 52
                  L 210 40
                  L 264 30
                  L 254 84
                  L 242 72
                  C 228 92, 216 106, 210 120
                  C 200 144, 224 162, 222 172
                  C 224 196, 190 214, 177 234
                  C 166 256, 204 276, 212 300
                  C 220 322, 180 344, 167 367
                  C 155 386, 184 404, 195 429
                  C 205 449, 174 476, 154 497
                  C 140 509, 100 515, 54 518
                  Q 46 514, 50 510
                  Z
                "
                fill="url(#mobilePathGrad)"
                fillOpacity="0.48"
              />

              {/* Subtle inner road centerline */}
              <path
                d="
                  M 52 514
                  C 98 507, 137 498, 149 492
                  C 168 473, 196 446, 187 426
                  C 174 402, 147 385, 158 364
                  C 171 342, 210 319, 202 297
                  C 190 272, 155 253, 166 230
                  C 178 208, 216 189, 209 168
                  C 198 144, 184 130, 197 114
                  C 208 94, 220 78, 236 58
                "
                stroke="#FAF6F4"
                strokeOpacity="0.65"
                strokeWidth="1.6"
                strokeDasharray="6 7"
                strokeLinecap="round"
              />
            </svg>

            {/* 7 Milestones: Borderless Colloidal Images + Initial Flags on Path Whose Lamp Length Grows on Scroll/Hover */}
            {(() => {
              const mobileNodes = [
                { pathX: 41, pathY: 88, imgX: 18, imgY: 85, side: 'left' as const },   // Image 1 aligned at path start
                { pathX: 52, pathY: 76, imgX: 81, imgY: 76, side: 'right' as const },
                { pathX: 44, pathY: 65, imgX: 19, imgY: 63, side: 'left' as const },
                { pathX: 56, pathY: 53, imgX: 81, imgY: 53, side: 'right' as const },
                { pathX: 46, pathY: 41, imgX: 19, imgY: 40, side: 'left' as const },
                { pathX: 58, pathY: 30, imgX: 81, imgY: 30, side: 'right' as const },
                { pathX: 55, pathY: 20.5, imgX: 24, imgY: 16, side: 'left' as const }, // Ilaiyaraaja near wave
              ];

              const isJourneyProminent = activeMobileMilestoneIdx === MILESTONES.length - 1;

              return (
                <>
                  {milestones.map((m, idx) => {
                    const isActive = idx === activeMobileMilestoneIdx;
                    const node = mobileNodes[idx];
                    const isLeft = node.side === 'left';

                    return (
                      <React.Fragment key={m.id}>
                        {/* Spaced Larger Borderless Colloidal Image Frame + Larger Unbolded Heading */}
                        <div
                          style={{ left: `${node.imgX}%`, top: `${node.imgY}%` }}
                          onMouseEnter={() => setMobileHoveredIdx(idx)}
                          onMouseLeave={() =>
                            setMobileHoveredIdx((prev) => (prev === idx ? null : prev))
                          }
                          onClick={() =>
                            setMobileHoveredIdx((prev) => (prev === idx ? null : idx))
                          }
                          className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer transition-[z-index] ${
                            isActive ? 'z-30' : 'z-20'
                          }`}
                        >
                          {/* Colloidal Water-Liquid Image Frame (No Colored Border) */}
                          <motion.div
                            initial={false}
                            animate={{
                              scale: isActive ? 1.09 : 1,
                              y: shouldReduceMotion ? 0 : isActive ? -3 : 0,
                            }}
                            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                            className="animate-colloid-liquid overflow-hidden bg-[#F3E6E3] w-[96px] h-[68px] min-[375px]:w-[108px] min-[375px]:h-[76px] sm:w-[130px] sm:h-[90px]"
                          >
                            <img
                              src={m.image}
                              alt={`${m.yearOrDate} - ${m.title}`}
                              className={`w-full h-full object-cover object-center transition-transform duration-500 ${
                                isActive ? 'scale-[1.08]' : ''
                              }`}
                              loading="eager"
                            />
                          </motion.div>

                          {/* Milestone Heading Aligned Outside Directly Below Image (Clear of Year Flag) */}
                          <h3 className="mt-3.5 w-[124px] min-[375px]:w-[138px] sm:w-[164px] text-center font-roboto font-medium text-[#80011F] text-xs min-[375px]:text-[13px] sm:text-sm leading-[1.18]">
                            {m.title}
                          </h3>
                        </div>

                        {/* Path-Anchored Year Lamp Flag (Always Visible on Path, Lamp Length Grows on Scroll/Hover, Never Hidden Behind Images) */}
                        <div
                          style={{ left: `${node.pathX}%`, top: `${node.pathY}%` }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none ${
                            isActive ? 'z-50' : 'z-40'
                          }`}
                        >
                          <div className="relative flex flex-col items-center justify-end -mt-4">
                            {/* Growing Lamp Pole Line Seated Directly on the Path */}
                            <motion.div
                              initial={false}
                              animate={{
                                height: isActive ? 34 : 16,
                              }}
                              transition={{
                                duration: shouldReduceMotion ? 0.15 : 0.36,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              style={{ transformOrigin: 'bottom center' }}
                              className="relative w-[2.5px] bg-[#80011F] rounded-full"
                            >
                              {/* Enlarged Year Flag Banner Extending Toward Image Side */}
                              <motion.div
                                initial={false}
                                animate={{
                                  scale: isActive ? 1.1 : 1,
                                }}
                                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                                style={{
                                  transformOrigin: isLeft ? 'right top' : 'left top',
                                }}
                                className={`absolute top-0 px-3 py-1 bg-gradient-to-r from-[#80011F] to-[#A41535] text-white shadow-[0_3px_10px_rgba(128,1,31,0.28)] whitespace-nowrap ${
                                  isLeft
                                    ? 'right-full rounded-l-full rounded-tr-sm'
                                    : 'left-full rounded-r-full rounded-tl-sm'
                                }`}
                              >
                                <span className="font-heading font-bold uppercase text-[11px] min-[375px]:text-xs sm:text-sm tracking-wider leading-none block">
                                  {m.yearOrDate}
                                </span>
                              </motion.div>
                            </motion.div>
                          </div>
                        </div>
                      </React.Fragment>
                    );
                  })}

                  {/* Top-Right Final Element: "The Journey Continues..." */}
                  <motion.div
                    initial={false}
                    animate={{
                      scale: isJourneyProminent ? 1.08 : 1,
                      y: shouldReduceMotion ? 0 : isJourneyProminent ? 4 : 0,
                    }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: 'top right' }}
                    className="absolute right-1 top-[2.5%] z-40 text-left"
                  >
                    <div className="flex items-center gap-1.5">
                      <JourneyContinuesMotif className="w-6 h-6 min-[375px]:w-7 min-[375px]:h-7 sm:w-8 sm:h-8 shrink-0 drop-shadow-[0_3px_8px_rgba(128,1,31,0.18)]" />
                      <div>
                        <p className="text-xs min-[375px]:text-sm sm:text-base font-roboto font-semibold text-[#80011F] leading-[1.15]">
                          The Journey
                          <span className="block">Continues...</span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
