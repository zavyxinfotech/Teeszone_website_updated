import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Network, TrendingUp, Handshake, ArrowRight } from 'lucide-react';
import { useCmsContent } from '@/hooks/useCmsContent';

interface BNIMemberSlideProps {
  onOpenQuote?: () => void;
  onScrollToStory?: (e: React.MouseEvent) => void;
}

const bniFeatures = [
  {
    id: 'networking',
    title: 'Business\nNetworking',
    icon: Network,
  },
  {
    id: 'growth',
    title: 'Collaborative\nGrowth',
    icon: TrendingUp,
  },
  {
    id: 'partnerships',
    title: 'Trusted\nPartnerships',
    icon: Handshake,
  },
];

export const BNIMemberSlide: React.FC<BNIMemberSlideProps> = ({
  onScrollToStory,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { getSectionText } = useCmsContent();
  const chapterLabel = getSectionText('about', 'hero', 'slide2ChapterLabel', 'BNI TYCOON ERODE');
  const slide2Heading = getSectionText('about', 'hero', 'slide2Heading', 'TeesZone is a Proud Member of BNI');
  const slide2Description = getSectionText(
    'about',
    'hero',
    'slide2Description',
    'As part of the global BNI business network, we build meaningful partnerships and connect with businesses to deliver trusted custom apparel and corporate clothing solutions.'
  );
  const slide2CtaLabel = getSectionText('about', 'hero', 'slide2CtaLabel', 'Know More About Our BNI Journey');
  const slide2CtaLink = getSectionText('about', 'hero', 'slide2CtaLink', 'https://www.teeszone.in/bni/');
  const slide2LogoImage = getSectionText(
    'about',
    'hero',
    'slide2LogoImage',
    'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/bni-proud-member-logo.webp'
  );
  const slide2Image = getSectionText(
    'about',
    'hero',
    'slide2Image',
    'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/bni-team-award.webp'
  );

  return (
    <div className="relative w-full h-full flex flex-col justify-center">
      {/* =========================================================================
          MAIN CONTENT CONTAINER - max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 aligns straight with Navbar logo
          ========================================================================= */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center pt-0 lg:pt-24 xl:pt-28 pb-0 lg:pb-16 h-full">

        {/* =====================================================================
            1. DESKTOP VIEW: Balanced 2-column layout with generous space for left content & right image
            ===================================================================== */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">

          <div className="lg:col-span-6 space-y-4 xl:space-y-5 text-left">

            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
              className="flex items-center gap-4 xl:gap-5"
            >
              <img
                src="/assets/logo/teeszone-logo.webp"
                alt="TeesZone - Elevate your Style with Custom Tees"
                className="h-10 xl:h-[46px] w-auto object-contain"
                loading="eager"
              />

              <div className="w-[1.5px] h-10 bg-charcoal-300/80 shrink-0" aria-hidden="true" />

              <div className="flex flex-col items-center justify-center text-center">
                <img
                  src={slide2LogoImage}
                  alt="Proud BNI Member Logo"
                  className="h-8 xl:h-9 w-auto object-contain filter drop-shadow-xs"
                  loading="eager"
                />
                <span className="text-xs font-heading font-extrabold uppercase tracking-wider text-burgundy-700 whitespace-nowrap mt-1 text-center">
                  {chapterLabel}
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-[44px] xl:text-[50px] font-heading font-bold text-charcoal-900 leading-[1.1] tracking-tight"
            >
              {slide2Heading}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease: 'easeOut' }}
              className="text-base sm:text-lg xl:text-[18.5px] text-charcoal-700 leading-relaxed font-normal max-w-xl"
            >
              {slide2Description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: 'easeOut' }}
              className="grid grid-cols-3 gap-6 sm:gap-8 pt-1 pb-1 max-w-lg"
            >
              {bniFeatures.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div key={item.id} className="flex flex-col items-center text-center">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 text-burgundy-700 flex items-center justify-center transition-transform hover:scale-110 duration-200">
                      <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.8]" />
                    </div>
                    <span className="text-xs sm:text-sm lg:text-[15px] font-heading font-medium text-charcoal-900 leading-snug mt-1.5 whitespace-pre-line text-center">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
              className="pt-2"
            >
              <a
                href={slide2CtaLink}
                target={slide2CtaLink.startsWith('http') ? '_blank' : undefined}
                rel={slide2CtaLink.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-3 px-8 py-3.5 xl:px-9 xl:py-4 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-medium text-base sm:text-lg shadow-soft hover:shadow-soft-lg transition-all duration-300 group cursor-pointer"
              >
                <span>{slide2CtaLabel}</span>
                <ArrowRight className="w-4 h-4 xl:w-5 xl:h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>

          </div>

          {/* DESKTOP RIGHT SIDE: Enlarged Connected Soft-Masked Photograph */}
          <div className="lg:col-span-6 flex justify-center items-center pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[760px] xl:max-w-[820px] aspect-[16/10] max-h-[72svh] xl:max-h-[78svh] flex justify-center items-center overflow-hidden"
              style={{
                maskImage: 'radial-gradient(ellipse 60% 58% at 50% 50%, black 64%, rgba(0,0,0,0.72) 84%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 60% 58% at 50% 50%, black 64%, rgba(0,0,0,0.72) 84%, transparent 100%)',
              }}
            >
              <img
                src={slide2Image}
                alt="TeesZone Clothing Private Limited - BNI Tycoon Season 07 Awards Celebration"
                className="w-full h-full object-cover object-center filter saturate-[1.05] contrast-[1.03]"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6F4]/30 via-transparent to-[#FAF6F4]/25 pointer-events-none" />
            </motion.div>
          </div>

        </div>

        {/* =====================================================================
            2. MOBILE VIEW
            ===================================================================== */}
        <div className="flex lg:hidden flex-col items-center justify-center gap-2.5 min-[375px]:gap-3.5 text-center h-full w-full pt-20 pb-12 px-8 min-[375px]:px-9 overflow-hidden relative">

          {/* Top Block: Logos + Heading + Description */}
          <div className="flex flex-col items-center space-y-1.5 w-full shrink-0">

            {/* 1. Logos: TeesZone + Divider + (BNI Logo with text below) */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center justify-center gap-3"
            >
              <img
                src="/assets/logo/teeszone-logo.webp"
                alt="TeesZone"
                className="h-6 sm:h-7 w-auto object-contain"
                loading="eager"
              />

              <div className="w-[1px] h-7 bg-charcoal-300/80 shrink-0" aria-hidden="true" />

              <div className="flex flex-col items-center justify-center text-center">
                <img
                  src={slide2LogoImage}
                  alt="Proud BNI Member"
                  className="h-6 sm:h-7 w-auto object-contain"
                  loading="eager"
                />
                <span className="text-[9.5px] sm:text-[10.5px] font-heading font-extrabold uppercase tracking-wide text-burgundy-700 whitespace-nowrap mt-0.5 text-center">
                  {chapterLabel}
                </span>
              </div>
            </motion.div>

            {/* 2. Heading */}
            <motion.h1
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-[24px] min-[375px]:text-[26px] sm:text-3xl font-heading font-bold leading-[1.12] tracking-tight text-center max-w-[340px] sm:max-w-md mx-auto"
            >
              {slide2Heading}
            </motion.h1>

            {/* 3. Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="text-[13.5px] min-[375px]:text-[14.5px] sm:text-base text-charcoal-700 font-normal leading-relaxed max-w-xs sm:max-w-sm text-center mx-auto"
            >
              {slide2Description}
            </motion.p>
          </div>

          {/* 4. Hero Image: Enlarged with subtle soft edge */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28 }}
            className="w-full max-w-[440px] sm:max-w-[500px] h-[31svh] min-[375px]:h-[34svh] max-h-[300px] min-h-[200px] overflow-hidden shrink-0 flex items-center justify-center"
            style={{
              maskImage: 'radial-gradient(ellipse 60% 58% at 50% 50%, black 64%, rgba(0,0,0,0.72) 84%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 60% 58% at 50% 50%, black 64%, rgba(0,0,0,0.72) 84%, transparent 100%)',
            }}
          >
            <img
              src={slide2Image}
              alt="TeesZone Clothing Private Limited - BNI Tycoon Season 07 Partnership"
              className="w-full h-full object-cover object-center filter saturate-[1.05] contrast-[1.03]"
              loading="eager"
            />
          </motion.div>

          {/* 5. CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="shrink-0"
          >
            <a
              href={slide2CtaLink}
              target={slide2CtaLink.startsWith('http') ? '_blank' : undefined}
              rel={slide2CtaLink.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-1.5 min-[375px]:gap-2 px-4 min-[375px]:px-5 py-2 min-[375px]:py-2.5 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-medium text-[12.5px] min-[375px]:text-[13.5px] sm:text-sm shadow-soft transition-all active:scale-95 cursor-pointer"
            >
              <span>{slide2CtaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* 6. Other Contents (Three Standalone Feature Highlights) */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4 }}
            className="flex items-start justify-center gap-3 sm:gap-8 w-full max-w-[340px] sm:max-w-[360px] pt-1 shrink-0"
          >
            {bniFeatures.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center justify-center text-center flex-1 max-w-[105px]"
                >
                  <div className="text-burgundy-700">
                    <IconComponent className="w-5 h-5 min-[375px]:w-[22px] min-[375px]:h-[22px] stroke-[1.8]" />
                  </div>
                  <span className="text-[11px] min-[375px]:text-xs font-heading font-medium text-charcoal-900 leading-tight mt-1 whitespace-pre-line text-center">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </motion.div>

        </div>

      </div>
    </div>
  );
};

export default BNIMemberSlide;
