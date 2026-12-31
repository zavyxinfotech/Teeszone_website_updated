import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useCmsContent } from '@/hooks/useCmsContent';

export const GalleryHeroCinematic: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { getSectionText } = useCmsContent();
  const eyebrow = getSectionText('gallery', 'gallery_hero', 'eyebrow', 'OUR PRODUCTION FACILITY');
  const heading = getSectionText('gallery', 'gallery_hero', 'heading', '');
  const description = getSectionText(
    'gallery',
    'gallery_hero',
    'description',
    'Explore our customised corporate polo T-shirts, corporate uniforms, branding techniques and bulk apparel projects tailored for businesses and institutions across India.'
  );
  const heroImage = getSectionText(
    'gallery',
    'gallery_hero',
    'heroImage',
    'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/gallery-hero-desktop.webp'
  );
  const mobileHeroImage = getSectionText(
    'gallery',
    'gallery_hero',
    'mobileHeroImage',
    'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/gallery-hero-mobile.webp'
  );
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Background subtle parallax scale and shift
  const bgScale = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [1, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0%', '0%'] : ['0%', '15%']);
  const contentY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0%', '0%'] : ['0%', '-12%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      className="sticky top-0 min-h-[580px] h-screen w-full overflow-hidden bg-[#FAF6F4] text-charcoal-900 flex flex-col justify-between pt-20 xs:pt-24 sm:pt-28 lg:pt-32 pb-6 sm:pb-10 px-4 sm:px-6 lg:px-8 select-none z-10"
      aria-label="Cinematic Gallery Hero"
    >
      {/* =========================================================================
          BACKGROUND THEME (Warm Cream Base, Organic Curves & Subtle Ambient Facility)
          ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden bg-[#FAF6F4]">
        {/* Soft Cream to Warm Amber Gradient Glow */}
        <div className="absolute top-0 right-0 w-[65%] h-full bg-gradient-to-l from-[#F5ECE1]/90 via-[#FAF4EB]/60 to-transparent pointer-events-none" />
        <div className="absolute -top-24 left-1/4 w-[550px] h-[550px] bg-[#FFF2DE]/50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/3 w-[600px] h-[450px] bg-[#FCECEF]/45 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-[450px] h-[450px] bg-[#FAF1E6]/70 rounded-full blur-2xl pointer-events-none" />

        {/* Elegant Organic Cream Wave Ribbons in the background */}
        <svg
          viewBox="0 0 1440 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          preserveAspectRatio="none"
        >
          <path
            d="M560,0 C700,160 840,220 980,120 C1120,20 1280,140 1440,80 L1440,800 L420,800 C480,680 520,520 460,380 C400,240 450,90 560,0 Z"
            fill="url(#creamOrganicBackdropGallery)"
            opacity="0.85"
          />
          <defs>
            <linearGradient id="creamOrganicBackdropGallery" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5ECE1" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#FAF4EB" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#F0E5D6" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Responsive Facility Photograph Layer */}
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="absolute inset-0 w-full h-full pointer-events-none will-change-transform z-0 opacity-25"
        >
          <picture className="block w-full h-full">
            {mobileHeroImage && (
              <source media="(max-width: 767px)" srcSet={mobileHeroImage} />
            )}
            <img
              src={heroImage}
              alt="TeesZone Tiruppur Facility"
              className="w-full h-full object-cover object-center"
              loading="eager"
              decoding="async"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6F4]/65 via-[#FAF6F4]/55 to-[#FAF6F4]/70" />
        </motion.div>

        {/* Decorative Royal Burgundy Satin Fabric Wave at Top Right Corner (Desktop ONLY - Hidden on Mobile) */}
        <svg
          viewBox="0 0 800 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute top-0 right-0 w-[55%] h-[55%] object-cover hidden md:block pointer-events-none select-none z-[5]"
          preserveAspectRatio="none"
        >
          <path
            d="M320,0 C480,90 600,60 800,190 L800,0 Z"
            fill="url(#desktopSatinWaveGallery)"
          />
          <path
            d="M440,0 C560,110 680,85 800,240 L800,0 Z"
            fill="#800020"
            fillOpacity="0.18"
          />
          <defs>
            <linearGradient id="desktopSatinWaveGallery" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#580819" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#7A1027" stopOpacity="0.75" />
              <stop offset="80%" stopColor="#9C1E3A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#580819" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Central Hero Content matching Home Page Typography */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 max-w-4xl mx-auto text-center my-auto w-full px-2"
      >
        {/* Eyebrow Label matching Home Page */}
        <div>
          <span className="text-sm sm:text-base font-heading font-semibold uppercase tracking-wider text-burgundy-700 block mb-2 sm:mb-3">
            {eyebrow}
          </span>
        </div>

        {/* Main Headline matching Home Page */}
        <h1 className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] font-heading font-bold text-charcoal-900 leading-[1.08] tracking-tight">
          {heading || (
            <>
              Our Production Facility &amp;{' '}
              <span className="text-burgundy-700">Apparel Gallery</span>
            </>
          )}
        </h1>

        {/* Description matching Home Page */}
        <p className="mt-4 sm:mt-5 text-lg sm:text-xl lg:text-[20px] text-charcoal-700 max-w-2xl mx-auto leading-relaxed font-normal">
          {description}
        </p>

        {/* Quick Capabilities Bar - Aligned Category Navigation */}
        <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 max-w-3xl mx-auto">
          {[
            { label: 'Corporate Polos', to: '/category/corporate' },
            { label: 'Uniforms', to: '/products' },
            { label: 'Bulk Orders', to: '/category/blank' },
            { label: 'Quality Checks', to: '#capabilities' },
          ].map((item) =>
            item.to.startsWith('#') ? (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  const target = document.getElementById('capabilities-section');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                  else window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' });
                }}
                className="flex items-center justify-center bg-white/80 backdrop-blur-md rounded-2xl px-3.5 py-3 sm:px-4 sm:py-3.5 text-center border border-burgundy-700/15 shadow-xs transition-all duration-200 hover:bg-white hover:border-burgundy-700/35 hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="block text-xs sm:text-sm font-heading font-semibold text-burgundy-700">
                  {item.label}
                </span>
              </button>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className="flex items-center justify-center bg-white/80 backdrop-blur-md rounded-2xl px-3.5 py-3 sm:px-4 sm:py-3.5 text-center border border-burgundy-700/15 shadow-xs transition-all duration-200 hover:bg-white hover:border-burgundy-700/35 hover:-translate-y-0.5"
              >
                <span className="block text-xs sm:text-sm font-heading font-semibold text-burgundy-700">
                  {item.label}
                </span>
              </Link>
            )
          )}
        </div>
      </motion.div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 flex flex-col items-center justify-center text-charcoal-600 hover:text-burgundy-700 transition-colors cursor-pointer pt-2"
        onClick={() => {
          window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' });
        }}
      >
        <span className="text-xs sm:text-sm tracking-widest uppercase font-semibold text-charcoal-700 font-heading">
          Scroll to Explore
        </span>
        <ChevronDown className="w-4 h-4 text-burgundy-700 mt-0.5" />
      </motion.div>
    </section>
  );
};

export default GalleryHeroCinematic;
