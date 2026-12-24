import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/common/Button';
import { MagneticButton } from '@/components/common/MagneticButton';
import { useCmsContent } from '@/hooks/useCmsContent';

interface HeroSectionProps {
  onOpenQuote?: () => void;
}

// 4 Signature Hero Value Badges - with custom uploaded icons
const heroTrustFeatures = [
  {
    id: 'fabrics',
    title: 'Premium Fabric',
    subtitle: 'Quality',
    img: '/assets/images/hero-icons/fabrics.webp',
  },
  {
    id: 'branding',
    title: 'Custom Printing',
    subtitle: '& Branding',
    img: '/assets/images/hero-icons/branding.webp',
  },
  {
    id: 'capacity',
    title: 'Bulk Apparel',
    subtitle: 'Manufacturing',
    img: '/assets/images/hero-icons/capacity.webp',
  },
  {
    id: 'delivery',
    title: 'Pan India',
    subtitle: 'Delivery',
    img: '/assets/images/hero-icons/delivery.webp',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuote }) => {
  const { getSection, getSectionList } = useCmsContent();
  const cmsHero = getSection<Record<string, unknown>>('home', 'hero');
  const heroSubheading =
    (typeof cmsHero.subheading === 'string' && cmsHero.subheading) ||
    'Every brand deserves apparel that represents its identity.';
  const heroHeading =
    (typeof cmsHero.heading === 'string' && cmsHero.heading) ||
    'Customised Apparel Manufacturing & Supply Partner';
  const heroDescription =
    (typeof cmsHero.description === 'string' && cmsHero.description) ||
    'We specialise in customised T-shirts, corporate uniforms, institutional apparel and bulk garment solutions for businesses, educational institutions, organisations, events and apparel brands.';
  const heroCtaLabel =
    (typeof cmsHero.ctaLabel === 'string' && cmsHero.ctaLabel) ||
    'Request a Corporate Uniform Quote';
  const heroSecondaryCtaLabel =
    (typeof cmsHero.secondaryCtaLabel === 'string' && cmsHero.secondaryCtaLabel) ||
    'Explore Products';
  const heroSecondaryCtaLink =
    (typeof cmsHero.secondaryCtaLink === 'string' && cmsHero.secondaryCtaLink) ||
    '/products';
  const heroImage =
    typeof cmsHero.heroImage === 'string' &&
    cmsHero.heroImage &&
    cmsHero.heroImage !== '/assets/images/home/hero-banner.webp'
      ? cmsHero.heroImage
      : '/assets/images/hero-models-cutout.webp';
  const mobileHeroImage =
    (typeof cmsHero.mobileHeroImage === 'string' && cmsHero.mobileHeroImage) ||
    '/assets/images/hero-models-mobile.webp';
  const factoryImage =
    (typeof cmsHero.factoryImage === 'string' && cmsHero.factoryImage) ||
    '/assets/images/hero-factory-clean.webp';
  const cmsBadges = getSectionList<{ title: string; subtitle: string }>(
    'home',
    'hero',
    'trustBadges',
    []
  );
  const activeTrustFeatures = heroTrustFeatures.map((item, idx) => ({
    ...item,
    title: cmsBadges[idx]?.title || item.title,
    subtitle: cmsBadges[idx]?.subtitle || item.subtitle,
  }));
  return (
    <section className="relative w-full overflow-hidden bg-[#FAF6F4]">
      {/* =========================================================================
          DESKTOP HERO VIEW (md:flex, hidden on mobile)
          - Warm luxury cream background styling with flowing organic backdrop curves
          - Transparent navbar friendly: Starts with 72px clearance, nothing behind navbar
          - Fits within desktop viewport height (max-h-[760px])
          - All 5 workers' "YOUR LOGO HERE" text 100% visible, NOT hidden by the building
          - "One Brand Every Sector" text positioned in cross angle (-13deg)
          ========================================================================= */}
      <div className="hidden md:flex relative w-full min-h-[580px] md:h-[calc(100vh)] md:min-h-[600px] lg:max-h-[800px] pt-[72px] sm:pt-[76px] lg:pt-[80px] items-center overflow-hidden bg-[#FAF6F4]">

        {/* =====================================================================
            1. CINEMATIC BACKGROUND THEME (Warm Cream Base, Organic Curves & Ambient Radiance)
            ===================================================================== */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden bg-[#FAF6F4]">
          {/* Warm Cream Base with Layered Curves & Ambient Radiance */}
          <div className="w-full h-full bg-[#FAF6F4] relative">
            {/* Soft Cream to Warm Amber Gradient Glow behind text and collage */}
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
                fill="url(#creamOrganicBackdrop)"
                opacity="0.85"
              />
              <path
                d="M680,0 C820,180 720,380 790,560 C840,680 940,740 1060,800 L1440,800 L1440,0 Z"
                fill="url(#creamLayerBackdrop)"
                opacity="0.55"
              />
              <defs>
                <linearGradient id="creamOrganicBackdrop" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F5ECE1" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#FAF4EB" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#F0E5D6" stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="creamLayerBackdrop" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFF7EE" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#F5ECE1" stopOpacity="0.45" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Decorative Royal Burgundy Satin Fabric Wave at Top Right Corner */}
          <svg
            viewBox="0 0 800 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute top-0 right-0 w-[55%] h-[55%] object-cover"
            preserveAspectRatio="none"
          >
            <path
              d="M320,0 C480,90 600,60 800,190 L800,0 Z"
              fill="url(#desktopSatinWave)"
            />
            <path
              d="M440,0 C560,110 680,85 800,240 L800,0 Z"
              fill="#800020"
              fillOpacity="0.18"
            />
            <defs>
              <linearGradient id="desktopSatinWave" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#580819" stopOpacity="0.9" />
                <stop offset="40%" stopColor="#7A1027" stopOpacity="0.75" />
                <stop offset="80%" stopColor="#9C1E3A" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#580819" stopOpacity="0.05" />
              </linearGradient>
            </defs>
          </svg>

          {/* "Your Brand. Our Expertise." Cursive Script - Positioned in upper-right area above hero image in exactly TWO balanced lines */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute top-[75px] md:top-[80px] lg:top-[88px] xl:top-[98px] right-[4%] sm:right-[5%] lg:right-[6%] xl:right-[8%] pointer-events-none select-none z-25"
          >
            <div className="transform -rotate-[8deg] text-center flex flex-col items-center">
              <span className="block font-['Brush_Script_MT',_'Dancing_Script',_cursive] italic text-xl md:text-2xl lg:text-[26px] xl:text-[30px] text-[#580819] leading-tight tracking-wide drop-shadow-xs whitespace-nowrap">
                Your Brand.
              </span>
              <span className="block font-['Brush_Script_MT',_'Dancing_Script',_cursive] italic text-xl md:text-2xl lg:text-[26px] xl:text-[30px] text-[#580819] leading-tight tracking-wide drop-shadow-xs whitespace-nowrap pl-5 lg:pl-7">
                Our Expertise.
              </span>
            </div>
          </motion.div>
        </div>

        {/* =====================================================================
            2. MAIN CONTENT WRAPPER: Left Typography & Right Layered Composition
            - max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 aligns straight in line with Navbar TeesZone Logo
            ===================================================================== */}
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex items-center justify-between">
          <div className="flex items-center justify-between gap-6 lg:gap-10 w-full h-full">

            {/* Left Content Column: Enlarged font sizes with exact weight & color preservation */}
            <div className="w-[56%] lg:w-[53%] xl:w-[51%] shrink-0 space-y-4 lg:space-y-5 z-20">

              {/* Standardized Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <div className="inline-flex items-center gap-2 sm:gap-2.5">
                  <span className="w-4 sm:w-5 h-[1.5px] bg-burgundy-700 rounded-full inline-block shrink-0" />
                  <span className="text-xs md:text-[11px] lg:text-[12px] xl:text-[13px] font-heading font-extrabold uppercase tracking-[0.12em] text-burgundy-700 block md:whitespace-nowrap">
                    {heroSubheading}
                  </span>
                  <span className="w-4 sm:w-5 h-[1.5px] bg-burgundy-700 rounded-full inline-block shrink-0" />
                </div>
              </motion.div>

              {/* Main Headline: Responsive sizing across tablets and desktop viewports */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              >
                <h1 className="text-3xl md:text-[36px] lg:text-[45px] xl:text-[52px] font-heading font-bold text-charcoal-900 leading-[1.12] tracking-tight">
                  {typeof cmsHero.heading === 'string' && cmsHero.heading ? (
                    <span>{heroHeading}</span>
                  ) : (
                    <>
                      <span className="block">Customised Apparel</span>
                      <span className="text-burgundy-700 block">Manufacturing &amp; Supply Partner</span>
                    </>
                  )}
                </h1>
              </motion.div>

              {/* Description Paragraph: Responsive sizing */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              >
                <p className="text-base md:text-[16.5px] lg:text-[18.5px] xl:text-[19.5px] text-charcoal-700 leading-relaxed font-normal max-w-xl">
                  {heroDescription}
                </p>
              </motion.div>

              {/* Dual CTA Action Buttons - Horizontally Aligned in the Same Row */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
                className="flex flex-row items-center gap-3 lg:gap-4 pt-1 flex-nowrap"
              >
                <MagneticButton>
                  <Button
                    variant="primary"
                    size="md"
                    withArrow
                    onClick={onOpenQuote}
                    to={!onOpenQuote ? (typeof cmsHero.ctaLink === 'string' && cmsHero.ctaLink) || '/contact?mode=quote' : undefined}
                    className="rounded-full shadow-soft hover:shadow-soft-lg text-sm md:text-[14.5px] lg:text-[16px] py-2.5 md:py-3 px-5 md:px-6 lg:px-7 bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium transition-all whitespace-nowrap inline-flex items-center justify-center border-2 border-transparent"
                  >
                    {heroCtaLabel}
                  </Button>
                </MagneticButton>

                <MagneticButton>
                  <Button
                    variant="outline"
                    size="md"
                    to="/products"
                    withArrow
                    className="rounded-full bg-white hover:bg-burgundy-50 border-2 border-burgundy-700 text-burgundy-700 hover:!text-burgundy-900 hover:border-burgundy-800 text-sm md:text-[14.5px] lg:text-[16px] py-2.5 md:py-3 px-5 md:px-6 lg:px-7 transition-all duration-200 font-semibold shadow-2xs whitespace-nowrap inline-flex items-center justify-center"
                  >
                    Explore Products
                  </Button>
                </MagneticButton>
              </motion.div>

              {/* 4 Trust Features in 1 Single Horizontal Row (4 Columns) with compact icons & balanced spacing */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
                className="pt-2 md:pt-3 lg:pt-4"
              >
                <div className="flex items-start gap-3 md:gap-4 lg:gap-8 xl:gap-12">
                  {heroTrustFeatures.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col items-center text-center group cursor-default transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      {/* Compact custom icon with transparent background */}
                      <div className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 mb-1 flex items-center justify-center shrink-0">
                        <img
                          src={item.img}
                          alt={item.title}
                          className="w-full h-full object-contain"
                          loading="eager"
                        />
                      </div>
                      {/* 2-line title and subtitle */}
                      <div className="text-center leading-tight">
                        <span className="text-xs md:text-[13px] lg:text-[14.5px] xl:text-[15.5px] font-heading font-medium text-charcoal-900 block whitespace-nowrap">
                          {item.title}
                        </span>
                        <span className="text-[11px] md:text-xs lg:text-[13px] font-heading font-medium text-burgundy-700 block whitespace-nowrap">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column: Layered Workforce & Factory Building with Full Chest Logos Visible */}
            <div className="w-[52%] lg:w-[54%] xl:w-[55%] h-full relative flex items-end justify-end select-none pointer-events-none">

              {/* Layer 1: Workers (Heads below navbar, full chest "YOUR LOGO HERE" text completely visible) */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                className="absolute top-[80px] lg:top-[90px] right-0 w-[94%] xl:w-[96%] z-10"
              >
                <picture className="w-full block">
                  <source type="image/webp" srcSet={heroImage} />
                  <img loading="eager" decoding="async" src={heroImage}
                    alt="TeesZone custom apparel models with visible brand logos"
                    className="w-full h-auto max-h-[460px] lg:max-h-[500px] xl:max-h-[530px] object-contain object-right-top"
                  />
                </picture>
              </motion.div>

              {/* Layer 2: TEESZONE Factory Building (Positioned at bottom floor, strictly below all chest logos) */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                className="relative z-20 w-[82%] lg:w-[80%] xl:w-[78%] mb-1 lg:mb-2 mr-0"
              >
                <picture className="w-full block">
                  <source type="image/webp" srcSet={factoryImage} />
                  <img loading="eager" decoding="async" src={factoryImage}
                    alt="TeesZone Tiruppur factory showroom and delivery fleet"
                    className="w-full h-auto object-contain object-right-bottom drop-shadow-md"
                  />
                </picture>
              </motion.div>

            </div>

          </div>
        </div>
      </div>

      {/* =========================================================================
          MOBILE HERO VIEW (Fits cleanly within 100svh mobile viewport height)
          ========================================================================= */}
      <div className="md:hidden flex flex-col justify-between min-h-[100svh] w-full bg-[#FAF6F4] pt-14 xs:pt-16 sm:pt-20 pb-2">

        {/* Top Text Content Area - Centered on mobile */}
        <div className="px-3 xs:px-4 pt-1 pb-1 space-y-1.5 xs:space-y-2 bg-transparent text-center">
          <div className="inline-flex items-center justify-center gap-2 mx-auto">
            <span className="w-3.5 h-[1.5px] bg-burgundy-700 rounded-full inline-block" />
            <span className="text-[11.5px] xs:text-[12.5px] sm:text-sm font-heading font-extrabold uppercase tracking-widest text-burgundy-700 block">
              {heroSubheading}
            </span>
            <span className="w-3.5 h-[1.5px] bg-burgundy-700 rounded-full inline-block" />
          </div>

          <h1 className="text-[24px] xs:text-[26px] sm:text-3xl font-heading font-bold text-charcoal-900 leading-[1.14] tracking-tight">
            {typeof cmsHero.heading === 'string' && cmsHero.heading ? (
              <span>{heroHeading}</span>
            ) : (
              <>
                <span className="block">Customised Apparel</span>
                <span className="text-burgundy-700 block">Manufacturing &amp; Supply Partner</span>
              </>
            )}
          </h1>

          <p className="text-[13.5px] xs:text-[14.5px] sm:text-base text-charcoal-700 leading-snug font-normal max-w-md mx-auto">
            {heroDescription}
          </p>

          {/* Dual Action Buttons Centered Side-by-Side on Same Line */}
          <div className="flex items-center justify-center gap-2 xs:gap-2.5 pt-0.5 flex-wrap">
            <Button
              variant="primary"
              size="sm"
              withArrow
              onClick={onOpenQuote}
              to={!onOpenQuote ? (typeof cmsHero.ctaLink === 'string' && cmsHero.ctaLink) || '/contact?mode=quote' : undefined}
              className="rounded-full shadow-soft text-[13px] xs:text-[13.5px] sm:text-sm py-2 px-3.5 xs:px-4 sm:px-5 bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium whitespace-nowrap inline-flex items-center justify-center border-2 border-transparent"
            >
              {heroCtaLabel}
            </Button>

            <Button
              variant="outline"
              size="sm"
              to={heroSecondaryCtaLink}
              withArrow
              className="rounded-full bg-white hover:bg-burgundy-50 border-2 border-burgundy-700 text-burgundy-700 hover:!text-burgundy-900 text-[13px] xs:text-[13.5px] sm:text-sm py-2 px-3.5 xs:px-4 sm:px-5 font-semibold whitespace-nowrap inline-flex items-center justify-center"
            >
              {heroSecondaryCtaLabel}
            </Button>
          </div>
        </div>

        {/* Decorative Cursive Statement - Center-aligned ABOVE hero image */}
        <div className="w-full flex justify-center text-center px-4 pt-1 pb-1 z-30 pointer-events-none select-none">
          <div className="transform -rotate-[3deg] text-center">
            <p className="font-['Brush_Script_MT',_'Dancing_Script',_cursive] italic text-lg xs:text-xl sm:text-2xl text-[#580819] leading-tight drop-shadow-xs font-semibold">
              <span className="inline-block">Your Brand.</span>{' '}
              <span className="inline-block">Our Expertise.</span>
            </p>
          </div>
        </div>

        {/* Mobile Collage: Enlarged workforce & showroom building utilizing available screen width */}
        <div className="relative w-full overflow-hidden bg-transparent px-2 pt-0 pb-0 flex flex-col items-center">
          <div className="relative w-full max-w-[400px] xs:max-w-[430px] sm:max-w-[480px] flex flex-col items-center justify-end px-1">
            {/* Layer 1: Workers (Noticeably enlarged, visually prominent) */}
            <div className="relative z-10 w-[84%] xs:w-[82%] sm:w-[80%] -mb-8 xs:-mb-10 sm:-mb-12 flex justify-center">
              <picture className="w-full block">
                <source type="image/webp" srcSet={mobileHeroImage} />
                <img
                  src={mobileHeroImage}
                  alt="TeesZone workforce models with custom branded apparel"
                  className="w-full h-auto max-h-[160px] xs:max-h-[185px] sm:max-h-[225px] object-contain object-bottom drop-shadow-md"
                  loading="eager"
                />
              </picture>
            </div>

            {/* Layer 2: TEESZONE Factory Showroom Building (Clean base, balanced width) */}
            <div className="relative z-20 w-[96%] xs:w-[94%] sm:w-[92%] max-w-[370px] xs:max-w-[410px] sm:max-w-[450px]">
              <picture className="w-full block">
                <source type="image/webp" srcSet={factoryImage} />
                <img
                  src={factoryImage}
                  alt="TeesZone Tiruppur factory showroom and delivery fleet"
                  className="w-full h-auto object-contain object-bottom drop-shadow-lg"
                  loading="eager"
                />
              </picture>
            </div>
          </div>
        </div>

        {/* Mobile 4 Trust Badges in a 4-Column Row (fully visible inside 100svh) */}
        <div className="w-full bg-[#FAF6F4] py-2 px-1 xs:px-3">
          <div className="flex items-start justify-around gap-1 xs:gap-2 sm:gap-4 max-w-md mx-auto">
            {heroTrustFeatures.map((item) => (
              <div key={item.id} className="flex flex-col items-center text-center gap-0.5 xs:gap-1 flex-1 min-w-0">
                {/* Custom compact icon — transparent, no circle */}
                <div className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 flex items-center justify-center mx-auto mb-0.5 shrink-0">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-contain"
                    loading="eager"
                  />
                </div>
                <div className="text-center leading-tight w-full">
                  <span className="text-[11px] xs:text-[11.5px] sm:text-xs font-heading font-medium text-charcoal-900 block truncate">
                    {item.title}
                  </span>
                  <span className="text-[10px] xs:text-[11px] sm:text-xs font-heading font-medium text-burgundy-700 block truncate">
                    {item.subtitle}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
