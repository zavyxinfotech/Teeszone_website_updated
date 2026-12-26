import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FabricWave3D } from './FabricWave3D';
import { BNIMemberSlide } from './BNIMemberSlide';
import { PartnershipSlide, featureHighlights } from './PartnershipSlide';
import { preloadImage } from '@/utils/mediaPreload';
import { useCmsContent } from '@/hooks/useCmsContent';

interface AboutHeroProps {
  onOpenQuote?: () => void;
}

export const AboutHero: React.FC<AboutHeroProps> = ({ onOpenQuote }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { getSectionText } = useCmsContent();

  const slide3Heading = getSectionText(
    'about',
    'hero',
    'slide3Heading',
    'Your Trusted Partner in Custom Branded Apparel Solutions'
  );
  const slide3Description = getSectionText(
    'about',
    'hero',
    'slide3Description',
    'TeesZone Clothing Private Limited manufactures custom corporate polo T-shirts, uniforms, and branded apparel—guiding businesses from fabric selection to bulk delivery from Texvalley, Erode.'
  );
  const slide3CtaLabel = getSectionText('about', 'hero', 'slide3CtaLabel', 'Know More About Us');
  const slide3CtaLink = getSectionText('about', 'hero', 'slide3CtaLink', '#our-story');
  const slide3Image = getSectionText(
    'about',
    'hero',
    'slide3Image',
    'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/about-hero-reception-showcase.webp'
  );
  const slide1Image = getSectionText(
    'about',
    'hero',
    'slide1Image',
    'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/event-partnership-stage.webp'
  );
  const slide2Image = getSectionText(
    'about',
    'hero',
    'slide2Image',
    'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/bni-team-award.webp'
  );
  const slide2LogoImage = getSectionText(
    'about',
    'hero',
    'slide2LogoImage',
    'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/bni-proud-member-logo.webp'
  );

  // Carousel State (0 = Crafting Custom Apparel / Partnerships, 1 = BNI Tycoon Erode, 2 = Apparel Solutions / Polo)
  const [currentSlide, setCurrentSlide] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('slide') === 'bni' || params.get('slide') === '1') {
        return 1;
      }
      if (params.get('slide') === 'apparel' || params.get('slide') === '2') {
        return 2;
      }
      if (params.get('slide') === 'partnerships' || params.get('slide') === 'partnership' || params.get('slide') === '0') {
        return 0;
      }
    }
    return 0;
  });
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const resumeTimerRef = useRef<number | null>(null);
  const totalSlides = 3;

  const pauseTemporarily = useCallback(() => {
    setIsPaused(true);
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    pauseTemporarily();
  }, [totalSlides, pauseTemporarily]);

  const goToSlide = (idx: number) => {
    setDirection(idx > currentSlide ? 1 : -1);
    setCurrentSlide(idx);
    pauseTemporarily();
  };

  // Preload all carousel slide images on mount to prevent slide-switch flickering
  useEffect(() => {
    preloadImage(slide1Image);
    preloadImage(slide2Image);
    preloadImage(slide3Image);
    preloadImage(slide2LogoImage);
  }, [slide1Image, slide2Image, slide3Image, slide2LogoImage]);

  // Autoplay timer (3s cycle, pauses on user hover or touch interaction)
  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => {
      nextSlide();
    }, 3000);
    return () => window.clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Scroll Progress binding
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const handleScrollToStory = (e: React.MouseEvent) => {
    e.preventDefault();
    const storySection = document.getElementById('our-story');
    if (storySection) {
      storySection.scrollIntoView({ behavior: 'smooth' });
    } else if (onOpenQuote) {
      onOpenQuote();
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? 32 : -32,
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.985,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    exit: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? -28 : 28,
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.99,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <section
      ref={heroRef}
      id="about-hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={pauseTemporarily}
      className="relative w-full min-h-[100svh] lg:h-[100svh] lg:max-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#FAF6F4] select-none"
      aria-label="TeesZone About Us - Branded Apparel Solutions & BNI Tycoon Erode"
    >
      {/* =========================================================================
          BACKGROUND: LUXURIOUS CREAM SILK DRAPERY & STUDIO LIGHTING
          ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
        <div
          className="absolute -top-32 left-1/3 w-[700px] h-[700px] rounded-full bg-radial from-white via-[#FFF9F6]/80 to-transparent blur-3xl opacity-85"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/4 right-0 w-[650px] h-[650px] rounded-full bg-radial from-white via-[#FCF2EE]/70 to-transparent blur-3xl opacity-80"
          aria-hidden="true"
        />

        <svg
          viewBox="0 0 1440 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute top-0 left-0 w-full h-[600px] opacity-45 pointer-events-none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="silkDrapeGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#F7ECE7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#EFE1D9" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="silkDrapeGrad2" x1="0%" y1="0%" x2="100%" y2="80%">
              <stop offset="0%" stopColor="#F9EFEA" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#EFE3DC" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#EAE0D9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 C380,80 620,240 850,300 C1080,360 1320,180 1440,220 L1440,0 L0,0 Z"
            fill="url(#silkDrapeGrad1)"
          />
          <path
            d="M0,40 C420,160 780,280 1100,260 C1280,250 1380,180 1440,160 L1440,0 L0,0 Z"
            fill="url(#silkDrapeGrad2)"
          />
        </svg>

        {/* Decorative Royal Burgundy Satin Fabric Wave at Top Right Corner (Desktop ONLY - Hidden on Mobile) */}
        <svg
          viewBox="0 0 800 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute top-0 right-0 w-[55%] h-[55%] object-cover hidden md:block pointer-events-none select-none z-10"
          preserveAspectRatio="none"
        >
          <path
            d="M320,0 C480,90 600,60 800,190 L800,0 Z"
            fill="url(#desktopSatinWaveAbout)"
          />
          <path
            d="M440,0 C560,110 680,85 800,240 L800,0 Z"
            fill="#800020"
            fillOpacity="0.18"
          />
          <defs>
            <linearGradient id="desktopSatinWaveAbout" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#580819" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#7A1027" stopOpacity="0.75" />
              <stop offset="80%" stopColor="#9C1E3A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#580819" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* =========================================================================
          CAROUSEL SLIDES CONTAINER
          ========================================================================= */}
      <div className="relative w-full flex-1 flex flex-col justify-center min-h-0 z-10">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          {currentSlide === 0 ? (
            /* ===================================================================
               SLIDE 1: CRAFTING CUSTOM APPAREL WITH TRUST, QUALITY & PARTNERSHIPS
               =================================================================== */
            <motion.div
              key="slide-partnership"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full h-full flex flex-col justify-center"
            >
              <PartnershipSlide
                onScrollToStory={handleScrollToStory}
                onOpenQuote={onOpenQuote}
              />
            </motion.div>
          ) : currentSlide === 1 ? (
            /* ===================================================================
               SLIDE 2: TEESZONE IS A PROUD MEMBER OF BNI TYCOON ERODE
               =================================================================== */
            <motion.div
              key="slide-bni"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full h-full flex flex-col justify-center"
            >
              <BNIMemberSlide
                onScrollToStory={handleScrollToStory}
                onOpenQuote={onOpenQuote}
              />
            </motion.div>
          ) : (
            /* ===================================================================
               SLIDE 3: YOUR TRUSTED PARTNER IN BRANDED APPAREL SOLUTIONS
               =================================================================== */
            <motion.div
              key="slide-apparel"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full h-full flex flex-col justify-center"
            >
              {/* CONTENT CONTAINER - max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 aligns straight with Navbar logo */}
              <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center pt-0 lg:pt-24 xl:pt-28 pb-0 lg:pb-16 h-full">
                {/* 1. DESKTOP VIEW: Balanced 2-column grid with generous space for left content & right image */}
                <div className="hidden lg:grid lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
                  <div className="lg:col-span-6 space-y-4 xl:space-y-5 text-left">
                    <motion.h1
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                      className="text-4xl sm:text-5xl lg:text-[44px] xl:text-[50px] font-heading font-bold text-charcoal-900 leading-[1.1] tracking-tight"
                    >
                      {slide3Heading}
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.75, delay: 0.25, ease: 'easeOut' }}
                      className="text-base sm:text-lg xl:text-[18.5px] text-charcoal-700 leading-relaxed font-normal max-w-xl"
                    >
                      {slide3Description}
                    </motion.p>

                    {/* 3 Options with Professional Outline Icons */}
                    <motion.div
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.75, delay: 0.35, ease: 'easeOut' }}
                      className="grid grid-cols-3 gap-6 sm:gap-8 pt-1 pb-1 max-w-lg"
                    >
                      {featureHighlights.map((feat) => {
                        const IconComp = feat.icon;
                        return (
                          <div key={feat.id} className="flex flex-col items-center text-center">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 text-burgundy-700 flex items-center justify-center transition-transform hover:scale-110 duration-200">
                              <IconComp className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.8]" />
                            </div>
                            <span className="text-xs sm:text-sm lg:text-[15px] font-heading font-medium text-charcoal-900 leading-snug mt-1.5 whitespace-pre-line text-center">
                              {feat.title}
                            </span>
                          </div>
                        );
                      })}
                    </motion.div>

                    {/* CTA Button */}
                    <motion.div
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
                      className="pt-2"
                    >
                      <a
                        href={slide3CtaLink}
                        onClick={slide3CtaLink === '#our-story' ? handleScrollToStory : undefined}
                        className="inline-flex items-center gap-3 px-8 py-3.5 xl:px-9 xl:py-4 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-medium text-base sm:text-lg shadow-soft hover:shadow-soft-lg transition-all duration-300 group cursor-pointer"
                      >
                        <span>{slide3CtaLabel}</span>
                        <ArrowRight className="w-4 h-4 xl:w-5 xl:h-5 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    </motion.div>
                  </div>

                  {/* DESKTOP VISUAL: TeesZone Reception & Branded Apparel Showcase */}
                  <div className="lg:col-span-6 flex items-center justify-center pointer-events-none">
                    <div className="relative w-full max-w-[660px] xl:max-w-[740px] aspect-[16/9] rounded-3xl overflow-hidden shadow-[0_16px_40px_rgba(70,0,20,0.14)] border border-burgundy-100/50">
                      <img
                        src={slide3Image}
                        alt="TeesZone Reception and Custom Branded Apparel Showcase"
                        className="w-full h-full object-cover object-center"
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. MOBILE VIEW */}
                <div className="flex lg:hidden flex-col items-center justify-center gap-2.5 min-[375px]:gap-3.5 text-center h-full w-full pt-20 pb-12 px-8 min-[375px]:px-9 overflow-hidden relative">

                  {/* Top Block: Heading + Description */}
                  <div className="flex flex-col items-center space-y-1.5 w-full shrink-0">
                    <motion.h1
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.15 }}
                      className="text-[24px] min-[375px]:text-[26px] sm:text-3xl font-heading font-bold text-charcoal-900 leading-[1.12] tracking-tight text-center max-w-[340px] sm:max-w-md mx-auto"
                    >
                      {slide3Heading}
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.22 }}
                      className="text-[13.5px] min-[375px]:text-[14.5px] sm:text-base text-charcoal-700 font-normal leading-relaxed max-w-sm text-center mx-auto"
                    >
                      {slide3Description}
                    </motion.p>
                  </div>

                  {/* Hero Image: TeesZone Reception & Branded Apparel Showcase */}
                  <motion.div
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.28 }}
                    className="w-full max-w-[420px] sm:max-w-[480px] aspect-[16/9] rounded-2xl overflow-hidden shadow-[0_10px_24px_rgba(70,0,20,0.12)] border border-burgundy-100/50 shrink-0 flex items-center justify-center"
                  >
                    <img
                      src={slide3Image}
                      alt="TeesZone Reception and Custom Branded Apparel Showcase"
                      className="w-full h-full object-cover object-center"
                      loading="eager"
                      decoding="async"
                    />
                  </motion.div>

                  {/* CTA Button */}
                  <motion.div
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.34 }}
                    className="shrink-0"
                  >
                    <a
                      href={slide3CtaLink}
                      onClick={slide3CtaLink === '#our-story' ? handleScrollToStory : undefined}
                      className="inline-flex items-center gap-2 px-5 py-2 min-[375px]:px-6 min-[375px]:py-2.5 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-medium text-[13px] min-[375px]:text-sm shadow-soft transition-all active:scale-95 cursor-pointer"
                    >
                      <span>{slide3CtaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </motion.div>

                  {/* 3 Options with Professional Outline Icons */}
                  <motion.div
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.4 }}
                    className="flex items-start justify-center gap-3 sm:gap-8 w-full max-w-[340px] sm:max-w-[360px] pt-1 shrink-0"
                  >
                    {featureHighlights.map((item) => {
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* =========================================================================
          CAROUSEL CONTROLS: ELEGANT SLENDER NAVIGATION ARROWS & BOTTOM PILL INDICATORS
          ========================================================================= */}
      {/* Left Navigation Arrow */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-0.5 sm:left-1.5 xl:left-2 top-[52%] sm:top-1/2 -translate-y-1/2 z-30 p-1 sm:p-1.5 text-[#80011F] hover:text-[#570018] flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer group"
      >
        <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 xl:w-8 xl:h-8 stroke-[1.3] transition-transform group-hover:-translate-x-1" />
      </button>

      {/* Right Navigation Arrow */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-0.5 sm:right-1.5 xl:right-2 top-[52%] sm:top-1/2 -translate-y-1/2 z-30 p-1 sm:p-1.5 text-[#80011F] hover:text-[#570018] flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer group"
      >
        <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 xl:w-8 xl:h-8 stroke-[1.3] transition-transform group-hover:translate-x-1" />
      </button>

      {/* Bottom Center Carousel Indicators */}
      <div className="absolute bottom-3 xs:bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => goToSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${currentSlide === idx
              ? 'w-6 xs:w-7 sm:w-8 h-1.5 xs:h-2 sm:h-2.5 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.35)]'
              : 'w-1.5 xs:w-2 sm:w-2.5 h-1.5 xs:h-2 sm:h-2.5 bg-white/50 hover:bg-white/80'
              }`}
          />
        ))}
      </div>

      {/* 3. BOTTOM 3D FABRIC WAVE */}
      <FabricWave3D scrollYProgress={scrollYProgress} />
    </section>
  );
};

export default AboutHero;
