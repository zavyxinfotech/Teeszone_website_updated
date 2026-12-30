import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Layers,
  Megaphone,
  Shirt,
  Users,
} from 'lucide-react';
import { useCmsContent } from '@/hooks/useCmsContent';

interface ApplicationItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  side: 'left' | 'right';
}

const LEFT_APPLICATIONS: ApplicationItem[] = [
  { id: 'corp-polo', label: 'Customised Corporate Polo T-Shirts', icon: Shirt, side: 'left' },
  { id: 'corp-round', label: 'Corporate Round Neck T-Shirts', icon: Layers, side: 'left' },
  { id: 'employee-uniforms', label: 'Employee Uniforms', icon: Briefcase, side: 'left' },
];

const RIGHT_APPLICATIONS: ApplicationItem[] = [
  { id: 'promo-corp', label: 'Promotional Corporate Apparel', icon: Megaphone, side: 'right' },
  { id: 'team-apparel', label: 'Customised Team Apparel', icon: Users, side: 'right' },
];

const ALL_APPLICATIONS: ApplicationItem[] = [...LEFT_APPLICATIONS, ...RIGHT_APPLICATIONS];

interface DesktopPillCardProps {
  item: ApplicationItem;
  index: number;
  inView: boolean;
  shouldReduceMotion: boolean;
}

const DesktopPillCard: React.FC<DesktopPillCardProps> = ({
  item,
  index,
  inView,
  shouldReduceMotion,
}) => {
  const Icon = item.icon;
  // Stage 3: Six cards pop in with a slight scale-up (after lines finish drawing at ~0.90s)
  const cardDelay = 0.92 + index * 0.07;
  // Stage 4: Icons and text appear with pop-in (staggered)
  const contentDelay = 1.32 + index * 0.07;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.86 }}
      animate={
        inView || shouldReduceMotion
          ? { opacity: 1, scale: 1 }
          : { opacity: 0, scale: 0.86 }
      }
      transition={{ duration: 0.42, delay: cardDelay, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex items-center gap-3 rounded-full bg-white py-2.5 pl-2.5 pr-5 border border-[#EFE2E5] shadow-[0_8px_24px_rgba(128,0,32,0.08)] w-full min-w-0"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.65, y: 6 }}
        animate={
          inView || shouldReduceMotion
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.65, y: 6 }
        }
        transition={{ duration: 0.38, delay: contentDelay, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#800020] text-white shadow-xs"
      >
        <Icon className="h-5 w-5 stroke-[1.8]" />
      </motion.div>
      <motion.span
        initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
        animate={
          inView || shouldReduceMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 6 }
        }
        transition={{ duration: 0.38, delay: contentDelay + 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="font-heading font-medium text-[14px] xl:text-[15.5px] leading-snug text-[#1E1B18]"
      >
        {item.label}
      </motion.span>
    </motion.div>
  );
};

interface MobileStackedCardProps {
  item: ApplicationItem;
  index: number;
  inView: boolean;
  shouldReduceMotion: boolean;
}

const MobileStackedCard: React.FC<MobileStackedCardProps> = ({
  item,
  index,
  inView,
  shouldReduceMotion,
}) => {
  const Icon = item.icon;
  // Step 2: Cards slide in from right one by one
  const slideDelay = 0.38 + index * 0.13;
  // Step 3: Each card icon and text pop in on arrival
  const innerDelay = slideDelay + 0.18;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, x: 56 }}
      animate={
        inView || shouldReduceMotion
          ? { opacity: 1, x: 0 }
          : { opacity: 0, x: 56 }
      }
      transition={{ duration: 0.45, delay: slideDelay, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-4 border border-[#EFE2E5] shadow-[0_6px_18px_rgba(128,0,32,0.07)] w-full"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.68, y: 4 }}
        animate={
          inView || shouldReduceMotion
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.68, y: 4 }
        }
        transition={{ duration: 0.34, delay: innerDelay, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#800020] text-white"
      >
        <Icon className="h-4 w-4 stroke-[1.8]" />
      </motion.div>
      <motion.span
        initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
        animate={
          inView || shouldReduceMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 4 }
        }
        transition={{ duration: 0.34, delay: innerDelay + 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="font-heading font-medium text-[13.5px] leading-snug text-[#1E1B18]"
      >
        {item.label}
      </motion.span>
    </motion.div>
  );
};

interface DesktopInfographicProps {
  inView: boolean;
  shouldReduceMotion: boolean;
}

const DesktopInfographic: React.FC<DesktopInfographicProps> = ({
  inView,
  shouldReduceMotion,
}) => {
  // Coordinates aligned to a 760x300 box matching 3 left pills + 2 right pills + central circle
  const outwardPaths = [
    { d: 'M 294 98 L 260 54 L 224 54', start: [294, 98], end: [224, 54] },
    { d: 'M 278 150 L 224 150', start: [278, 150], end: [224, 150] },
    { d: 'M 294 202 L 260 246 L 224 246', start: [294, 202], end: [224, 246] },
    { d: 'M 466 112 L 500 92 L 536 92', start: [466, 112], end: [536, 92] },
    { d: 'M 466 188 L 500 208 L 536 208', start: [466, 188], end: [536, 208] },
  ];

  return (
    <div className="relative w-full max-w-[760px] mx-auto select-none">
      {/* Stage 2: Six connecting lines draw outward from center circle */}
      <svg
        viewBox="0 0 760 300"
        className="pointer-events-none absolute inset-0 h-full w-full z-10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {outwardPaths.map(({ d, start, end }, idx) => (
          <g key={d}>
            <motion.circle
              cx={start[0]}
              cy={start[1]}
              r="3.8"
              fill="#800020"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0 }}
              animate={
                inView || shouldReduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0 }
              }
              transition={{ duration: 0.22, delay: 0.44 + idx * 0.04 }}
            />
            <motion.path
              d={d}
              fill="none"
              stroke="#800020"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={
                inView || shouldReduceMotion
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{
                duration: 0.42,
                delay: 0.46 + idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
            <motion.circle
              cx={end[0]}
              cy={end[1]}
              r="3.8"
              fill="#800020"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0 }}
              animate={
                inView || shouldReduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0 }
              }
              transition={{ duration: 0.22, delay: 0.82 + idx * 0.04 }}
            />
          </g>
        ))}
      </svg>

      <div className="relative z-20 grid grid-cols-[1fr_auto_1fr] items-center gap-7 lg:gap-10 py-3">
        {/* Left 3 Pills */}
        <div className="flex flex-col gap-6">
          {LEFT_APPLICATIONS.map((item, idx) => (
            <DesktopPillCard
              key={item.id}
              item={item}
              index={idx}
              inView={inView}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>

        {/* Stage 1: Central Industry Applications Circle pops in */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.65 }}
          animate={
            inView || shouldReduceMotion
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.65 }
          }
          transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-30 flex h-[196px] w-[196px] xl:h-[214px] xl:w-[214px] items-center justify-center rounded-full border border-dashed border-[#800020]/40 p-2.5 bg-white/40"
        >
          <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white text-center p-4 border-[6px] border-[#F2DFE3] shadow-[0_14px_34px_rgba(128,0,32,0.14)]">
            <Briefcase className="mb-2 h-8 w-8 text-[#800020] stroke-[1.8]" />
            <span className="font-heading font-semibold text-[17px] xl:text-[18px] leading-tight text-[#1E1B18]">
              Industry
            </span>
            <span className="font-heading font-semibold text-[17px] xl:text-[18px] leading-tight text-[#800020]">
              Applications
            </span>
          </div>
        </motion.div>

        {/* Right 2 Pills */}
        <div className="flex flex-col justify-around gap-8 py-4">
          {RIGHT_APPLICATIONS.map((item, idx) => (
            <DesktopPillCard
              key={item.id}
              item={item}
              index={idx + 3}
              inView={inView}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const WorkplaceEcosystem: React.FC = () => {
  const desktopRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const desktopInView = useInView(desktopRef, { once: false, amount: 0.25 });
  const mobileInView = useInView(mobileRef, { once: false, amount: 0.15 });
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-labelledby="corp-uniform-solutions-heading"
      className="relative w-full pt-12 sm:pt-14 lg:pt-16 pb-0 bg-[#FAF7F2] overflow-hidden"
    >
      {/* Top-Right Burgundy Gradient Decorative Wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 z-0 w-[260px] sm:w-[380px] lg:w-[460px] leading-none"
      >
        <svg
          viewBox="0 0 460 170"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-auto"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="workplaceTopWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#800020" />
              <stop offset="100%" stopColor="#59061A" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L460,0 L460,170 C395,120 330,78 215,52 C110,28 45,14 0,0 Z"
            fill="#800020"
            fillOpacity="0.16"
          />
          <path
            d="M95,0 L460,0 L460,126 C388,88 310,56 205,34 C150,22 118,10 95,0 Z"
            fill="url(#workplaceTopWaveGrad)"
          />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* DESKTOP LAYOUT (lg+) */}
        <div
          ref={desktopRef}
          className="hidden lg:grid lg:grid-cols-12 gap-8 xl:gap-10 items-end"
        >
          {/* Left Column: Heading + Description + Team Image flush to bottom wave */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5 pt-2">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={
                desktopInView || shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              <span className="inline-block text-[11.5px] font-heading font-semibold uppercase tracking-wider text-[#800020]">
                CORPORATE APPAREL &amp; UNIFORMS
              </span>

              <h2
                id="corp-uniform-solutions-heading"
                className="font-heading font-bold text-[34px] xl:text-[40px] text-[#1E1B18] leading-[1.15] tracking-tight"
              >
                Customised Corporate Apparel &amp;{' '}
                <span className="text-[#800020]">Uniform Solutions</span>
              </h2>

              <p className="text-[15.5px] xl:text-[16.5px] font-normal text-[#475569] leading-relaxed max-w-lg">
                We provide customised corporate apparel solutions for companies, offices, industries
                and business organisations, combining quality, comfort and professional branding.
              </p>

              <div className="w-12 h-[2px] bg-[#800020] rounded-full pt-0.5" />
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={
                desktopInView || shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[410px] xl:max-w-[440px] pb-4"
            >
              <img
                src="/assets/images/corporate-uniforms-team.png"
                alt="TeesZone corporate uniform team wearing branded navy polo shirts"
                className="block w-full h-auto object-contain select-none"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </div>

          {/* Right Column: Desktop 4-Stage Animated Infographic */}
          <div className="lg:col-span-7 flex items-center justify-center self-center pb-14">
            <DesktopInfographic
              inView={desktopInView}
              shouldReduceMotion={shouldReduceMotion}
            />
          </div>
        </div>

        {/* MOBILE & TABLET LAYOUT (< lg): Label -> 2-Line Heading -> Center Circle -> 6 Stacked Cards -> Team Image */}
        <div ref={mobileRef} className="lg:hidden space-y-5 pt-2">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={
              mobileInView || shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 14 }
            }
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2"
          >
            <span className="inline-block text-[11px] font-heading font-semibold uppercase tracking-wider text-[#800020]">
              CORPORATE APPAREL &amp; UNIFORMS
            </span>

            <h2 className="font-heading font-semibold text-[23px] min-[390px]:text-[24px] sm:text-[28px] text-[#1E1B18] leading-[1.2] tracking-tight">
              <span className="block">Customised Corporate Apparel</span>
              <span className="block">
                &amp; <span className="text-[#800020]">Uniform Solutions</span>
              </span>
            </h2>

            <p className="text-[13.5px] text-[#475569] leading-relaxed">
              We provide customised corporate apparel solutions for companies, offices, industries
              and business organisations, combining quality, comfort and professional branding.
            </p>
          </motion.div>

          {/* Step 1: Center Circle Pops In */}
          <div className="flex justify-center pt-1">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.65 }}
              animate={
                mobileInView || shouldReduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.65 }
              }
              transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-[138px] w-[138px] items-center justify-center rounded-full border border-dashed border-[#800020]/40 p-2 bg-white/40"
            >
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white text-center p-3 border-[5px] border-[#F2DFE3] shadow-[0_10px_24px_rgba(128,0,32,0.12)]">
                <Briefcase className="mb-1.5 h-5 w-5 text-[#800020] stroke-[1.8]" />
                <span className="font-heading font-semibold text-[13px] leading-tight text-[#1E1B18]">
                  Industry
                </span>
                <span className="font-heading font-semibold text-[13px] leading-tight text-[#800020]">
                  Applications
                </span>
              </div>
            </motion.div>
          </div>

          {/* Step 2 & 3: 6 Cards Stacked Below Center Circle, Sliding In From Right One by One */}
          <div className="mx-auto max-w-sm space-y-2.5">
            {ALL_APPLICATIONS.map((item, idx) => (
              <MobileStackedCard
                key={`${item.id}-mobile`}
                item={item}
                index={idx}
                inView={mobileInView}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>

          {/* Corporate Team Image flush to bottom wave */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={
              mobileInView || shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 14 }
            }
            transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[360px] sm:max-w-[420px] pt-2 pb-4"
          >
            <img
              src="/assets/images/corporate-uniforms-team.png"
              alt="TeesZone corporate uniform team wearing branded navy polo shirts"
              className="block w-full h-auto object-contain select-none"
              loading="lazy"
              decoding="async"
            />
          </motion.div>
        </div>
      </div>

      {/* Smooth Burgundy Gradient Bottom Wavy Design */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mt-10 sm:-mt-12 lg:-mt-14 z-20 leading-none"
      >
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-12 sm:h-16 lg:h-20 w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="workplaceBottomWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6B021C" />
              <stop offset="50%" stopColor="#800020" />
              <stop offset="100%" stopColor="#59061A" />
            </linearGradient>
          </defs>
          <path
            d="M0,48 C280,10 560,82 880,44 C1120,16 1300,54 1440,32 L1440,96 L0,96 Z"
            fill="#800020"
            fillOpacity="0.22"
          />
          <path
            d="M0,64 C320,26 620,90 960,52 C1180,28 1340,60 1440,44 L1440,96 L0,96 Z"
            fill="url(#workplaceBottomWaveGrad)"
          />
        </svg>
      </div>
    </section>
  );
};

export default WorkplaceEcosystem;
