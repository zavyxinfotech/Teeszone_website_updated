import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Feather,
  Layers,
  Maximize2,
  Package,
  CheckCircle2,
  Palette,
  Ruler,
  ArrowRight,
  Sparkles,
  AlertCircle,
  X,
} from 'lucide-react';
import {
  BLANK_CATEGORY_GROUPS,
  BLANK_APPAREL_PRODUCTS,
  BlankApparelProduct,
  BlankColourOption,
} from '@/data/blankApparelCatalog';

function getVariantShortLabel(product: BlankApparelProduct): string {
  if (product.id === 'mens-rn-hs-200-stretch') return '200 GSM Stretch';
  if (product.id === 'mens-rn-fs-180') return '180 GSM Full Sleeve';
  if (product.id === 'mens-polo-230-stretch') return '230–240 GSM Stretch';
  if (product.id === 'mens-polo-200-mars') return '200 GSM Micro Poly';
  return product.gsm;
}

const SwatchRow: React.FC<{
  title: string;
  colours: BlankColourOption[];
  expanded: boolean;
  onToggleExpand: () => void;
}> = ({ title, colours, expanded, onToggleExpand }) => {
  if (colours.length === 0) return null;
  const maxVisible = 8;
  const visible = expanded ? colours : colours.slice(0, maxVisible);
  const remaining = colours.length - maxVisible;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700">
          {title} ({colours.length})
        </span>
        {remaining > 0 && (
          <button
            type="button"
            onClick={onToggleExpand}
            className="text-xs font-heading font-semibold text-burgundy-700 hover:text-burgundy-800 underline underline-offset-2 cursor-pointer"
          >
            {expanded ? 'Show fewer' : `View all ${colours.length}`}
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {visible.map((colour) => (
          <div
            key={`${title}-${colour.name}`}
            title={colour.name}
            className="inline-flex items-center gap-1.5 pr-2.5 pl-1 py-1 rounded-full bg-white/80 text-xs text-charcoal-800 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
          >
            <span
              className="w-4 h-4 rounded-full border border-charcoal-300/70 shrink-0 shadow-inner"
              style={{ backgroundColor: colour.hex }}
              aria-hidden="true"
            />
            <span className="font-medium leading-none whitespace-nowrap">{colour.name}</span>
          </div>
        ))}

        {!expanded && remaining > 0 && (
          <button
            type="button"
            onClick={onToggleExpand}
            aria-label={`Show ${remaining} more ${title.toLowerCase()}`}
            className="h-6 px-2.5 rounded-full bg-burgundy-50 hover:bg-burgundy-100 text-burgundy-700 text-xs font-heading font-bold transition-colors cursor-pointer"
          >
            +{remaining}
          </button>
        )}
      </div>
    </div>
  );
};

export const BlankApparelShowcase3D: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [activeGroupIndex, setActiveGroupIndex] = useState(0);
  const [selectedVariantByGroup, setSelectedVariantByGroup] = useState<Record<string, string>>({});
  const [isHovered, setIsHovered] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [swatchesExpanded, setSwatchesExpanded] = useState(false);
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);

  const activeGroup = BLANK_CATEGORY_GROUPS[activeGroupIndex];

  const groupVariants = useMemo(
    () => BLANK_APPAREL_PRODUCTS.filter((p) => p.categoryGroup === activeGroup.id),
    [activeGroup.id]
  );

  const activeProduct = useMemo(() => {
    const chosenId = selectedVariantByGroup[activeGroup.id];
    return groupVariants.find((v) => v.id === chosenId) ?? groupVariants[0];
  }, [groupVariants, selectedVariantByGroup, activeGroup.id]);

  const isAutoPlaying =
    isInView && isTabVisible && !isHovered && !isUserPaused && !shouldReduceMotion && !isSizeChartOpen;

  // Preload all 6 garment WebP assets so transitions never show a blank frame
  useEffect(() => {
    BLANK_CATEGORY_GROUPS.forEach((grp) => {
      const img = new Image();
      img.src = grp.image;
    });
  }, []);

  // Pause animation when browser tab is backgrounded
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Automatic sequential cycling through all 6 product categories
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setSwatchesExpanded(false);
      setActiveGroupIndex((prev) => (prev + 1) % BLANK_CATEGORY_GROUPS.length);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  const selectGroup = useCallback(
    (index: number, dir?: 1 | -1) => {
      const total = BLANK_CATEGORY_GROUPS.length;
      const nextIdx = ((index % total) + total) % total;
      setDirection(dir ?? (nextIdx >= activeGroupIndex ? 1 : -1));
      setSwatchesExpanded(false);
      setActiveGroupIndex(nextIdx);
    },
    [activeGroupIndex]
  );

  const handleStageTapOrClick = () => {
    setIsUserPaused((prev) => !prev);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectGroup(activeGroupIndex + 1, 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectGroup(activeGroupIndex - 1, -1);
    }
  };

  const nextGroup = BLANK_CATEGORY_GROUPS[(activeGroupIndex + 1) % BLANK_CATEGORY_GROUPS.length];
  const prevGroup =
    BLANK_CATEGORY_GROUPS[(activeGroupIndex - 1 + BLANK_CATEGORY_GROUPS.length) % BLANK_CATEGORY_GROUPS.length];

  const isSelectedHighlighted = isHovered || isUserPaused;

  return (
    <section
      ref={sectionRef}
      id="blank-collection"
      aria-labelledby="blank-collection-heading"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="relative w-full min-h-[760px] lg:h-[760px] py-8 sm:py-10 lg:py-10 bg-gradient-to-br from-[#FAF7F2] via-[#FDF7F5] to-[#F3E3E7] overflow-hidden scroll-mt-20 focus:outline-none flex items-center"
    >
      {/* Restrained Editorial Ambient Lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/3 w-[520px] h-[520px] rounded-full bg-[#80011F]/[0.045] blur-3xl" />
        <div className="absolute -bottom-32 right-0 w-[620px] h-[420px] rounded-full bg-[#80011F]/[0.07] blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* RIGHT COLUMN ON DESKTOP (Top on Mobile): One-Line Heading Near Image + Clean 3D Stage */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center justify-center gap-3 lg:h-[660px]">
            {/* Single-Line Section Heading Positioned Right Near the Product Showcase Image */}
            <div className="w-full flex items-center justify-center">
              <h2
                id="blank-collection-heading"
                className="text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] lg:whitespace-nowrap font-heading font-extrabold text-charcoal-900 leading-tight tracking-tight text-center"
              >
                Explore Our Blank{' '}
                <span className="text-burgundy-700">Apparel Collection</span>
              </h2>
            </div>

            {/* Prominent 3D Garment Stage (No Round/Elliptical Frame) */}
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={handleStageTapOrClick}
              role="button"
              tabIndex={0}
              aria-label={`${activeGroup.name}. ${isUserPaused ? 'Tap to resume showcase' : 'Tap or hover to pause and inspect'}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleStageTapOrClick();
                }
              }}
              style={{ perspective: '1200px' }}
              className="relative w-full max-w-[600px] h-[340px] sm:h-[420px] lg:h-[500px] flex items-center justify-center cursor-pointer select-none"
            >
              {/* Soft Ambient Radial Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[300px] h-[240px] sm:w-[440px] sm:h-[340px] rounded-full bg-radial from-white/95 via-[#F9E4E9]/55 to-transparent blur-2xl"
              />

              {/* Glowing Pedestal Base */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 sm:bottom-8 w-[240px] sm:w-[330px] h-7 rounded-full bg-radial from-[#80011F]/26 via-[#80011F]/8 to-transparent blur-md z-10"
              />

              {/* Subtle 3D Depth Silhouettes (Next & Previous Garments) */}
              <img
                src={prevGroup.image}
                alt=""
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute left-2 lg:left-3 w-[125px] lg:w-[155px] h-auto object-contain opacity-20 blur-[1px] -translate-x-2 scale-75 -rotate-6 transition-all duration-700 z-10"
                decoding="async"
              />
              <img
                src={nextGroup.image}
                alt=""
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute right-2 lg:right-3 w-[125px] lg:w-[155px] h-auto object-contain opacity-20 blur-[1px] translate-x-2 scale-75 rotate-6 transition-all duration-700 z-10"
                decoding="async"
              />

              {/* Borderless Prev / Next Chevrons */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectGroup(activeGroupIndex - 1, -1);
                }}
                aria-label="Previous product category"
                className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-30 p-2 text-charcoal-700 hover:text-burgundy-700 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectGroup(activeGroupIndex + 1, 1);
                }}
                aria-label="Next product category"
                className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-30 p-2 text-charcoal-700 hover:text-burgundy-700 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Main Focal Front-View Isolated Garment (All 6 Products Reliable Visibility) */}
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={activeGroup.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: direction * 54,
                          scale: 0.9,
                          rotateY: direction * 18,
                        }
                  }
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: isSelectedHighlighted ? 1.06 : 1,
                    rotateY: 0,
                  }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: direction * -54,
                          scale: 0.9,
                          rotateY: direction * -18,
                        }
                  }
                  transition={{
                    duration: 0.52,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative z-20 w-[260px] sm:w-[350px] lg:w-[420px] h-[270px] sm:h-[360px] lg:h-[430px] flex items-center justify-center"
                >
                  <motion.img
                    src={activeGroup.image}
                    alt={`${activeGroup.name} front view`}
                    animate={
                      shouldReduceMotion || isSelectedHighlighted
                        ? { y: 0 }
                        : { y: [0, -6, 0] }
                    }
                    transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-full h-full object-contain drop-shadow-[0_24px_36px_rgba(32,12,18,0.22)]"
                    loading="eager"
                    decoding="async"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Subtle Pagination Dots (Product Name Below Image Removed) */}
            <div className="flex items-center justify-center gap-2 pt-1">
              {BLANK_CATEGORY_GROUPS.map((grp, idx) => (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => selectGroup(idx)}
                  aria-label={`Select ${grp.name}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeGroupIndex
                      ? 'w-6 bg-burgundy-700'
                      : 'w-2 bg-burgundy-200 hover:bg-burgundy-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* LEFT COLUMN ON DESKTOP (Bottom on Mobile): Fixed-Dimension Editorial Info & CTAs */}
          <div className="order-2 lg:order-1 lg:col-span-6 lg:h-[660px] flex flex-col justify-between py-1">
            <div className="space-y-5 flex-1 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGroup.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="space-y-5"
                >
                  {/* Product Category Title (Italic Font Style) */}
                  <div>
                    <h3 className="text-2xl sm:text-3xl lg:text-[32px] font-heading font-extrabold italic text-charcoal-900 tracking-tight leading-tight">
                      {activeGroup.name}
                    </h3>
                    {activeProduct.name !== activeGroup.name && (
                      <p className="text-sm sm:text-[15px] font-heading font-semibold italic text-burgundy-700 mt-1">
                        {activeProduct.name}
                      </p>
                    )}
                  </div>

                  {/* Available GSM Variant Selector */}
                  <div className="space-y-2">
                    <span className="text-xs font-heading font-bold uppercase tracking-wider text-charcoal-500 block">
                      Available GSM
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {groupVariants.map((variant) => {
                        const isActive = variant.id === activeProduct.id;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => {
                              setSwatchesExpanded(false);
                              setSelectedVariantByGroup((prev) => ({
                                ...prev,
                                [activeGroup.id]: variant.id,
                              }));
                            }}
                            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-heading font-bold transition-all cursor-pointer ${
                              isActive
                                ? 'bg-burgundy-700 text-white shadow-[0_6px_16px_rgba(128,1,31,0.28)]'
                                : 'bg-white/80 text-charcoal-800 hover:bg-white border border-burgundy-200/70'
                            }`}
                          >
                            {getVariantShortLabel(variant)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clean Editorial Specifications (Increased Readability, Fixed Height Area) */}
                  <div className="space-y-4">
                    <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-4">
                      <div className="flex items-start gap-2.5">
                        <Feather className="w-4 h-4 text-burgundy-700 shrink-0 mt-1" />
                        <div>
                          <dt className="text-[11px] sm:text-xs font-heading font-bold uppercase tracking-wider text-charcoal-500">
                            Fabric
                          </dt>
                          <dd className="text-[13px] sm:text-[15px] font-semibold text-charcoal-900 mt-0.5 leading-snug">
                            {activeProduct.fabric}
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Layers className="w-4 h-4 text-burgundy-700 shrink-0 mt-1" />
                        <div>
                          <dt className="text-[11px] sm:text-xs font-heading font-bold uppercase tracking-wider text-charcoal-500">
                            Construction &amp; Finish
                          </dt>
                          <dd className="text-[13px] sm:text-[15px] font-semibold text-charcoal-900 mt-0.5 leading-snug">
                            {activeProduct.construction} · {activeProduct.finish}
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Maximize2 className="w-4 h-4 text-burgundy-700 shrink-0 mt-1" />
                        <div>
                          <dt className="text-[11px] sm:text-xs font-heading font-bold uppercase tracking-wider text-charcoal-500">
                            {activeProduct.sizeLabel}
                          </dt>
                          <dd className="text-[13px] sm:text-[15px] font-semibold text-charcoal-900 mt-0.5 leading-snug">
                            {activeProduct.sizes.join(', ')}
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Package className="w-4 h-4 text-burgundy-700 shrink-0 mt-1" />
                        <div>
                          <dt className="text-[11px] sm:text-xs font-heading font-bold uppercase tracking-wider text-charcoal-500">
                            MOQ
                          </dt>
                          <dd className="text-[13px] sm:text-[15px] font-semibold text-charcoal-900 mt-0.5 leading-snug">
                            {activeProduct.moq}
                            {activeProduct.extraMoqNote && (
                              <span className="block text-xs font-normal text-charcoal-600">
                                ({activeProduct.extraMoqNote})
                              </span>
                            )}
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-burgundy-700 shrink-0 mt-1" />
                        <div>
                          <dt className="text-[11px] sm:text-xs font-heading font-bold uppercase tracking-wider text-charcoal-500">
                            Availability
                          </dt>
                          <dd className="text-[13px] sm:text-[15px] font-semibold text-charcoal-900 mt-0.5 leading-snug">
                            {activeProduct.availability}
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Palette className="w-4 h-4 text-burgundy-700 shrink-0 mt-1" />
                        <div>
                          <dt className="text-[11px] sm:text-xs font-heading font-bold uppercase tracking-wider text-charcoal-500">
                            Colours Listed
                          </dt>
                          <dd className="text-[13px] sm:text-[15px] font-semibold text-charcoal-900 mt-0.5 leading-snug">
                            {activeProduct.colourCountLabel}
                          </dd>
                        </div>
                      </div>
                    </dl>

                    {/* Catalogue Properties */}
                    {activeProduct.catalogueProperties &&
                      activeProduct.catalogueProperties.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700">
                            <Sparkles className="w-3.5 h-3.5" />
                            Properties:
                          </span>
                          {activeProduct.catalogueProperties.map((prop) => (
                            <span
                              key={prop}
                              className="px-2.5 py-0.5 rounded-full bg-white/80 text-charcoal-800 text-xs font-semibold"
                            >
                              {prop}
                            </span>
                          ))}
                        </div>
                      )}

                    {/* Colour Swatches */}
                    <div className="space-y-2.5">
                      <SwatchRow
                        title="Ready Stock Colours"
                        colours={activeProduct.readyStockColours}
                        expanded={swatchesExpanded}
                        onToggleExpand={() => setSwatchesExpanded((e) => !e)}
                      />
                      <SwatchRow
                        title="Make on Order Colours"
                        colours={activeProduct.makeOnOrderColours}
                        expanded={swatchesExpanded}
                        onToggleExpand={() => setSwatchesExpanded((e) => !e)}
                      />
                    </div>

                    {/* Product-Specific Catalogue Note */}
                    {activeProduct.catalogueNote && (
                      <div className="flex items-start gap-2 text-xs sm:text-[13px] text-charcoal-600 leading-relaxed">
                        <AlertCircle className="w-4 h-4 text-burgundy-700 shrink-0 mt-0.5" />
                        <span>{activeProduct.catalogueNote}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Single-Row CTA Buttons on Mobile & Desktop (Consistent Position) */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-4">
              <button
                type="button"
                onClick={() => setIsSizeChartOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-2.5 sm:py-3 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-semibold text-xs sm:text-sm shadow-soft transition-all cursor-pointer whitespace-nowrap"
              >
                <Ruler className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>View Size Chart</span>
              </button>

              <Link
                to="/black-apparel-enquiry"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white/90 hover:bg-white text-burgundy-700 border border-burgundy-200 font-heading font-semibold text-xs sm:text-sm transition-all whitespace-nowrap"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* SIZE CHART MODAL */}
      {isSizeChartOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blank-sizechart-title"
          onClick={() => setIsSizeChartOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-burgundy-700">
                  {activeGroup.name}
                </span>
                <h3
                  id="blank-sizechart-title"
                  className="text-lg sm:text-xl font-heading font-bold text-charcoal-900 mt-0.5"
                >
                  {activeProduct.name} — Size Chart (Inches)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSizeChartOpen(false)}
                aria-label="Close Size Chart"
                className="w-8 h-8 rounded-full bg-[#FAF7F2] hover:bg-burgundy-50 flex items-center justify-center text-charcoal-700 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-burgundy-100 text-[11px] font-heading font-bold uppercase tracking-wider text-charcoal-500">
                    <th className="py-2.5 pr-3">Size</th>
                    <th className="py-2.5 px-3">Chest Width</th>
                    <th className="py-2.5 px-3">Body Length</th>
                    <th className="py-2.5 pl-3">Sleeve Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-burgundy-50 text-charcoal-900 font-medium">
                  {activeProduct.sizeChart.map((row) => (
                    <tr key={row.size}>
                      <td className="py-2.5 pr-3 font-heading font-bold text-burgundy-700">
                        {row.size}
                      </td>
                      <td className="py-2.5 px-3">{row.chestWidth}&quot;</td>
                      <td className="py-2.5 px-3">{row.bodyLength}&quot;</td>
                      <td className="py-2.5 pl-3">{row.sleeveLength}&quot;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default BlankApparelShowcase3D;
