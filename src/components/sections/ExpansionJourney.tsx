import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Building2, Store, Factory, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCmsContent } from '@/hooks/useCmsContent';

interface LocationItem {
  id: string;
  name: string;
  category: string;
  shortLabel: string;
  type: 'office' | 'branch' | 'factory';
  description: string;
  image: string;
  coords: { x: number; y: number }; // Geographical % on 807x509 isometric 3D India map
  labelPosition: 'top-left' | 'left' | 'top-right' | 'right' | 'bottom-right';
  revealOrder: number; // Sequential entrance order after 3D map reveal
}

// 5 Official Locations mapped accurately on 807x509 Isometric 3D India Map
const LOCATIONS: LocationItem[] = [
  {
    id: 'erode',
    name: 'Erode Tex Valley',
    category: 'Corporate Office',
    shortLabel: 'Corporate Office',
    type: 'office',
    description:
      'Our corporate headquarters at Erode Tex Valley, driving innovation, operations, and growth across all locations.',
    image: '/assets/images/about/global-market-erode.jpg',
    coords: { x: 36.6, y: 84.7 },
    labelPosition: 'bottom-right',
    revealOrder: 4,
  },
  {
    id: 'chennai',
    name: 'Chennai',
    category: 'Branch',
    shortLabel: 'Branch',
    type: 'branch',
    description:
      'Serving metropolitan brands, IT parks, and corporate enterprises across Chennai with prompt turnaround and doorstep service.',
    image: '/assets/images/locations/chennai.webp',
    coords: { x: 43.6, y: 62.5 },
    labelPosition: 'top-right',
    revealOrder: 1,
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    category: 'Branch',
    shortLabel: 'Branch',
    type: 'branch',
    description:
      'Delivering premium custom apparel, branded hoodies, and corporate uniforms to India’s leading tech hubs and startups.',
    image: '/assets/images/locations/bengaluru.webp',
    coords: { x: 32.3, y: 69.1 },
    labelPosition: 'top-left',
    revealOrder: 0,
  },
  {
    id: 'kanchipuram',
    name: 'Kanchipuram',
    category: 'Branch',
    shortLabel: 'Branch',
    type: 'branch',
    description:
      'Expanding our dedicated presence into Kanchipuram, offering bulk customized T-shirts and institutional apparel.',
    image: '/assets/images/locations/kanchipuram.webp',
    coords: { x: 40.8, y: 72.1 },
    labelPosition: 'right',
    revealOrder: 2,
  },
  {
    id: 'tiruppur',
    name: 'Tiruppur',
    category: 'Manufacturing Partner',
    shortLabel: 'Manufacturing Partner',
    type: 'factory',
    description:
      'Partner manufacturing hub in Tiruppur supporting precision knitting, bio-washing, and bulk screen printing.',
    image: '/assets/images/locations/tiruppur.webp',
    coords: { x: 32.4, y: 78.4 },
    labelPosition: 'left',
    revealOrder: 3,
  },
];

const getResponsiveLabelPosClass = (pos: LocationItem['labelPosition']) => {
  switch (pos) {
    case 'top-left':
      return 'right-full bottom-[65%] pr-1.5 sm:pr-2.5';
    case 'left':
      return 'right-full top-1/2 -translate-y-1/2 pr-1.5 sm:pr-2.5';
    case 'top-right':
      return 'left-full bottom-[65%] pl-1.5 sm:pl-2.5';
    case 'bottom-right':
      return 'left-full top-[55%] pl-2 sm:pl-3';
    case 'right':
    default:
      return 'left-full top-1/2 -translate-y-1/2 pl-1.5 sm:pl-2.5';
  }
};

export const ExpansionJourney: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('erode');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const leaveTimerRef = useRef<number | null>(null);
  const mapStageRef = useRef<HTMLDivElement>(null);
  const { getSectionList } = useCmsContent();

  const locationsData = useMemo<LocationItem[]>(() => {
    const cmsLocations = getSectionList<{
      name?: string;
      role?: string;
      description?: string;
      image?: string;
    }>('about', 'locations', 'locations', []);
    if (!cmsLocations || cmsLocations.length === 0) return LOCATIONS;
    return LOCATIONS.map((base, idx) => {
      const override = cmsLocations[idx];
      if (!override) return base;
      return {
        ...base,
        name: override.name || base.name,
        category: override.role || base.category,
        shortLabel: override.role || base.shortLabel,
        description: override.description || base.description,
        image: override.image || base.image,
      };
    });
  }, [getSectionList]);

  const shouldReduceMotion = useReducedMotion();
  const isMapInView = useInView(mapStageRef, { once: false, amount: 0.2 });
  const isRevealed = Boolean(shouldReduceMotion || isMapInView);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  const handleHoverEnter = useCallback((id: string, e?: React.PointerEvent) => {
    if (e && e.pointerType === 'touch') return;
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setHoveredId((prev) => (prev === id ? prev : id));
  }, []);

  const handleHoverLeave = useCallback((e?: React.PointerEvent) => {
    if (e && e.pointerType === 'touch') return;
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
    }
    leaveTimerRef.current = window.setTimeout(() => {
      setHoveredId(null);
      leaveTimerRef.current = null;
    }, 120);
  }, []);

  const activeId = hoveredId || selectedId;
  const activeLocation = locationsData.find((loc) => loc.id === activeId) || locationsData[0];
  const activeIndex = locationsData.findIndex((loc) => loc.id === activeLocation.id);

  const handlePrev = () => {
    const prevIndex = (activeIndex - 1 + locationsData.length) % locationsData.length;
    setSelectedId(locationsData[prevIndex].id);
  };

  const handleNext = () => {
    const nextIndex = (activeIndex + 1) % locationsData.length;
    setSelectedId(locationsData[nextIndex].id);
  };

  return (
    <section
      id="locations"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FAF6F4] to-[#FFFDF9] py-10 sm:py-14 lg:pt-20 lg:pb-12 select-none"
      aria-label="TeesZone Locations and Network Across India"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* =========================================================================
            TOP ROW (Desktop & Tablet Two-Column, Mobile Clean Stacked)
            Exact Visual Composition Matching Reference Image 3
            ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-4 lg:gap-8 items-center mb-6 lg:mb-8">
          {/* Left Content Area */}
          <div className="md:col-span-5 space-y-3 sm:space-y-4 text-center md:text-left md:pr-2 lg:pr-4">
            {/* Eyebrow Label with Accent Line */}
            <div className="flex items-center justify-center md:justify-start gap-2.5 sm:gap-3">
              <span className="w-8 h-[2px] bg-[#80011F]/30 rounded-full md:hidden" />
              <span className="text-xs uppercase tracking-[0.26em] sm:tracking-[0.28em] font-extrabold text-[#80011F]">
                OUR LOCATIONS
              </span>
              <span className="w-8 sm:w-12 h-[2px] bg-[#80011F]/30 rounded-full" />
            </div>

            {/* Main Heading */}
            <h2 className="text-[26px] min-[380px]:text-[28px] sm:text-3xl lg:text-4xl font-black text-[#1F1F1F] tracking-tight leading-[1.14]">
              Our Apparel Manufacturing &amp; Branch Network{' '}
              <span className="text-[#80011F]">Across India</span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed max-w-md mx-auto md:mx-0 font-normal">
              Delivering custom T-shirts, corporate uniforms and premium apparel solutions across
              India.
            </p>

            {/* Statistics */}
            <div className="flex items-center justify-center md:justify-start gap-4 sm:gap-6 pt-1">
              <div className="flex items-center gap-2.5 sm:gap-3 text-left">
                <div className="w-9 h-9 rounded-xl bg-[#80011F]/10 flex items-center justify-center text-[#80011F] shrink-0">
                  <Store className="w-4 h-4 stroke-[2]" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-black text-gray-900 leading-tight">
                    5 Branches
                  </div>
                  <div className="text-xs text-gray-500 font-semibold">
                    &amp; Offices
                  </div>
                </div>
              </div>

              <div className="w-[1px] h-8 bg-gray-200 shrink-0" />

              <div className="flex items-center gap-2.5 sm:gap-3 text-left">
                <div className="w-9 h-9 rounded-xl bg-[#80011F]/10 flex items-center justify-center text-[#80011F] shrink-0">
                  <Factory className="w-4 h-4 stroke-[2]" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-black text-gray-900 leading-tight">
                    Manufacturing
                  </div>
                  <div className="text-xs text-gray-500 font-semibold">
                    Excellence
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Map Area: Smooth Outline -> Isometric 3D Reveal + Sequential Geographical Pins */}
          <div className="md:col-span-7 relative w-full">
            <div
              ref={mapStageRef}
              className="relative w-full max-w-[460px] sm:max-w-[540px] md:max-w-full lg:max-w-[660px] xl:max-w-[710px] mx-auto aspect-[807/509]"
            >
              {/* Layer 1: Initial Architectural Hatched India Map (Image 1) */}
              {!shouldReduceMotion && (
                <motion.img
                  src="/assets/images/locations/map-initial-outline.webp"
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="async"
                  initial={{ opacity: 1, scale: 1 }}
                  animate={isRevealed ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
                  transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none z-[1]"
                />
              )}

              {/* Layer 2: Final Isometric 3D India Map (Image 2) with Masked + Depth Reveal */}
              <motion.img
                src="/assets/images/locations/map-3d-isometric.webp"
                alt="TeesZone 3D India Apparel Manufacturing & Branch Network Map"
                loading="eager"
                decoding="async"
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }
                    : { opacity: 0, scale: 0.94, y: 12, clipPath: 'inset(100% 0% 0% 0%)' }
                }
                animate={
                  isRevealed
                    ? { opacity: 1, scale: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }
                    : { opacity: 0, scale: 0.94, y: 12, clipPath: 'inset(100% 0% 0% 0%)' }
                }
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full object-contain pointer-events-none select-none z-[2] drop-shadow-[0_14px_26px_rgba(128,1,31,0.12)]"
              />

              {/* Subtle Connecting Route Arcs (Reveal right as 3D Map finishes) */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {[
                  'M 32.3 69.1 Q 33.8 77.2 36.6 84.7',
                  'M 32.4 78.4 Q 34.2 82.0 36.6 84.7',
                  'M 36.6 84.7 Q 39.2 78.5 40.8 72.1',
                  'M 40.8 72.1 Q 42.6 67.4 43.6 62.5',
                ].map((d, idx) => (
                  <motion.path
                    key={idx}
                    d={d}
                    fill="none"
                    stroke="#80011F"
                    strokeWidth="0.32"
                    strokeDasharray="0.9 0.9"
                    initial={
                      shouldReduceMotion
                        ? { pathLength: 1, strokeOpacity: 0.35 }
                        : { pathLength: 0, strokeOpacity: 0 }
                    }
                    animate={
                      isRevealed
                        ? { pathLength: 1, strokeOpacity: 0.35 }
                        : { pathLength: 0, strokeOpacity: 0 }
                    }
                    transition={{
                      duration: 0.55,
                      delay: shouldReduceMotion ? 0 : 1.02 + idx * 0.08,
                      ease: 'easeOut',
                    }}
                  />
                ))}
              </svg>

              {/* 5 Geographically Positioned Location Pins & Labels (Sequential Reveal After Map) */}
              {locationsData.map((loc) => {
                const isSelected = activeId === loc.id;
                const isErode = loc.id === 'erode';
                const pinDelay = shouldReduceMotion ? 0 : 1.15 + loc.revealOrder * 0.14;
                const labelDelay = shouldReduceMotion ? 0 : pinDelay + 0.09;

                return (
                  <div
                    key={loc.id}
                    className={`absolute cursor-pointer group ${isSelected ? 'z-30' : 'z-20'}`}
                    style={{
                      left: `${loc.coords.x}%`,
                      top: `${loc.coords.y}%`,
                      transform: 'translate(-50%, -92.8%)',
                    }}
                    onPointerEnter={(e) => handleHoverEnter(loc.id, e)}
                    onPointerLeave={handleHoverLeave}
                    onClick={() => setSelectedId(loc.id)}
                  >
                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1, scale: 1, y: 0 }
                          : { opacity: 0, scale: 0.65, y: 10 }
                      }
                      animate={
                        isRevealed
                          ? { opacity: 1, scale: 1, y: 0 }
                          : { opacity: 0, scale: 0.65, y: 10 }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                            type: 'spring',
                            stiffness: 280,
                            damping: 22,
                            mass: 0.8,
                            delay: pinDelay,
                          }
                      }
                      className="relative"
                    >
                      {/* Floor Beacon Ring */}
                      <div className="absolute left-1/2 top-[92.8%] -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
                        <img
                          loading="lazy"
                          decoding="async"
                          src="/assets/images/locations/pin-beacon-ring.webp"
                          alt=""
                          className={`w-5 lg:w-6 h-2 lg:h-2.5 object-contain -translate-y-1/2 transition-opacity duration-300 ${isSelected ? 'opacity-100 scale-110' : 'opacity-70'
                            }`}
                        />

                        {isSelected && (
                          <>
                            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-2.5 rounded-full bg-amber-400/35 border border-amber-400/90 animate-ping" />
                            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-4 rounded-full bg-[#80011F]/20 border border-[#80011F]/70 animate-pulse" />
                          </>
                        )}
                      </div>

                      {/* 3D Location Pin */}
                      <div className="relative pointer-events-none">
                        <div
                          className={`pin-rotator transition-transform duration-300 ${isSelected
                              ? 'scale-115 drop-shadow-[0_6px_12px_rgba(128,1,31,0.45)]'
                              : 'scale-95 group-hover:scale-105 drop-shadow-[0_3px_6px_rgba(128,1,31,0.25)]'
                            }`}
                        >
                          <img
                            loading="lazy"
                            decoding="async"
                            src="/assets/images/locations/pin-3d-front.webp"
                            alt={`${loc.name} location pin`}
                            className="w-3.5 sm:w-4 xl:w-[18px] h-auto object-contain pointer-events-none select-none"
                          />
                        </div>
                      </div>
                    </motion.div>

                    {/* Sequential Label Pill (Appears Immediately After Corresponding Pin) */}
                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1, scale: 1, y: 0 }
                          : { opacity: 0, scale: 0.92, y: 4 }
                      }
                      animate={
                        isRevealed
                          ? { opacity: 1, scale: 1, y: 0 }
                          : { opacity: 0, scale: 0.92, y: 4 }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.26,
                        delay: labelDelay,
                        ease: 'easeOut',
                      }}
                      className={`absolute ${getResponsiveLabelPosClass(
                        loc.labelPosition
                      )} transition-transform duration-200 whitespace-nowrap pointer-events-auto ${isSelected ? 'z-30 scale-105' : 'z-20 opacity-95'
                        }`}
                    >
                      {isSelected || (isErode && !hoveredId) ? (
                        <div className="flex items-center gap-1.5 sm:gap-2 bg-[#80011F] text-white px-2 py-0.5 sm:px-3 sm:py-1 rounded-full shadow-2xs border-0">
                          <span className="hidden sm:inline-flex shrink-0">
                            {loc.type === 'office' && (
                              <Building2 className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-amber-300 stroke-[2]" />
                            )}
                            {loc.type === 'factory' && (
                              <Factory className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-amber-300 stroke-[2]" />
                            )}
                            {loc.type === 'branch' && (
                              <Store className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-amber-300 stroke-[2]" />
                            )}
                          </span>
                          <div className="leading-tight text-left">
                            <span className="text-[10px] sm:text-[11px] lg:text-[13px] font-black tracking-tight block">
                              {loc.name}
                            </span>
                            <span className="hidden sm:block text-[9.5px] lg:text-[11px] text-amber-200/95 font-semibold">
                              (<span className="lg:hidden">{loc.shortLabel}</span>
                              <span className="hidden lg:inline">{loc.category}</span>)
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 sm:gap-2 bg-white/95 px-2 py-0.5 sm:px-2.5 lg:px-3 sm:py-1 rounded-full shadow-2xs border border-burgundy-100/50 hover:bg-white transition-colors">
                          <div className="leading-tight text-left">
                            <span className="text-[10px] sm:text-[11px] lg:text-[13px] font-bold text-gray-900 block">
                              {loc.name}
                            </span>
                            <span className="hidden sm:block text-[9.5px] lg:text-[11px] text-[#80011F] font-semibold">
                              (<span className="lg:hidden">{loc.shortLabel}</span>
                              <span className="hidden lg:inline">{loc.category}</span>)
                            </span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================================================================
            EXISTING DESKTOP / TABLET LOCATION SHOWCASE CARD & DOCK (lg:block)
            ========================================================================= */}
        <div className="hidden lg:block">
          <div className="relative pt-1 pb-4 max-w-[1200px] mx-auto">
            <div className="relative rounded-[32px] xl:rounded-[36px] overflow-hidden bg-[#80011F] border-0 shadow-none ring-0">
              <div className="grid grid-cols-12 min-h-[220px] xl:min-h-[240px] items-stretch">
                <div className="col-span-5 p-6 xl:p-8 flex flex-col justify-center text-left relative z-20 text-white">
                  <motion.div
                    key={activeLocation.id}
                    initial={{ opacity: 0.45, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="space-y-2"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white mb-1 shadow-none border-0">
                      {activeLocation.type === 'office' && (
                        <Building2 className="w-5 h-5 stroke-[2] text-white" />
                      )}
                      {activeLocation.type === 'factory' && (
                        <Factory className="w-5 h-5 stroke-[2] text-white" />
                      )}
                      {activeLocation.type === 'branch' && (
                        <Store className="w-5 h-5 stroke-[2] text-white" />
                      )}
                    </div>

                    <span className="text-xs xl:text-sm font-bold uppercase tracking-[0.2em] text-white/80 block">
                      {activeLocation.category}
                    </span>

                    <h3 className="text-2xl xl:text-3xl font-black text-white tracking-tight leading-tight">
                      {activeLocation.name}
                    </h3>
                  </motion.div>
                </div>

                <div className="col-span-7 relative overflow-hidden bg-[#570016]">
                  <div className="relative w-full h-full">
                    {locationsData.map((loc) => {
                      const isCurrent = activeLocation.id === loc.id;
                      return (
                        <img
                          key={loc.id}
                          src={loc.image}
                          alt={loc.name}
                          loading="eager"
                          decoding="async"
                          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-out ${
                            loc.id === 'erode' ? 'object-[center_18%]' : 'object-center'
                          } ${isCurrent ? 'opacity-100 z-[2]' : 'opacity-0 z-[1] pointer-events-none'
                            }`}
                        />
                      );
                    })}
                  </div>

                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none z-10"
                    viewBox="0 0 700 400"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 0,0 L 700,0 L 700,14 C 540,28 360,24 190,16 C 100,12 30,6 0,0 Z"
                      fill="#80011F"
                    />
                    <path
                      d="M 0,400 L 700,400 L 700,360 C 520,335 340,340 170,362 C 85,374 25,388 0,400 Z"
                      fill="#80011F"
                    />
                    <path d="M 0,0 C 42,110 42,290 0,400 Z" fill="#80011F" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="relative -mt-5 z-30 max-w-5xl mx-auto px-4">
              <div className="bg-[#FFFDFD] rounded-full py-1.5 px-3 sm:px-5 shadow-none border-0 flex flex-wrap lg:flex-nowrap items-center justify-center gap-1">
                {LOCATIONS.map((loc, index) => {
                  const isActive = activeId === loc.id;
                  return (
                    <React.Fragment key={loc.id}>
                      {index > 0 && (
                        <div className="w-[1px] h-5 bg-[#80011F]/15 shrink-0 mx-1 hidden sm:block" />
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(loc.id);
                          setHoveredId(null);
                        }}
                        onPointerEnter={(e) => handleHoverEnter(loc.id, e)}
                        onPointerLeave={handleHoverLeave}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-colors duration-200 cursor-pointer shrink-0 border-0 shadow-none ${isActive
                            ? 'bg-[#80011F] text-white'
                            : 'hover:bg-[#80011F]/5 text-gray-700'
                          }`}
                      >
                        <div className={`shrink-0 ${isActive ? 'text-white' : 'text-[#80011F]'}`}>
                          {loc.type === 'office' && (
                            <Building2 className="w-3.5 h-3.5 stroke-[2]" />
                          )}
                          {loc.type === 'factory' && <Factory className="w-3.5 h-3.5 stroke-[2]" />}
                          {loc.type === 'branch' && <Store className="w-3.5 h-3.5 stroke-[2]" />}
                        </div>

                        <div className="flex flex-col text-left leading-tight">
                          <span
                            className={`text-xs font-bold whitespace-nowrap ${isActive ? 'text-white' : 'text-gray-900'
                              }`}
                          >
                            {loc.name}
                          </span>
                          <span
                            className={`text-[10.5px] font-medium whitespace-nowrap ${isActive ? 'text-amber-200' : 'text-gray-500'
                              }`}
                          >
                            ({loc.category})
                          </span>
                        </div>
                      </button>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            MOBILE & TABLET LOCATION SHOWCASE CARD & PAGINATION (lg:hidden)
            ========================================================================= */}
        <div className="block lg:hidden space-y-4">
          <div className="relative rounded-2xl overflow-hidden bg-[#80011F] border-0 shadow-none text-white">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#570016]">
              {locationsData.map((loc) => {
                const isCurrent = activeLocation.id === loc.id;
                return (
                  <img
                    key={loc.id}
                    src={loc.image}
                    alt={loc.name}
                    loading="eager"
                    decoding="async"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-out ${
                      loc.id === 'erode' ? 'object-[center_18%]' : 'object-center'
                    } ${isCurrent ? 'opacity-100 z-[2]' : 'opacity-0 z-[1] pointer-events-none'
                      }`}
                  />
                );
              })}

              <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
                viewBox="0 0 400 250"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M 0,0 L 400,0 L 400,10 C 280,20 120,20 0,10 Z" fill="#80011F" />
                <path d="M 0,250 L 400,250 L 400,226 C 280,206 120,206 0,226 Z" fill="#80011F" />
              </svg>

              <div className="absolute top-2.5 left-2.5 z-20 bg-[#80011F]/90 backdrop-blur-md text-white px-2.5 py-0.5 rounded-full text-xs font-bold border-0 shadow-none">
                {activeLocation.category}
              </div>
            </div>

            <div className="p-3.5 text-left bg-[#80011F] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white border-0 shadow-none">
                  {activeLocation.type === 'office' && (
                    <Building2 className="w-4 h-4 stroke-[2] text-white" />
                  )}
                  {activeLocation.type === 'factory' && (
                    <Factory className="w-4 h-4 stroke-[2] text-white" />
                  )}
                  {activeLocation.type === 'branch' && (
                    <Store className="w-4 h-4 stroke-[2] text-white" />
                  )}
                </div>
                <div>
                  <div className="text-[11px] text-amber-200/90 font-bold uppercase tracking-wider">
                    {activeLocation.category}
                  </div>
                  <h3 className="text-lg font-black text-white leading-tight">
                    {activeLocation.name}
                  </h3>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 pt-0.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Location"
              className="w-8 h-8 rounded-full bg-white border-0 shadow-none flex items-center justify-center text-[#80011F] hover:bg-[#80011F] hover:text-white transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedId(loc.id)}
                  aria-label={`Select ${loc.name}`}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${activeId === loc.id
                      ? 'w-5 h-1.5 bg-[#80011F]'
                      : 'w-1.5 h-1.5 bg-gray-300 hover:bg-gray-400'
                    }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Location"
              className="w-8 h-8 rounded-full bg-white border-0 shadow-none flex items-center justify-center text-[#80011F] hover:bg-[#80011F] hover:text-white transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="hidden">
            {LOCATIONS.map((loc) => {
              const isActive = activeId === loc.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedId(loc.id)}
                  className={`flex items-center gap-1.5 px-2.5 min-[375px]:px-3 py-1.5 rounded-full text-[11px] min-[375px]:text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border-0 shadow-none ${isActive
                      ? 'bg-[#80011F] text-white font-bold'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                >
                  {loc.type === 'office' && <Building2 className="w-3 h-3 stroke-[2]" />}
                  {loc.type === 'factory' && <Factory className="w-3 h-3 stroke-[2]" />}
                  {loc.type === 'branch' && <Store className="w-3 h-3 stroke-[2]" />}
                  <div className="flex flex-col text-left leading-none">
                    <span>{loc.name}</span>
                    <span className={`text-[8.5px] ${isActive ? 'text-amber-200' : 'text-gray-400'}`}>
                      ({loc.shortLabel})
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpansionJourney;
