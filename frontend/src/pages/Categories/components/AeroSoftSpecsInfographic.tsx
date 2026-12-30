import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Shirt,
  Layers,
  Gauge,
  Ruler,
  Tag,
  CircleDot,
  Sparkles,
  Printer,
  FileImage,
  Palette,
  Infinity as InfinityIcon,
} from 'lucide-react';
import { AEROSOFT_BRANDING_CAPABILITIES } from '@/data/aerosoftPolo';

interface AeroSoftSpecsInfographicProps {
  onQuoteClick?: () => void;
}

interface LeftSpecNode {
  id: string;
  label: string;
  value: string;
  icon: 'fabric-thumb' | 'layers' | 'gauge' | 'ruler' | 'tag' | 'placket';
  anchorPoint: { x: number; y: number };
  startY: number;
}

const LEFT_SPEC_NODES: LeftSpecNode[] = [
  {
    id: 'product',
    label: 'Product',
    value: 'AeroSoft Polo T-Shirt',
    icon: 'fabric-thumb',
    anchorPoint: { x: 422, y: 162 },
    startY: 54,
  },
  {
    id: 'composition',
    label: 'Fabric Composition',
    value: '100% Micro Polyester',
    icon: 'layers',
    anchorPoint: { x: 394, y: 222 },
    startY: 136,
  },
  {
    id: 'gsm',
    label: 'GSM',
    value: '200 GSM',
    icon: 'gauge',
    anchorPoint: { x: 374, y: 274 },
    startY: 218,
  },
  {
    id: 'fit',
    label: 'Fit Options',
    value: 'Regular Fit',
    icon: 'ruler',
    anchorPoint: { x: 410, y: 326 },
    startY: 300,
  },
  {
    id: 'collar',
    label: 'Collar',
    value: 'Rib Collar',
    icon: 'tag',
    anchorPoint: { x: 462, y: 376 },
    startY: 382,
  },
  {
    id: 'placket',
    label: 'Placket',
    value: '2-Button Placket',
    icon: 'placket',
    anchorPoint: { x: 542, y: 404 },
    startY: 464,
  },
];

const RIGHT_CURVES = [
  { start: { x: 830, y: 196 }, end: { x: 952, y: 78 } },
  { start: { x: 874, y: 266 }, end: { x: 952, y: 198 } },
  { start: { x: 856, y: 332 }, end: { x: 952, y: 320 } },
  { start: { x: 786, y: 388 }, end: { x: 952, y: 442 } },
] as const;

const CUSTOMIZATION_ICONS = [Sparkles, Printer, FileImage, Palette] as const;

const SpecMedallion: React.FC<{ icon: LeftSpecNode['icon']; size?: 'sm' | 'md' }> = ({
  icon,
  size = 'md',
}) => {
  const dimClass =
    size === 'sm' ? 'w-10 h-10 sm:w-11 sm:h-11' : 'w-12 h-12 xl:w-13 xl:h-13';

  if (icon === 'fabric-thumb') {
    return (
      <div
        className={`${dimClass} rounded-full shrink-0 overflow-hidden border-2 border-white shadow-[0_6px_16px_rgba(128,1,31,0.14)] ring-1 ring-burgundy-200/70 bg-white`}
        aria-hidden="true"
      >
        <img
          src="/assets/images/products/aerosoft-fabric-closeup.webp"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const IconComp =
    icon === 'layers'
      ? Layers
      : icon === 'gauge'
        ? Gauge
        : icon === 'ruler'
          ? Ruler
          : icon === 'tag'
            ? Tag
            : icon === 'placket'
              ? CircleDot
              : Shirt;

  return (
    <div
      className={`${dimClass} rounded-full shrink-0 flex items-center justify-center bg-gradient-to-br from-[#FFF9FA] via-[#FCECEF] to-[#F6DAE1] border-2 border-white shadow-[0_6px_16px_rgba(128,1,31,0.14)] ring-1 ring-burgundy-200/60 text-[#80011F]`}
      aria-hidden="true"
    >
      <IconComp className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />
    </div>
  );
};

export const AeroSoftSpecsInfographic: React.FC<AeroSoftSpecsInfographicProps> = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const inView = useInView(stageRef, { once: true, amount: 0.18 });
  const isRevealed = Boolean(shouldReduceMotion || inView);

  return (
    <section
      aria-labelledby="aerosoft-specs-heading"
      className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#FFFDF9] via-[#FAF6F4] to-[#FFFDF9] overflow-hidden select-none"
    >
      {/* Subtle Ambient Soft Pink Radial Aura */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] lg:w-[760px] h-[400px] lg:h-[520px] rounded-full bg-[radial-gradient(circle,rgba(128,1,31,0.06)_0%,rgba(248,221,227,0.18)_45%,transparent_72%)] pointer-events-none"
        aria-hidden="true"
      />

      <div
        ref={stageRef}
        className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Restrained Section Header Preserving Hierarchy */}
        <div className="text-center max-w-2xl mx-auto mb-6 lg:mb-12">
          <span className="text-[11px] sm:text-xs font-heading font-bold uppercase tracking-[0.2em] text-[#80011F] inline-flex items-center gap-2.5">
            <span className="w-6 h-[1.5px] bg-[#80011F]/40 rounded-full" />
            <span>CUSTOM LOGO &amp; SPECIFICATIONS</span>
            <span className="w-6 h-[1.5px] bg-[#80011F]/40 rounded-full" />
          </span>
          <h2
            id="aerosoft-specs-heading"
            className="text-2xl sm:text-3xl lg:text-[34px] font-heading font-bold text-charcoal-900 mt-2 leading-tight"
          >
            Personalize Your Polo T-Shirts with{' '}
            <span className="text-[#80011F]">Your Brand Identity</span>
          </h2>
          <p className="hidden lg:block text-xs sm:text-sm lg:text-base text-charcoal-600 mt-2 leading-relaxed">
            Create professional corporate apparel with custom logo placement and branding options
            tailored to your organization&apos;s identity.
          </p>
        </div>

        {/* ========================================================================
            DESKTOP EDITORIAL INFOGRAPHIC (lg+): Reference Image 3 Composition
            ======================================================================== */}
        <div className="hidden lg:block relative max-w-[1280px] mx-auto">
          {/* Desktop Curved SVG Connector Paths */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-[4]"
            viewBox="0 0 1280 520"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Left Spec Curves -> Fabric */}
            {LEFT_SPEC_NODES.map((node, idx) => {
              const cx = (306 + node.anchorPoint.x) / 2;
              const d = `M 306 ${node.startY} Q ${cx} ${node.startY} ${node.anchorPoint.x} ${node.anchorPoint.y}`;
              return (
                <g key={node.id}>
                  <motion.path
                    d={d}
                    stroke="#80011F"
                    strokeWidth="1.4"
                    strokeOpacity="0.58"
                    initial={shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                    animate={isRevealed ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.65,
                      delay: shouldReduceMotion ? 0 : 0.25 + idx * 0.08,
                      ease: 'easeOut',
                    }}
                  />
                  <motion.circle
                    cx="306"
                    cy={node.startY}
                    r="3.2"
                    fill="#80011F"
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
                    transition={{ delay: shouldReduceMotion ? 0 : 0.25 + idx * 0.08, duration: 0.25 }}
                  />
                  <motion.circle
                    cx={node.anchorPoint.x}
                    cy={node.anchorPoint.y}
                    r="3.2"
                    fill="#80011F"
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
                    transition={{ delay: shouldReduceMotion ? 0 : 0.72 + idx * 0.08, duration: 0.25 }}
                  />
                </g>
              );
            })}

            {/* Right Customization Curves -> Fabric */}
            {RIGHT_CURVES.map((curve, idx) => {
              const cx = (curve.start.x + curve.end.x) / 2;
              const d = `M ${curve.start.x} ${curve.start.y} Q ${cx} ${curve.end.y} ${curve.end.x} ${curve.end.y}`;
              return (
                <g key={idx}>
                  <motion.path
                    d={d}
                    stroke="#80011F"
                    strokeWidth="1.4"
                    strokeOpacity="0.58"
                    initial={shouldReduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                    animate={isRevealed ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.65,
                      delay: shouldReduceMotion ? 0 : 0.35 + idx * 0.1,
                      ease: 'easeOut',
                    }}
                  />
                  <motion.circle
                    cx={curve.start.x}
                    cy={curve.start.y}
                    r="3.2"
                    fill="#80011F"
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
                    transition={{ delay: shouldReduceMotion ? 0 : 0.8 + idx * 0.1, duration: 0.25 }}
                  />
                  <motion.circle
                    cx={curve.end.x}
                    cy={curve.end.y}
                    r="3.2"
                    fill="#80011F"
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
                    transition={{ delay: shouldReduceMotion ? 0 : 0.35 + idx * 0.1, duration: 0.25 }}
                  />
                </g>
              );
            })}
          </svg>

          <div className="grid grid-cols-12 items-center min-h-[520px]">
            {/* Left Side: 6 Card-Free Specifications (Cols 1-3) */}
            <div className="col-span-3 space-y-6 z-20 pr-2">
              {LEFT_SPEC_NODES.map((node, idx) => (
                <motion.div
                  key={node.id}
                  initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
                  animate={isRevealed ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.5,
                    delay: shouldReduceMotion ? 0 : 0.15 + idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center gap-3.5"
                >
                  <SpecMedallion icon={node.icon} />
                  <div className="min-w-0">
                    <span className="text-xs font-heading font-extrabold uppercase tracking-wider text-[#80011F] block">
                      {node.label}
                    </span>
                    <span className="text-sm xl:text-base font-heading font-semibold text-charcoal-900 block leading-snug">
                      {node.value}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Center: Prominent Floating Wavy White Micro Polyester Fabric (Cols 4-8) */}
            <div className="col-span-6 relative flex items-center justify-center h-[520px] px-2">
              {/* Subtle Deep Burgundy Silk Ribbon Curves Behind Fabric Matching Reference 3 */}
              <svg
                viewBox="0 0 600 400"
                className="w-full max-w-[560px] h-auto absolute inset-0 m-auto pointer-events-none z-[5]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="crimsonFoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9A1332" />
                    <stop offset="50%" stopColor="#80011F" />
                    <stop offset="100%" stopColor="#580015" />
                  </linearGradient>
                </defs>
                <path
                  d="M 195 145 C 245 75 320 68 380 86 C 325 98 270 116 218 158 Z"
                  fill="url(#crimsonFoldGrad)"
                  opacity="0.92"
                />
                <path
                  d="M 225 326 C 315 265 405 245 485 270 C 420 296 340 318 225 326 Z"
                  fill="url(#crimsonFoldGrad)"
                  opacity="0.92"
                />
              </svg>

              {/* Provided Transparent Wavy Micro Polyester Fabric Image (Image 4) */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
                animate={isRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-full max-w-[590px]"
              >
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                  transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <img
                    src="/assets/images/products/aerosoft-wave-fabric.webp"
                    alt="Macro texture of AeroSoft 200 GSM 100% micro polyester fabric wave"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-contain drop-shadow-[0_20px_34px_rgba(88,8,25,0.14)]"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Right Side: 4 Card-Free Customization Capabilities (Cols 9-12) */}
            <div className="col-span-3 space-y-6 z-20 pl-2">
              {AEROSOFT_BRANDING_CAPABILITIES.map((cap, idx) => {
                const IconComp = CUSTOMIZATION_ICONS[idx % CUSTOMIZATION_ICONS.length];
                return (
                  <motion.div
                    key={cap.id}
                    initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                    animate={isRevealed ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.5,
                      delay: shouldReduceMotion ? 0 : 0.25 + idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-start gap-3.5"
                  >
                    <div
                      className="w-12 h-12 rounded-full shrink-0 flex items-center justify-center bg-gradient-to-br from-[#FFF9FA] via-[#FCECEF] to-[#F6DAE1] border-2 border-white shadow-[0_6px_16px_rgba(128,1,31,0.14)] ring-1 ring-burgundy-200/60 text-[#80011F] mt-0.5"
                      aria-hidden="true"
                    >
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading font-bold text-base lg:text-lg text-[#80011F]">
                        {cap.title}
                      </h3>
                      <p className="text-xs xl:text-sm text-charcoal-600 mt-1 leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ========================================================================
            MOBILE & TABLET INFOGRAPHIC (< lg): Reference Image 5 Composition
            ======================================================================== */}
        <div className="lg:hidden space-y-5 max-w-2xl mx-auto">
          {/* Top 2-Column Specifications Above Fabric Wave (Card-Free with Subtle Hairlines) */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-4">
            {LEFT_SPEC_NODES.map((node, idx) => (
              <motion.div
                key={node.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: idx * 0.05 }}
                className={`flex items-center gap-2.5 pb-3 border-b border-burgundy-100/80 ${
                  idx % 2 === 0 ? 'pr-2 border-r border-burgundy-100/60' : 'pl-1'
                }`}
              >
                <SpecMedallion icon={node.icon} size="sm" />
                <div className="min-w-0">
                  <span className="text-xs font-heading font-extrabold uppercase tracking-wider text-[#80011F] block leading-tight">
                    {node.label}
                  </span>
                  <span className="text-xs sm:text-sm font-heading font-semibold text-charcoal-900 block leading-snug">
                    {node.value}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Central Floating Wavy Fabric on Mobile with Subtle Burgundy Connectors */}
          <div className="relative py-2 flex items-center justify-center">
            <svg
              viewBox="0 0 500 220"
              className="w-full max-w-[460px] h-auto absolute inset-0 m-auto pointer-events-none z-[4]"
              aria-hidden="true"
            >
              <path
                d="M 150 68 C 200 28 280 28 335 45 C 280 54 220 62 150 68 Z"
                fill="#80011F"
                opacity="0.88"
              />
              <path
                d="M 200 184 C 285 142 365 130 435 150 C 375 168 300 180 200 184 Z"
                fill="#80011F"
                opacity="0.88"
              />
            </svg>

            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-full max-w-[460px] px-2"
            >
              <img
                src="/assets/images/products/aerosoft-wave-fabric.webp"
                alt="Macro texture of AeroSoft 200 GSM 100% micro polyester fabric"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-contain drop-shadow-[0_14px_24px_rgba(88,8,25,0.14)]"
              />
            </motion.div>
          </div>
        </div>

        {/* Dual Signature Infographic Strip (Desktop only) */}
        <div className="hidden lg:flex lg:flex-row items-center justify-center gap-5 max-w-[1160px] mx-auto mt-10">
          <div className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-start gap-2 sm:gap-3 px-4 py-2.5 sm:px-5 rounded-2xl sm:rounded-full bg-white/90 border border-burgundy-100 shadow-2xs text-center sm:text-left">
            <InfinityIcon className="w-4 h-4 text-[#80011F] shrink-0" />
            <span className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-[#80011F] shrink-0">
              LOGO CUSTOMIZATION
            </span>
            <span className="hidden sm:inline text-burgundy-200" aria-hidden="true">
              |
            </span>
            <span className="text-xs sm:text-sm font-medium text-charcoal-900">
              Embroidery Available
            </span>
          </div>

          <div className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-start gap-2 sm:gap-3 px-4 py-2.5 sm:px-5 rounded-2xl sm:rounded-full bg-white/90 border border-burgundy-100 shadow-2xs text-center sm:text-left">
            <Printer className="w-4 h-4 text-[#80011F] shrink-0" />
            <span className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-[#80011F] shrink-0">
              PRINTING METHODS
            </span>
            <span className="hidden sm:inline text-burgundy-200" aria-hidden="true">
              |
            </span>
            <span className="text-xs sm:text-sm font-medium text-charcoal-900">
              Screen Printing, DTF Printing, Sublimation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AeroSoftSpecsInfographic;
