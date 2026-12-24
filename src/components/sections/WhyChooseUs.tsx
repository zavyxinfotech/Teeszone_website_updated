import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import {
  Headset,
  Target,
  Users,
  TrendingUp,
  Globe,
  Lightbulb,
} from 'lucide-react';
import { useCmsContent } from '@/hooks/useCmsContent';

interface WhyChooseUsProps {
  theme?: 'light' | 'dark';
  className?: string;
  onOpenQuote?: () => void;
  variant?: 'home' | 'default';
}

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  position: 'left' | 'right';
}

const leftFeatures: FeatureItem[] = [
  {
    id: 'customisation-focus',
    title: 'Customisation Focus',
    description: 'Apparel solutions developed around your brand identity and requirements.',
    icon: Lightbulb,
    position: 'left',
  },
  {
    id: 'multiple-categories',
    title: 'Multiple Product Categories',
    description: 'From corporate uniforms and school apparel to blank garments and sportswear.',
    icon: Target,
    position: 'left',
  },
  {
    id: 'bulk-solutions',
    title: 'Bulk Apparel Solutions',
    description: 'Support for institutional, corporate and wholesale garment requirements.',
    icon: TrendingUp,
    position: 'left',
  },
];

const rightFeatures: FeatureItem[] = [
  {
    id: 'product-guidance',
    title: 'Product-Focused Guidance',
    description: 'Assistance in selecting suitable fabric, GSM, colours and customisation options.',
    icon: Users,
    position: 'right',
  },
  {
    id: 'customer-approach',
    title: 'Customer-Oriented Approach',
    description: 'A structured approach from initial enquiry to order fulfilment.',
    icon: Headset,
    position: 'right',
  },
];

const allFeatures: FeatureItem[] = [
  leftFeatures[0],
  leftFeatures[1],
  leftFeatures[2],
  rightFeatures[0],
  rightFeatures[1],
];

/**
 * Mobile 3D Layered Reel Card:
 * - Color theme matching the 3D question mark model's vibrant crimson-ruby color (#A60E30 -> #850422 -> #540214)
 * - Increased font size without boldness (font-normal / font-medium)
 * - Removed card border, removed icon border, removed icon background
 * - Removed numbers (01, 02, etc.)
 * - Center card in larger size; adjacent cards smaller and shaded behind
 */
const MobileStackedReelCard: React.FC<{
  feature: FeatureItem;
  index: number;
  total: number;
  scrollProgress: MotionValue<number>;
}> = ({ feature, index, total, scrollProgress }) => {
  // Cards timeline occupies scroll progress 0.22 to 0.98
  const startOffset = 0.22;
  const endOffset = 0.98;
  const step = (endOffset - startOffset) / (total - 1);
  const centerPos = startOffset + index * step;

  const pFarPrev = Math.max(startOffset, centerPos - step * 1.5);
  const pPrev = Math.max(startOffset, centerPos - step);
  const pCenter = centerPos;
  const pNext = Math.min(1.0, centerPos + step);
  const pFarNext = Math.min(1.0, centerPos + step * 1.5);

  const isFirst = index === 0;
  const isLast = index === total - 1;

  let inputPoints: number[];
  let yPoints: number[];
  let scalePoints: number[];
  let opacityPoints: number[];
  let zIndexPoints: number[];

  if (isFirst) {
    inputPoints = [0, startOffset, pCenter, pCenter + step * 0.5, pNext, pFarNext];
    yPoints = [0, 0, 0, -10, -20, -34];
    scalePoints = [1.0, 1.0, 1.0, 0.97, 0.94, 0.88];
    opacityPoints = [1.0, 1.0, 1.0, 1.0, 0.92, 0];
    zIndexPoints = [30, 30, 30, 15, 10, 0];
  } else if (isLast) {
    inputPoints = [pFarPrev, pPrev, pCenter - step * 0.5, pCenter, 1.0];
    yPoints = [34, 20, 10, 0, 0];
    scalePoints = [0.88, 0.94, 0.97, 1.0, 1.0];
    opacityPoints = [0, 0.92, 1.0, 1.0, 1.0];
    zIndexPoints = [0, 10, 15, 30, 30];
  } else {
    inputPoints = [pFarPrev, pPrev, pCenter - step * 0.5, pCenter, pCenter + step * 0.5, pNext, pFarNext];
    yPoints = [34, 20, 10, 0, -10, -20, -34];
    scalePoints = [0.88, 0.94, 0.97, 1.0, 0.97, 0.94, 0.88];
    opacityPoints = [0, 0.92, 1.0, 1.0, 1.0, 0.92, 0];
    zIndexPoints = [0, 10, 15, 30, 15, 10, 0];
  }

  const y = useTransform(scrollProgress, inputPoints, yPoints);
  const scale = useTransform(scrollProgress, inputPoints, scalePoints);
  const opacity = useTransform(scrollProgress, inputPoints, opacityPoints);
  const zIndex = useTransform(scrollProgress, inputPoints, zIndexPoints);

  const IconComp = feature.icon;

  return (
    <motion.div
      style={{
        y,
        scale,
        opacity,
        zIndex,
      }}
      className="absolute inset-x-0 mx-auto w-[92%] sm:w-[90%] max-w-[400px] min-h-[192px] sm:min-h-[212px] p-6 sm:p-7 rounded-2xl bg-[#5A0416] sm:bg-gradient-to-br sm:from-[#660519] sm:via-[#4D0212] sm:to-[#33000A] text-white border border-[#80011F]/30 shadow-xl shadow-black/25 flex flex-col justify-center select-none origin-center"
    >
      <div className="flex flex-col">
        {/* Top row: Pure icon without border and without background */}
        <div className="flex items-center justify-start mb-3.5 sm:mb-4">
          <div className="text-white flex items-center justify-center">
            <IconComp className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2] text-white" />
          </div>
        </div>

        {/* Title: Readable, prominent font size */}
        <h3 className="font-heading font-bold text-[18px] min-[375px]:text-[19px] sm:text-xl text-white tracking-wide mb-2 sm:mb-2.5 leading-snug">
          {feature.title}
        </h3>

        {/* Description: High contrast readable white text with comfortable line spacing */}
        <p className="text-sm min-[375px]:text-[15px] sm:text-base text-white/95 font-normal leading-relaxed">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
};

const homeFeatureTitleOverrides: Record<string, string> = {
  'dedicated-support': 'Dedicated B2B Assistance',
  'business-growth': 'Apparel for Brand Growth',
  'strategic-solutions': 'Tailored Apparel Solutions',
  'wider-reach': 'Pan India Supply Network',
  'expert-team': 'Experienced Apparel Team',
  'creative-ideas': 'Custom Design & Branding',
};

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({
  className = '',
  variant = 'default',
}) => {
  const isHome = variant === 'home';
  const { getSectionText, getSectionList } = useCmsContent();
  const cmsEyebrow = getSectionText('home', 'why_choose', 'eyebrow', 'THE TEESZONE ADVANTAGE');
  const cmsHeading = getSectionText('home', 'why_choose', 'heading', 'Why Businesses Choose TeesZone');
  const cmsDescription = getSectionText(
    'home',
    'why_choose',
    'description',
    "Our focus is to understand every customer's unique apparel requirements and deliver customised garment solutions that reflect their identity, purpose and brand."
  );
  const cmsCenterImage = getSectionText(
    'home',
    'why_choose',
    'centerImage',
    '/assets/images/why-choose/question-man-center.webp'
  );
  const cmsFeatures = getSectionList<{ title: string; description: string }>(
    'home',
    'why_choose',
    'features',
    []
  );
  const getFeatureTitle = (item: FeatureItem) => {
    const idx = allFeatures.findIndex((f) => f.id === item.id);
    if (idx >= 0 && cmsFeatures[idx]?.title) return cmsFeatures[idx].title;
    return isHome ? (homeFeatureTitleOverrides[item.id] ?? item.title) : item.title;
  };
  // Mobile pinned scroll container
  const mobileContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: mobileScrollProgress } = useScroll({
    target: mobileContainerRef,
    offset: ['start start', 'end end'],
  });

  // Model image zoom-in -> decrease size -> settle animation
  // Noticeably enlarged settled size (scale 1.02 instead of 0.82)
  const mobileModelScale = useTransform(mobileScrollProgress, [0, 0.08, 0.20, 0.98], [1.32, 1.32, 1.02, 1.02]);
  const mobileModelY = useTransform(mobileScrollProgress, [0, 0.08, 0.20, 0.98], [20, 20, -4, -4]);
  const mobileModelOpacity = useTransform(mobileScrollProgress, [0, 0.04, 0.98], [1.0, 1.0, 1.0]);

  // Cards deck emerges once model image settles into position
  const mobileCardsContainerOpacity = useTransform(mobileScrollProgress, [0, 0.16, 0.22], [0, 0.2, 1.0]);

  // Touch swipe handling for mobile cards deck
  const touchStartX = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !mobileContainerRef.current) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diffX) > 40) {
      const scrollableDist = mobileContainerRef.current.offsetHeight - window.innerHeight;
      const stepDist = scrollableDist / (allFeatures.length - 1);
      if (diffX > 0) {
        window.scrollBy({ top: stepDist, behavior: 'smooth' });
      } else {
        window.scrollBy({ top: -stepDist, behavior: 'smooth' });
      }
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="why-choose-us"
      className={`relative w-full bg-[#FAF6F4] pt-4 sm:pt-6 lg:pt-24 pb-4 sm:pb-6 lg:pb-14 ${className}`}
    >
      {/* =========================================================================
          DESKTOP CONTAINER: Expanded View (Spacious, No Crowding, No Descriptions)
          ========================================================================= */}
      <div className="hidden lg:block relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 overflow-hidden pt-2 pb-6">
        
        {/* Top Header */}
        <div className="text-center mb-6 sm:mb-8">
          {/* Standardized Eyebrow: — THE TEESZONE ADVANTAGE — */}
          <div className="inline-flex items-center justify-center gap-2 sm:gap-2.5 mb-2 mx-auto">
            <span className="w-5 sm:w-6 h-[1.5px] bg-[#80011F] rounded-full inline-block" />
            <span className="text-xs sm:text-sm font-heading font-extrabold uppercase tracking-widest text-[#80011F]">
              {isHome ? cmsEyebrow : 'WHY CHOOSE'}
            </span>
            <span className="w-5 sm:w-6 h-[1.5px] bg-[#80011F] rounded-full inline-block" />
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-black tracking-tight text-[#80011F] leading-tight my-2 select-none">
            {isHome ? cmsHeading : 'TEESZONE?'}
          </h2>

          {isHome ? (
            <p className="text-sm sm:text-base font-heading font-normal text-charcoal-600 mt-2 max-w-2xl mx-auto leading-relaxed">
              {cmsDescription}
            </p>
          ) : (
            <p className="text-xs sm:text-sm font-heading font-extrabold tracking-wider text-[#1B2A4A] mt-1">
              BEYOND CUSTOM T-SHIRTS.{' '}
              <span className="text-[#80011F]">YOUR APPAREL PARTNER.</span>
            </p>
          )}
        </div>

        {/* 6-Point Infographic */}
        <div className="relative max-w-6xl mx-auto h-[480px]">
          
          {/* Animated SVG Dotted Arrows */}
          <svg
            viewBox="0 0 1150 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full pointer-events-none select-none z-10"
          >
            <defs>
              <marker
                id="arrowMarkerLarge"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="8"
                markerHeight="8"
                orient="auto"
              >
                <path d="M 1 2 L 8 5 L 1 8 z" fill="#80011F" />
              </marker>
            </defs>

            {/* Line 1: Straight towards DEDICATED SUPPORT (Top-Left) */}
            <motion.path
              d="M 440,150 C 370,140 310,95 240,75"
              stroke="#80011F"
              strokeWidth="2.8"
              strokeDasharray="7 7"
              animate={{ strokeDashoffset: [0, -28] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              markerEnd="url(#arrowMarkerLarge)"
            />

            {/* Line 2: Straight Horizontal towards STRATEGIC SOLUTIONS (Mid-Left) */}
            <motion.path
              d="M 420,240 L 230,240"
              stroke="#80011F"
              strokeWidth="2.8"
              strokeDasharray="7 7"
              animate={{ strokeDashoffset: [0, -28] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              markerEnd="url(#arrowMarkerLarge)"
            />

            {/* Line 3: Straight towards EXPERT TEAM (Bottom-Left) */}
            <motion.path
              d="M 440,330 C 370,340 310,385 240,405"
              stroke="#80011F"
              strokeWidth="2.8"
              strokeDasharray="7 7"
              animate={{ strokeDashoffset: [0, -28] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              markerEnd="url(#arrowMarkerLarge)"
            />

            {/* Line 4: Top-Right */}
            <motion.path
              d="M 710,185 C 780,175 840,145 910,125"
              stroke="#80011F"
              strokeWidth="2.8"
              strokeDasharray="7 7"
              animate={{ strokeDashoffset: [0, -28] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              markerEnd="url(#arrowMarkerLarge)"
            />

            {/* Line 5: Bottom-Right */}
            <motion.path
              d="M 710,295 C 780,305 840,335 910,355"
              stroke="#80011F"
              strokeWidth="2.8"
              strokeDasharray="7 7"
              animate={{ strokeDashoffset: [0, -28] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              markerEnd="url(#arrowMarkerLarge)"
            />
          </svg>

          {/* LEFT 3 FEATURE POINTS */}
          <div className="absolute left-0 top-0 bottom-0 w-[240px] flex flex-col justify-between py-2 z-20">
            {leftFeatures.map((item, index) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.id}
                  animate={{ y: [0, index % 2 === 0 ? -3 : 3, 0] }}
                  transition={{ duration: 3.2 + index * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex flex-col items-center justify-center text-center group cursor-default"
                >
                  <div className="w-12 h-12 rounded-full bg-white border border-[#80011F]/25 flex items-center justify-center text-[#80011F] group-hover:scale-110 group-hover:border-[#80011F] transition-all duration-300">
                    <IconComp className="w-6 h-6 stroke-[2.2]" />
                  </div>

                  <h3 className="font-heading font-black text-sm md:text-base text-[#80011F] tracking-wide mt-2">
                    {getFeatureTitle(item)}
                  </h3>
                  <p className="text-[11px] text-charcoal-600 leading-snug mt-1 max-w-[220px]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* CENTER 3D QUESTION MARK WITH LEANING MAN */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[340px] flex items-center justify-center z-15 pointer-events-none select-none">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full h-full flex items-center justify-center"
            >
              <img loading="lazy" decoding="async" src={cmsCenterImage}
                alt="Why Choose TeesZone"
                className="w-full h-full object-contain filter drop-shadow-[0_14px_28px_rgba(20,0,5,0.18)]"
              />
            </motion.div>
          </div>

          {/* RIGHT 2 FEATURE POINTS */}
          <div className="absolute right-0 top-0 bottom-0 w-[240px] flex flex-col justify-around py-10 z-20">
            {rightFeatures.map((item, index) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.id}
                  animate={{ y: [0, index % 2 === 0 ? 3 : -3, 0] }}
                  transition={{ duration: 3.4 + index * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex flex-col items-center justify-center text-center group cursor-default"
                >
                  <div className="w-12 h-12 rounded-full bg-white border border-[#80011F]/25 flex items-center justify-center text-[#80011F] group-hover:scale-110 group-hover:border-[#80011F] transition-all duration-300">
                    <IconComp className="w-6 h-6 stroke-[2.2]" />
                  </div>

                  <h3 className="font-heading font-black text-sm md:text-base text-[#80011F] tracking-wide mt-2">
                    {getFeatureTitle(item)}
                  </h3>
                  <p className="text-[11px] text-charcoal-600 leading-snug mt-1 max-w-[220px]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>

      {/* =========================================================================
          MOBILE VIEW: Perfectly Fitted within Mobile Screen Height (100dvh)
          - Section Header at top
          - Model Image zoom-in animation -> scales down and aligns above cards
          - Cards animation starts once model settles
          - Card style matches 3D question mark crimson color theme
          - Larger text without boldness, no card border, no icon border/bg, no numbers
          - Enlarged bottom social icons
          ========================================================================= */}
      <div ref={mobileContainerRef} className="lg:hidden relative h-[450vh] w-full">
        <div className="sticky top-0 h-[100dvh] w-full flex flex-col justify-between items-center overflow-hidden px-4 pt-14 pb-3 bg-[#FAF6F4]">
          
          {/* Top Section Header */}
          <div className="text-center max-w-sm mx-auto z-30 shrink-0">
            {/* Standardized Eyebrow: — THE TEESZONE ADVANTAGE — */}
            <div className="inline-flex items-center justify-center gap-2 mb-1.5 mx-auto">
              <span className="w-4 sm:w-5 h-[1.5px] bg-[#80011F] rounded-full inline-block" />
              <span className="text-xs sm:text-sm font-heading font-extrabold uppercase tracking-widest text-[#80011F]">
                {isHome ? 'THE TEESZONE ADVANTAGE' : 'WHY CHOOSE'}
              </span>
              <span className="w-4 sm:w-5 h-[1.5px] bg-[#80011F] rounded-full inline-block" />
            </div>

            <h2 className="text-[30px] min-[375px]:text-[34px] sm:text-4xl font-heading font-black tracking-tight text-[#80011F] leading-tight my-1 select-none">
              {isHome ? 'Why Businesses Choose TeesZone' : 'TEESZONE?'}
            </h2>
            {isHome ? (
              <p className="text-xs min-[375px]:text-sm font-heading font-normal text-charcoal-600 leading-snug">
                Our focus is to understand every customer&apos;s unique apparel requirements and deliver customised garment solutions that reflect their identity, purpose and brand.
              </p>
            ) : (
              <p className="text-xs min-[375px]:text-sm font-heading font-extrabold tracking-wider text-[#1B2A4A]">
                BEYOND CUSTOM T-SHIRTS.{' '}
                <span className="text-[#80011F]">YOUR APPAREL PARTNER.</span>
              </p>
            )}
          </div>

          {/* Center Stage: Vertically Balanced & Fitted within Mobile Height */}
          <div className="relative flex-1 w-full max-w-md flex flex-col items-center justify-center my-auto overflow-visible">
            
            {/* Question Mark Model Image: Noticeably enlarged, prominent, and centered */}
            <motion.div
              style={{
                scale: mobileModelScale,
                y: mobileModelY,
                opacity: mobileModelOpacity,
              }}
              className="relative w-full h-[170px] min-[375px]:h-[195px] sm:h-[235px] flex items-center justify-center pointer-events-none select-none z-10 shrink-0 origin-center"
            >
              <img loading="lazy" decoding="async" src={cmsCenterImage}
                alt="Why Choose TeesZone"
                className="h-full w-auto object-contain filter drop-shadow-[0_14px_28px_rgba(20,0,5,0.22)]"
              />
            </motion.div>

            {/* Cards Deck:
                - Positioned directly below the settled model image
                - Generous height & internal padding, solid deep burgundy background, high contrast white text
                - Smooth swipe interaction + scroll progress navigation
            */}
            <motion.div
              style={{ opacity: mobileCardsContainerOpacity }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative w-full h-[230px] min-[375px]:h-[245px] sm:h-[270px] mt-1.5 flex items-center justify-center z-20 cursor-grab active:cursor-grabbing"
            >
              {allFeatures.map((feature, idx) => (
                <MobileStackedReelCard
                  key={feature.id}
                  feature={
                    isHome
                      ? { ...feature, title: getFeatureTitle(feature) }
                      : feature
                  }
                  index={idx}
                  total={allFeatures.length}
                  scrollProgress={mobileScrollProgress}
                />
              ))}
            </motion.div>

          </div>
        </div>

      </div>

    </section>
  );
};

export default WhyChooseUs;
