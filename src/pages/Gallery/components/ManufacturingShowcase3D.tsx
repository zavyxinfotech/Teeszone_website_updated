import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Layers,
  Palette,
  PenTool,
  Printer,
  Shirt,
  SlidersHorizontal,
} from 'lucide-react';
import { useCmsContent } from '@/hooks/useCmsContent';

interface CapabilityStage {
  id: string;
  number: string;
  name: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CAPABILITY_STAGES: CapabilityStage[] = [
  {
    id: 'custom-garment-colours',
    number: '01',
    name: 'Custom Garment Colours',
    title: 'Custom Garment Colours',
    description: "Select garment colours to complement your organisation's brand identity.",
    image: '/assets/images/gallery/manufacturing-stitching.webp',
    alt: 'Custom garment colour selection for branded apparel',
    icon: Palette,
  },
  {
    id: 'logo-printing',
    number: '02',
    name: 'Logo Printing',
    title: 'Logo Printing',
    description: 'Custom logo printing to showcase your brand across apparel.',
    image: '/assets/images/gallery/manufacturing-screen-printing.webp',
    alt: 'Custom logo printing on apparel',
    icon: Printer,
  },
  {
    id: 'embroidery',
    number: '03',
    name: 'Embroidery',
    title: 'Embroidery',
    description: 'Detailed embroidered branding for a refined and professional finish.',
    image: '/assets/images/gallery/manufacturing-stitching.webp',
    alt: 'Detailed embroidered branding on polo shirts',
    icon: Award,
  },
  {
    id: 'front-back-branding',
    number: '04',
    name: 'Front & Back Branding',
    title: 'Front & Back Branding',
    description: 'Customised branding placements on the front and back of garments.',
    image: '/assets/images/gallery/manufacturing-dtp-printing.webp',
    alt: 'Front and back branding placements on custom garments',
    icon: Shirt,
  },
  {
    id: 'customised-garment-designs',
    number: '05',
    name: 'Customised Garment Designs',
    title: 'Customised Garment Designs',
    description: 'Apparel designs tailored to your requirements and preferences.',
    image: '/assets/images/gallery/manufacturing-dtp-printing.webp',
    alt: 'Customised garment designs tailored to brand requirements',
    icon: PenTool,
  },
  {
    id: 'fabric-gsm-selection',
    number: '06',
    name: 'Fabric & GSM Selection',
    title: 'Fabric & GSM Selection',
    description:
      'Choose suitable fabric options and GSM specifications based on product requirements.',
    image: '/assets/images/products/aerosoft-wave-fabric.webp',
    alt: 'Fabric and GSM selection for custom apparel',
    icon: Layers,
  },
  {
    id: 'size-colour-combinations',
    number: '07',
    name: 'Size & Colour Combinations',
    title: 'Size & Colour Combinations',
    description:
      'Coordinate garment sizes and colours to accommodate different team requirements.',
    image: '/assets/images/gallery/manufacturing-screen-printing.webp',
    alt: 'Coordinated garment sizes and colour combinations',
    icon: SlidersHorizontal,
  },
];

interface ManufacturingShowcase3DProps {
  onOpenQuote?: () => void;
}

export const ManufacturingShowcase3D: React.FC<ManufacturingShowcase3DProps> = ({
  onOpenQuote,
}) => {
  const { getSectionText, getSectionList } = useCmsContent();
  const cmsEyebrow = getSectionText('gallery', 'capabilities', 'eyebrow', 'OUR CAPABILITIES');
  const cmsHeading = getSectionText('gallery', 'capabilities', 'heading', '');
  const cmsDesc = getSectionText(
    'gallery',
    'capabilities',
    'description',
    "We understand that apparel is more than a garment. It is an extension of an organisation's identity."
  );
  const cmsSupporting = getSectionText(
    'gallery',
    'capabilities',
    'supportingDescription',
    'Depending on the product and specifications, our customisation solutions include:'
  );
  const cmsCtaLabel = getSectionText('gallery', 'capabilities', 'ctaLabel', 'Request a Quote');
  const cmsOptions = getSectionList<{ title: string; description: string }>(
    'gallery',
    'capabilities',
    'options',
    []
  );
  const stages: CapabilityStage[] = CAPABILITY_STAGES.map((st, idx) => ({
    ...st,
    name: cmsOptions[idx]?.title || st.name,
    title: cmsOptions[idx]?.title || st.title,
    description: cmsOptions[idx]?.description || st.description,
  }));

  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const total = stages.length;

  // Dual reliable scroll tracking: Window scroll listener + Framer Motion
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollableDistance = containerRef.current.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.min(1, Math.max(0, scrolled / scrollableDistance));
      const idx = Math.min(total - 1, Math.max(0, Math.floor(progress * total)));
      setActiveStage(idx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [total]);

  useEffect(() => {
    return scrollYProgress.on('change', (progress) => {
      const idx = Math.min(total - 1, Math.max(0, Math.floor(progress * total)));
      setActiveStage(idx);
    });
  }, [scrollYProgress, total]);

  const handleStageSelect = (index: number) => {
    setActiveStage(index);
    if (!containerRef.current) return;
    const containerTop = containerRef.current.offsetTop;
    const scrollableDistance = containerRef.current.offsetHeight - window.innerHeight;
    const targetFraction = (index + 0.5) / total;
    const targetScroll = containerTop + targetFraction * scrollableDistance;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  const handleCtaClick = () => {
    if (onOpenQuote) {
      onOpenQuote();
    } else {
      window.location.href = '/contact';
    }
  };

  // Preserve the original 3-card desktop arrangement around the active stage
  const windowStart = Math.min(total - 3, Math.max(0, activeStage - 1));
  const visibleDesktopStages = stages.slice(windowStart, windowStart + 3);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[460vh] sm:h-[500vh] bg-[#F7E7CE] text-[#211D20] select-none z-20 rounded-t-[36px] sm:rounded-t-[54px] lg:rounded-t-[64px] shadow-2xl -mt-8 sm:-mt-12"
      aria-label="TeesZone Customisation Capabilities"
    >
      {/* Dynamic Fluid Blob Keyframes Injection */}
      <style>{`
        @keyframes fluidBlobMorph {
          0% {
            border-radius: 46% 54% 68% 32% / 38% 44% 56% 62%;
          }
          33% {
            border-radius: 58% 42% 44% 56% / 54% 36% 64% 46%;
          }
          66% {
            border-radius: 42% 58% 56% 44% / 46% 64% 36% 54%;
          }
          100% {
            border-radius: 54% 46% 38% 62% / 62% 44% 56% 38%;
          }
        }
        .animate-fluid-blob {
          animation: fluidBlobMorph 8s ease-in-out infinite alternate;
        }
      `}</style>

      {/* Sticky Full-Viewport Container */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden rounded-t-[36px] sm:rounded-t-[54px] lg:rounded-t-[64px] px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-28 xl:pt-32 pb-5 sm:pb-6 max-w-[1400px] mx-auto">
        {/* Soft Ambient Background Glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 35%, rgba(255,255,255,0.75) 0%, rgba(247,231,206,0.7) 50%, rgba(240,218,185,0.45) 100%)',
            }}
          />
        </div>

        {/* 1. TOP HEADER */}
        <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4">
          <div className="max-w-3xl">
            <span className="text-xs sm:text-sm font-heading font-extrabold uppercase tracking-widest text-burgundy-700 block mb-1">
              {cmsEyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-heading font-black tracking-tight leading-[1.12] text-charcoal-900">
              {cmsHeading || (
                <>
                  CUSTOMISATION CAPABILITIES{' '}
                  <span className="text-burgundy-700">FOR EVERY APPAREL REQUIREMENT</span>
                </>
              )}
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-700 mt-1.5 leading-snug">
              {cmsDesc}{' '}
              <span className="font-semibold text-burgundy-700">
                {cmsSupporting}
              </span>
            </p>
          </div>

          <button
            onClick={handleCtaClick}
            className="inline-flex items-center gap-2 group cursor-pointer self-start sm:self-end pb-1 shrink-0"
          >
            <span className="text-xs sm:text-sm font-heading font-bold tracking-wider uppercase text-charcoal-900 group-hover:text-burgundy-700 transition-colors">
              {cmsCtaLabel}
            </span>
            <div className="w-8 h-8 rounded-full bg-white/80 border border-burgundy-700/20 flex items-center justify-center text-burgundy-700 group-hover:bg-burgundy-700 group-hover:text-white transition-all duration-300 shadow-xs">
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </button>
        </div>

        {/* 2. CARDS SECTION: Original Desktop 3-Card Expanding Carousel & Mobile Vertical Flow */}
        <div className="relative z-10 w-full max-w-7xl mx-auto flex-1 flex items-center justify-center my-auto py-2">
          {/* DESKTOP / TABLET EXPANDING CAROUSEL (3 visible cards at a time, scrolling through all 7) */}
          <div className="hidden md:flex w-full h-[42vh] sm:h-[46vh] max-h-[410px] min-h-[300px] items-stretch gap-4 lg:gap-6">
            {visibleDesktopStages.map((item) => {
              const globalIndex = stages.findIndex((s) => s.id === item.id);
              const isActive = activeStage === globalIndex;
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
                  onClick={() => handleStageSelect(globalIndex)}
                  layout
                  transition={{
                    layout: { duration: 0.55, ease: [0.25, 1, 0.5, 1] },
                  }}
                  className={`relative rounded-[28px] lg:rounded-[36px] overflow-hidden cursor-pointer transition-all duration-300 ${
                    isActive
                      ? 'flex-[2.6] lg:flex-[3] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-[#80011F]/15 p-6 lg:p-8 flex items-center'
                      : 'flex-1 bg-[#EFE3CF]/90 hover:bg-[#EFE3CF] border border-[#80011F]/10 p-6 lg:p-7 flex flex-col justify-between hover:shadow-md'
                  }`}
                >
                  {/* Decorative Watermark for Inactive Cards */}
                  {!isActive && (
                    <div className="absolute -bottom-8 -right-8 w-36 h-36 rounded-full bg-[#80011F]/5 pointer-events-none" />
                  )}

                  {isActive ? (
                    /* ACTIVE EXPANDED CARD (2 Columns: Left Text + Icon, Right Fluid Blob Image) */
                    <div className="w-full h-full grid grid-cols-12 gap-6 items-center">
                      <div className="col-span-6 flex flex-col justify-between h-full py-1">
                        <div className="space-y-3">
                          <Icon className="w-8 h-8 lg:w-9 lg:h-9 text-[#80011F] stroke-[1.5]" />
                          <h3 className="text-xl sm:text-2xl lg:text-[26px] font-heading font-bold text-charcoal-900 leading-tight">
                            {item.title}
                          </h3>
                          <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed font-normal">
                            {item.description}
                          </p>
                        </div>

                        <div className="pt-4 flex items-center gap-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCtaClick();
                            }}
                            className="inline-flex items-center gap-2.5 group/btn cursor-pointer"
                          >
                            <span className="text-xs sm:text-sm font-heading font-black text-[#211D20] group-hover/btn:text-[#80011F] transition-colors">
                              Read More
                            </span>
                            <div className="w-9 h-9 rounded-full bg-[#80011F] text-white flex items-center justify-center group-hover/btn:bg-[#600117] transition-all shadow-sm">
                              <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* Right Column: Fluid Organic Blob Frame */}
                      <div className="col-span-6 h-full flex items-center justify-center p-1 sm:p-2">
                        <div className="w-full h-full max-h-[320px] animate-fluid-blob overflow-hidden bg-neutral-200 shadow-[0_15px_35px_rgba(0,0,0,0.14)] border-2 border-white/80 transition-transform duration-700 hover:scale-[1.03]">
                          <img
                            src={item.image}
                            alt={item.alt}
                            className="w-full h-full object-cover object-center pointer-events-none select-none scale-105"
                            loading="eager"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* INACTIVE CARD: Clean Heading + Icon at Top + Scooped Cutout Notch at Bottom-Right */
                    <div className="w-full h-full flex flex-col justify-between relative">
                      <div className="pr-2 space-y-3">
                        <Icon className="w-8 h-8 lg:w-9 lg:h-9 text-[#80011F] stroke-[1.5]" />
                        <h3 className="text-lg lg:text-xl font-heading font-bold text-charcoal-900 leading-snug">
                          {item.title}
                        </h3>
                      </div>

                      {/* Bottom-Right Curved Cutout Notch with Floating Arrow */}
                      <div className="absolute -bottom-6 -right-6 lg:-bottom-7 lg:-right-7 z-20">
                        <div className="absolute -top-3.5 right-0 w-3.5 h-3.5 overflow-hidden pointer-events-none">
                          <div className="w-7 h-7 rounded-full border-[3.5px] border-[#F7E7CE] absolute -bottom-3.5 -right-3.5" />
                        </div>
                        <div className="absolute bottom-0 -left-3.5 w-3.5 h-3.5 overflow-hidden pointer-events-none">
                          <div className="w-7 h-7 rounded-full border-[3.5px] border-[#F7E7CE] absolute -bottom-3.5 -right-3.5" />
                        </div>

                        <div className="bg-[#F7E7CE] p-2 pl-3 pt-3 rounded-tl-[24px]">
                          <div className="w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-[#E5D2BA] border border-[#80011F]/15 flex items-center justify-center text-[#80011F] shadow-sm hover:scale-105 transition-transform">
                            <ArrowUpRight className="w-5 h-5 font-bold" />
                          </div>
                        </div>
                      </div>

                      <div className="pt-4">
                        <span className="text-xs font-heading font-bold text-[#554D56]">
                          Read More
                        </span>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* MOBILE VIEW: Fluid Image on Top, Content Below, Vertical Scrolling Animation */}
          <div className="md:hidden w-full">
            <AnimatePresence mode="wait">
              {stages.map((item, index) => {
                if (index !== activeStage) return null;
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35 }}
                    className="w-full bg-transparent border-0 shadow-none p-1 flex flex-col justify-between"
                  >
                    <div className="w-full aspect-[4/3] max-h-[200px] animate-fluid-blob overflow-hidden bg-neutral-200 mb-3 shadow-md border-2 border-white/80 mx-auto">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover object-center scale-105"
                      />
                    </div>

                    <div className="space-y-2 mb-3">
                      <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-[#80011F] stroke-[1.5]" />
                      <h3 className="text-lg font-heading font-bold text-charcoal-900 leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-start pt-1">
                      <button
                        onClick={handleCtaClick}
                        className="inline-flex items-center gap-1.5 text-xs font-heading font-black text-[#80011F]"
                      >
                        <span>Request a Quote</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative z-20 w-full max-w-7xl mx-auto pt-1">
          <div className="flex items-center justify-between text-xs text-[#554D56]">
            {/* Active Capability Name */}
            <div className="font-heading font-black tracking-wider uppercase text-[#80011F] text-xs">
              {stages[activeStage].name}
            </div>

            {/* Scroll Guidance */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#554D56]/80 font-medium">
              <span>Scroll to navigate</span>
              <span className="animate-bounce">↓</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManufacturingShowcase3D;
