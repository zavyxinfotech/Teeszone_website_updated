import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ShieldCheck, Droplets, Feather, Sun } from 'lucide-react';
import { AEROSOFT_FEATURES, AeroSoftFeature } from '@/data/aerosoftPolo';

const FEATURE_ICONS = {
  shield: ShieldCheck,
  droplets: Droplets,
  feather: Feather,
  sun: Sun,
} as const;

const FeatureIconMedallion: React.FC<{ iconKey: AeroSoftFeature['icon'] }> = ({ iconKey }) => {
  const Icon = FEATURE_ICONS[iconKey];
  return (
    <div
      className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full shrink-0 flex items-center justify-center bg-gradient-to-br from-[#FFF9FA] via-[#FCECEF] to-[#F7D7DF] border border-white/90 shadow-[0_8px_20px_rgba(128,1,31,0.14),inset_0_1px_2px_rgba(255,255,255,0.9)]"
      aria-hidden="true"
    >
      <Icon className="w-5 h-5 sm:w-5.5 sm:h-5.5 lg:w-6 lg:h-6 text-[#80011F] stroke-[1.9]" />
    </div>
  );
};

interface FeatureBlockProps {
  feature: AeroSoftFeature;
  align?: 'left' | 'right';
  delay: number;
  isRevealed: boolean;
  shouldReduceMotion: boolean | null;
  compactMobile?: boolean;
}

const FeaturePoint: React.FC<FeatureBlockProps> = ({
  feature,
  delay,
  isRevealed,
  shouldReduceMotion,
  compactMobile = false,
}) => {
  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.65,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={
        compactMobile
          ? 'flex flex-col items-start gap-1.5 text-left'
          : 'flex items-start gap-3.5 lg:gap-4 text-left'
      }
    >
      <FeatureIconMedallion iconKey={feature.icon} />
      <div className="w-full min-w-0 space-y-0.5 sm:space-y-1">
        <h3 className="font-heading font-extrabold text-sm sm:text-lg lg:text-xl text-charcoal-900 leading-tight">
          {feature.title}
        </h3>
        <span
          className={`block font-heading font-extrabold uppercase text-[#80011F] leading-snug break-words ${
            compactMobile
              ? 'text-[10px] min-[390px]:text-[11px] sm:text-[13px] lg:text-sm tracking-normal sm:tracking-wider'
              : 'text-xs sm:text-[13px] lg:text-sm tracking-wider'
          }`}
        >
          {feature.subtitle}
        </span>
        <p
          className={`${
            compactMobile ? 'hidden sm:block ' : ''
          }text-xs min-[380px]:text-[13px] sm:text-sm lg:text-base text-charcoal-600 leading-[1.35] sm:leading-relaxed font-normal break-words`}
        >
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
};

export const AeroSoftFabricShowcase: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const inView = useInView(stageRef, { once: false, amount: 0.18 });
  const isRevealed = Boolean(shouldReduceMotion || inView);

  const germShield = AEROSOFT_FEATURES[0];
  const aeroDry = AEROSOFT_FEATURES[1];
  const ultraSoft = AEROSOFT_FEATURES[2];
  const uvProtection = AEROSOFT_FEATURES[3];

  return (
    <section
      aria-labelledby="aerosoft-features-heading"
      className="relative w-full py-8 sm:py-10 lg:py-12 lg:min-h-[680px] flex flex-col justify-center overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#FFFDF9] to-[#FAF6F4] border-y border-burgundy-100/60 select-none"
    >
      {/* Subtle Ambient Soft Pink Center Glow Behind Product */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[460px] lg:w-[560px] h-[340px] sm:h-[460px] lg:h-[560px] rounded-full bg-[radial-gradient(circle,rgba(128,1,31,0.08)_0%,rgba(248,221,227,0.22)_42%,transparent_72%)] pointer-events-none z-0"
        aria-hidden="true"
      />

      <div
        ref={stageRef}
        className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Header Matching Home Section Typography & Reference Composition */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-5 sm:mb-7 lg:mb-6"
        >
          <h2
            id="aerosoft-features-heading"
            className="text-2xl sm:text-4xl lg:text-[44px] font-heading font-black tracking-tight text-charcoal-900 leading-[1.12]"
          >
            <span className="italic text-[#80011F]">AeroSoft</span> Micro Polyester Features
          </h2>

          <p className="hidden sm:block text-xs sm:text-sm lg:text-base text-charcoal-600 mt-2 max-w-2xl mx-auto leading-relaxed">
            Brochure-specified fabric properties engineered for corporate office staff, hospitality
            crews, retail teams, and everyday branded uniform wear.
          </p>
        </motion.div>

        {/* ========================================================================
            DESKTOP RADIAL COMPOSITION (lg+): Shirt Centered, 2 Features Left, 2 Right
            ======================================================================== */}
        <div className="hidden lg:block relative w-full max-w-[1260px] mx-auto">
          {/* Desktop Curved SVG Connector Lines (Behind Shirt z-[4], Above Background) */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-[4]"
            viewBox="0 0 1200 500"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Left Top: Germ Shield -> Left chest / shoulder */}
            <motion.path
              d="M 332 108 Q 405 104 468 164"
              stroke="#80011F"
              strokeWidth="1.6"
              strokeOpacity="0.65"
              initial={shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              animate={isRevealed ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.65, delay: 0.72, ease: 'easeOut' }}
            />
            <motion.circle
              cx="332"
              cy="108"
              r="4"
              fill="#80011F"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              transition={{ delay: 0.72, duration: 0.25 }}
            />
            <motion.circle
              cx="468"
              cy="164"
              r="4"
              fill="#80011F"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              transition={{ delay: 1.25, duration: 0.25 }}
            />

            {/* Left Bottom: Aero Dry -> Mid-lower torso */}
            <motion.path
              d="M 332 308 Q 405 304 470 364"
              stroke="#80011F"
              strokeWidth="1.6"
              strokeOpacity="0.65"
              initial={shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              animate={isRevealed ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.65, delay: 0.84, ease: 'easeOut' }}
            />
            <motion.circle
              cx="332"
              cy="308"
              r="4"
              fill="#80011F"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              transition={{ delay: 0.84, duration: 0.25 }}
            />
            <motion.circle
              cx="470"
              cy="364"
              r="4"
              fill="#FFE4E8"
              stroke="#80011F"
              strokeWidth="1.4"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              transition={{ delay: 1.32, duration: 0.25 }}
            />

            {/* Right Top: Right Sleeve/Shoulder -> Ultra Soft */}
            <motion.path
              d="M 730 164 Q 792 98 864 102"
              stroke="#80011F"
              strokeWidth="1.6"
              strokeOpacity="0.65"
              initial={shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              animate={isRevealed ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.65, delay: 0.78, ease: 'easeOut' }}
            />
            <motion.circle
              cx="730"
              cy="164"
              r="4"
              fill="#80011F"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              transition={{ delay: 0.78, duration: 0.25 }}
            />
            <motion.circle
              cx="864"
              cy="102"
              r="4"
              fill="#80011F"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              transition={{ delay: 1.28, duration: 0.25 }}
            />

            {/* Right Bottom: Shirt/Fabric Zoom -> UV Protection */}
            <motion.path
              d="M 732 332 Q 820 260 868 298"
              stroke="#80011F"
              strokeWidth="1.6"
              initial={shouldReduceMotion ? { pathLength: 1, strokeOpacity: 0.65 } : { pathLength: 0, strokeOpacity: 0 }}
              animate={
                isRevealed
                  ? shouldReduceMotion
                    ? { pathLength: 1, strokeOpacity: 0.65 }
                    : { pathLength: 1, strokeOpacity: [0.5, 0.85, 0.5] }
                  : { pathLength: 0, strokeOpacity: 0 }
              }
              transition={{
                pathLength: { duration: 0.65, delay: 0.9, ease: 'easeOut' },
                strokeOpacity: { duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 1.4 },
              }}
            />
            {/* Short curved pointer from Circular Fabric Zoom onto Shirt Weave */}
            <motion.path
              d="M 656 355 Q 690 368 718 358"
              stroke="#80011F"
              strokeWidth="1.4"
              strokeOpacity="0.6"
              initial={shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              animate={isRevealed ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.5, delay: 1.0, ease: 'easeOut' }}
            />
            <motion.circle
              cx="656"
              cy="355"
              r="3.5"
              fill="#FFF4F6"
              stroke="#80011F"
              strokeWidth="1.4"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              transition={{ delay: 1.0, duration: 0.25 }}
            />
            <motion.circle
              cx="732"
              cy="332"
              r="4"
              fill="#FFF4F6"
              stroke="#80011F"
              strokeWidth="1.4"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              transition={{ delay: 0.9, duration: 0.25 }}
            />
            <motion.circle
              cx="868"
              cy="298"
              r="4"
              fill="#80011F"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              transition={{ delay: 1.38, duration: 0.25 }}
            />
          </svg>

          <div className="grid grid-cols-12 items-center min-h-[460px] xl:min-h-[500px] gap-4">
            {/* LEFT FEATURES COLUMN (Cols 1-4) */}
            <div className="col-span-4 space-y-12 pr-6 z-20 self-center -mt-12">
              <FeaturePoint
                feature={germShield}
                delay={0.22}
                isRevealed={isRevealed}
                shouldReduceMotion={shouldReduceMotion}
              />
              <FeaturePoint
                feature={aeroDry}
                delay={0.42}
                isRevealed={isRevealed}
                shouldReduceMotion={shouldReduceMotion}
              />
            </div>

            {/* CENTER 3D SHIRT + ORBIT RING + PEDESTAL + FABRIC ZOOM (Cols 5-8) */}
            <div className="col-span-4 relative flex flex-col items-center justify-end h-[460px] xl:h-[500px]">
              {/* Back-Layer Deep Burgundy-Rose Aura Sphere & Back Half of 3D Elliptical Orbit Ring */}
              <div
                className="absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 w-[310px] xl:w-[350px] h-[310px] xl:h-[350px] pointer-events-none z-[5]"
                aria-hidden="true"
              >
                {/* Dimensional Burgundy Circle Backing Matching Reference 3 */}
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#DA97A3]/85 via-[#A53B52]/90 to-[#78021E] shadow-[0_20px_50px_rgba(128,1,31,0.22)]" />

                {/* Back Half-Orbit Ring (Fixed 3D Tilt with Continuous Orbiting Highlight) */}
                <svg
                  viewBox="0 0 400 400"
                  className="absolute -inset-6 w-[calc(100%+48px)] h-[calc(100%+48px)]"
                >
                  <defs>
                    <linearGradient id="orbitBackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFE9EE" stopOpacity="0.85" />
                      <stop offset="50%" stopColor="#D67C90" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#80011F" stopOpacity="0.7" />
                    </linearGradient>
                  </defs>
                  <ellipse
                    cx="200"
                    cy="200"
                    rx="184"
                    ry="78"
                    transform="rotate(-24 200 200)"
                    fill="none"
                    stroke="url(#orbitBackGrad)"
                    strokeWidth="2.2"
                  />
                  {!shouldReduceMotion && (
                    <motion.ellipse
                      cx="200"
                      cy="200"
                      rx="184"
                      ry="78"
                      transform="rotate(-24 200 200)"
                      fill="none"
                      stroke="#FFF5F7"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeDasharray="110 790"
                      animate={{ strokeDashoffset: [0, -900] }}
                      transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
                    />
                  )}
                </svg>
              </div>

              {/* Blush Cylinder Pedestal at Base */}
              <img
                src="/assets/images/products/aerosoft-pedestal.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="relative z-[10] w-[290px] xl:w-[330px] h-auto object-contain drop-shadow-[0_14px_24px_rgba(88,8,25,0.18)] pointer-events-none -mb-2"
              />

              {/* Central Floating & Scroll-Turning 3D White AeroSoft Polo */}
              <div
                className="absolute inset-x-0 top-1 bottom-[54px] xl:bottom-[62px] flex items-center justify-center z-[16]"
                style={{ perspective: '1200px' }}
              >
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }
                      : { opacity: 0.2, scale: 0.9, rotateY: -22, rotateX: 5 }
                  }
                  animate={
                    isRevealed
                      ? { opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }
                      : { opacity: 0.2, scale: 0.9, rotateY: -22, rotateX: 5 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.95,
                    delay: shouldReduceMotion ? 0 : 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative w-[335px] xl:w-[375px]"
                >
                  <motion.div
                    animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="relative"
                  >
                    {/* Directional Ambient Backlight Sheen */}
                    <div
                      className="absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.65)_0%,transparent_65%)] blur-xl pointer-events-none"
                      aria-hidden="true"
                    />
                    {/* Crisp Original Front-Facing TeesZone AeroSoft Polo */}
                    <img
                      src="/assets/images/products/aerosoft-polo-white-3d.webp"
                      alt="TeesZone White AeroSoft 100% Micro Polyester Polo Shirt"
                      loading="lazy"
                      decoding="async"
                      className="relative w-full h-auto object-contain drop-shadow-[0_22px_34px_rgba(68,6,21,0.28)]"
                    />
                  </motion.div>
                </motion.div>
              </div>

              {/* Front-Passing Arc of Continuous Elliptical Orbit Ring (Over Lower Torso Waist) */}
              <div
                className="absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 w-[310px] xl:w-[350px] h-[310px] xl:h-[350px] pointer-events-none z-[22]"
                style={{ clipPath: 'inset(52% -15% -15% -15%)' }}
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 400 400"
                  className="w-[calc(100%+48px)] h-[calc(100%+48px)] -ml-6 -mt-6"
                >
                  <defs>
                    <linearGradient id="orbitFrontGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                      <stop offset="50%" stopColor="#F8D2DC" stopOpacity="0.88" />
                      <stop offset="100%" stopColor="#9D2842" stopOpacity="0.7" />
                    </linearGradient>
                  </defs>
                  <ellipse
                    cx="200"
                    cy="200"
                    rx="184"
                    ry="78"
                    transform="rotate(-24 200 200)"
                    fill="none"
                    stroke="url(#orbitFrontGrad)"
                    strokeWidth="2.6"
                  />
                  {!shouldReduceMotion && (
                    <motion.ellipse
                      cx="200"
                      cy="200"
                      rx="184"
                      ry="78"
                      transform="rotate(-24 200 200)"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                      strokeDasharray="110 790"
                      animate={{ strokeDashoffset: [0, -900] }}
                      transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
                    />
                  )}
                </svg>
              </div>

              {/* Circular Fabric Magnification Detail (Anchored Bottom-Right Over Waist/Pedestal Rim) */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.72 }}
                animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.72 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.6,
                  delay: shouldReduceMotion ? 0 : 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute right-2 xl:right-3 bottom-12 xl:bottom-14 z-[26]"
              >
                <div className="relative w-28 h-28 xl:w-32 xl:h-32 rounded-full overflow-hidden border-[2.5px] border-[#80011F] shadow-[0_14px_30px_rgba(65,5,20,0.28)] ring-2 ring-white/90 bg-white">
                  <img
                    src="/assets/images/products/aerosoft-fabric-closeup.webp"
                    alt="Close-up magnified weave of 100% micro polyester AeroSoft fabric"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover scale-110"
                  />
                  {/* Subtle glass-like curved sheen */}
                  <div
                    className="absolute inset-0 rounded-full bg-gradient-to-tr from-black/5 via-transparent to-white/35 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            </div>

            {/* RIGHT FEATURES COLUMN (Cols 9-12) */}
            <div className="col-span-4 space-y-12 pl-6 z-20 self-center -mt-12">
              <FeaturePoint
                feature={ultraSoft}
                delay={0.32}
                isRevealed={isRevealed}
                shouldReduceMotion={shouldReduceMotion}
              />
              <FeaturePoint
                feature={uvProtection}
                delay={0.52}
                isRevealed={isRevealed}
                shouldReduceMotion={shouldReduceMotion}
              />
            </div>
          </div>
        </div>

        {/* ========================================================================
            MOBILE & TABLET RADIAL COMPOSITION (< lg): Preserves Exact Concept Around Centered Shirt
            ======================================================================== */}
        <div className="lg:hidden relative w-full max-w-[780px] mx-auto pt-1 pb-2">
          <div className="grid grid-cols-[minmax(0,1fr)_128px_minmax(0,1fr)] min-[380px]:grid-cols-[minmax(0,1fr)_148px_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_240px_minmax(0,1fr)] items-center gap-1.5 min-[380px]:gap-2 sm:gap-4 relative">
            {/* Curved Connector SVG Behind Mobile Shirt */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-[4]"
              viewBox="0 0 800 420"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 188 86 Q 260 94 334 168"
                stroke="#80011F"
                strokeWidth="1.4"
                strokeOpacity="0.6"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={isRevealed ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              />
              <motion.path
                d="M 188 278 Q 260 282 336 286"
                stroke="#80011F"
                strokeWidth="1.4"
                strokeOpacity="0.6"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={isRevealed ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              />
              <motion.path
                d="M 466 168 Q 540 94 612 86"
                stroke="#80011F"
                strokeWidth="1.4"
                strokeOpacity="0.6"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={isRevealed ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.6, delay: 0.75 }}
              />
              <motion.path
                d="M 464 286 Q 540 282 612 278"
                stroke="#80011F"
                strokeWidth="1.4"
                strokeOpacity="0.6"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={isRevealed ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.6, delay: 0.85 }}
              />
            </svg>

            {/* Left Column: Germ Shield & Aero Dry */}
            <div className="space-y-4 sm:space-y-8 z-20 pr-0.5 sm:pr-2">
              <FeaturePoint
                feature={germShield}
                delay={0.55}
                isRevealed={isRevealed}
                shouldReduceMotion={shouldReduceMotion}
                compactMobile
              />
              <FeaturePoint
                feature={aeroDry}
                delay={0.7}
                isRevealed={isRevealed}
                shouldReduceMotion={shouldReduceMotion}
                compactMobile
              />
            </div>

            {/* Center Column: Floating 3D Shirt + Pedestal + Orbit Ring + Fabric Circle */}
            <div className="relative flex flex-col items-center justify-end min-h-[268px] min-[380px]:min-h-[296px] sm:min-h-[380px]">
              {/* Back Aura & Elliptical Orbit (Centered Proportionately Behind Shirt Torso) */}
              <div
                className="absolute left-1/2 top-[53%] sm:top-[51%] -translate-x-1/2 -translate-y-1/2 w-[124px] min-[380px]:w-[144px] sm:w-[228px] h-[124px] min-[380px]:h-[144px] sm:h-[228px] pointer-events-none z-[5]"
                aria-hidden="true"
              >
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#DA97A3]/85 via-[#A53B52]/90 to-[#78021E] shadow-[0_12px_28px_rgba(128,1,31,0.2)]" />
                <svg
                  viewBox="0 0 300 300"
                  className="absolute -inset-3.5 sm:-inset-5 w-[calc(100%+28px)] sm:w-[calc(100%+40px)] h-[calc(100%+28px)] sm:h-[calc(100%+40px)]"
                >
                  <ellipse
                    cx="150"
                    cy="150"
                    rx="138"
                    ry="58"
                    transform="rotate(-24 150 150)"
                    fill="none"
                    stroke="#F7CED7"
                    strokeOpacity="0.65"
                    strokeWidth="2.1"
                  />
                  {!shouldReduceMotion && (
                    <motion.ellipse
                      cx="150"
                      cy="150"
                      rx="138"
                      ry="58"
                      transform="rotate(-24 150 150)"
                      fill="none"
                      stroke="#FFF5F7"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeDasharray="85 595"
                      animate={{ strokeDashoffset: [0, -680] }}
                      transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
                    />
                  )}
                </svg>
              </div>

              {/* Mobile Pedestal */}
              <img
                src="/assets/images/products/aerosoft-pedestal.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="relative z-[10] w-[114px] min-[380px]:w-[132px] sm:w-[220px] h-auto object-contain drop-shadow-[0_10px_18px_rgba(88,8,25,0.18)] pointer-events-none"
              />

              {/* Centered Rotating & Floating Polo (Touching Pedestal Disc Directly) */}
              <div
                className="absolute inset-x-0 bottom-[16px] min-[380px]:bottom-[20px] sm:bottom-[34px] flex items-end justify-center z-[16]"
                style={{ perspective: '900px' }}
              >
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }
                      : { opacity: 0.2, scale: 0.9, rotateY: -20, rotateX: 5 }
                  }
                  animate={
                    isRevealed
                      ? { opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }
                      : { opacity: 0.2, scale: 0.9, rotateY: -20, rotateX: 5 }
                  }
                  transition={{ duration: shouldReduceMotion ? 0 : 0.95, delay: shouldReduceMotion ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="w-[126px] min-[380px]:w-[148px] sm:w-[244px] mx-auto"
                >
                  <motion.div
                    animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="relative"
                  >
                    <img
                      src="/assets/images/products/aerosoft-polo-white-3d.webp"
                      alt="TeesZone White AeroSoft Polo Shirt"
                      loading="lazy"
                      decoding="async"
                      className="relative w-full h-auto object-contain drop-shadow-[0_14px_24px_rgba(68,6,21,0.26)]"
                    />
                    <img
                      src="/assets/images/products/aerosoft-polo-white-3d.webp"
                      alt="TeesZone White AeroSoft 100% Micro Polyester Polo Shirt"
                      loading="lazy"
                      decoding="async"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                      }}
                      className="relative w-full h-auto object-contain drop-shadow-[0_14px_22px_rgba(68,6,21,0.26)]"
                    />
                  </motion.div>
                </motion.div>
              </div>

              {/* Front Orbit Passing Lower Waist */}
              <div
                className="absolute left-1/2 top-[53%] sm:top-[51%] -translate-x-1/2 -translate-y-1/2 w-[124px] min-[380px]:w-[144px] sm:w-[228px] h-[124px] min-[380px]:h-[144px] sm:h-[228px] pointer-events-none z-[22]"
                style={{ clipPath: 'inset(52% -15% -15% -15%)' }}
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 300 300"
                  className="w-[calc(100%+28px)] sm:w-[calc(100%+40px)] h-[calc(100%+28px)] sm:h-[calc(100%+40px)] -ml-3.5 -mt-3.5 sm:-ml-5 sm:-mt-5"
                >
                  <ellipse
                    cx="150"
                    cy="150"
                    rx="138"
                    ry="58"
                    transform="rotate(-24 150 150)"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.88"
                    strokeWidth="2.3"
                  />
                  {!shouldReduceMotion && (
                    <motion.ellipse
                      cx="150"
                      cy="150"
                      rx="138"
                      ry="58"
                      transform="rotate(-24 150 150)"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="3.1"
                      strokeLinecap="round"
                      strokeDasharray="85 595"
                      animate={{ strokeDashoffset: [0, -680] }}
                      transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
                    />
                  )}
                </svg>
              </div>

              {/* Circular Fabric Magnification Detail (Bottom-Right Corner Without Covering Text) */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.72 }}
                animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.72 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: shouldReduceMotion ? 0 : 0.8 }}
                className="absolute right-0 sm:right-1 bottom-5 sm:bottom-10 z-[26]"
              >
                <div className="w-10 h-10 min-[380px]:w-12 min-[380px]:h-12 sm:w-20 sm:h-20 rounded-full overflow-hidden border-[2px] border-[#80011F] shadow-[0_8px_18px_rgba(65,5,20,0.28)] ring-2 ring-white/90 bg-white">
                  <img
                    src="/assets/images/products/aerosoft-fabric-closeup.webp"
                    alt="AeroSoft micro polyester magnified fabric weave"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover scale-110"
                  />
                </div>
              </motion.div>
            </div>

            {/* Right Column: Ultra Soft & UV Protection */}
            <div className="space-y-4 sm:space-y-8 z-20 pl-0.5 sm:pl-2">
              <FeaturePoint
                feature={ultraSoft}
                delay={0.62}
                isRevealed={isRevealed}
                shouldReduceMotion={shouldReduceMotion}
                compactMobile
              />
              <FeaturePoint
                feature={uvProtection}
                delay={0.78}
                isRevealed={isRevealed}
                shouldReduceMotion={shouldReduceMotion}
                compactMobile
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AeroSoftFabricShowcase;
