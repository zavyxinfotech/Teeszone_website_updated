import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { productsData, type ProductCategory } from '@/data/products';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/common/animations';
import { useCmsContent } from '@/hooks/useCmsContent';

const HOMEPAGE_CARD_TITLES: Record<ProductCategory, string> = {
  corporate: 'Corporate Polo T-shirts',
  blank: 'Blank Apparel Wholesale',
  school: 'School / Institutional Apparel',
  'promotional-events': 'Promotional & Event T-shirts',
  'sports-academics': 'Sportswear',
};

const HOMEPAGE_CARD_IMAGES: Partial<Record<ProductCategory, string>> = {
  corporate: '/assets/images/home/collection-corporate-polo.webp',
  blank: '/assets/images/home/collection-blank.webp',
  school: '/assets/images/home/collection-school.webp',
  'promotional-events': '/assets/images/home/collection-promotional.webp',
  'sports-academics': '/assets/images/home/collection-sports.webp',
};

export const ProductCategories: React.FC = () => {
  const { getSectionText, products } = useCmsContent();
  const eyebrow = getSectionText('home', 'product_categories', 'eyebrow', 'EXPLORE OUR APPAREL COLLECTIONS');
  const heading = getSectionText('home', 'product_categories', 'heading', '');
  const description = getSectionText(
    'home',
    'product_categories',
    'description',
    "Discover TeesZone's complete range of customizable apparel, including corporate uniforms, promotional T-shirts, school uniforms, sportswear and blank garments, manufactured to meet your brand, business and bulk-order requirements."
  );
  const cmsCardImages: Partial<Record<ProductCategory, string>> = {
    corporate: getSectionText('home', 'product_categories', 'corporateImage', HOMEPAGE_CARD_IMAGES.corporate || ''),
    blank: getSectionText('home', 'product_categories', 'blankImage', HOMEPAGE_CARD_IMAGES.blank || ''),
    school: getSectionText('home', 'product_categories', 'schoolImage', HOMEPAGE_CARD_IMAGES.school || ''),
    'promotional-events': getSectionText('home', 'product_categories', 'promotionalImage', HOMEPAGE_CARD_IMAGES['promotional-events'] || ''),
    'sports-academics': getSectionText('home', 'product_categories', 'sportswearImage', HOMEPAGE_CARD_IMAGES['sports-academics'] || ''),
  };
  const sourceItems = products.length > 0 ? products.map((p) => {
    const cat = p.category_slug as ProductCategory;
    return {
      id: p.slug || String(p.id),
      category: cat,
      name: p.name,
      image: cmsCardImages[cat] || p.image,
    };
  }) : productsData.map((p) => ({
    ...p,
    image: cmsCardImages[p.category] || p.image,
  }));
  // Quadruple array to provide a seamless, rich infinite loop across all desktop screens
  const marqueeItems = [...sourceItems, ...sourceItems, ...sourceItems, ...sourceItems];
  const trackRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track || shouldReduceMotion) return;

    let animId: number;
    let lastTime = performance.now();
    let offset = 0;
    // Speed in pixels per second: fluid, steady, smooth
    const speed = 75;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1); // cap dt to avoid jump after tab switch
      lastTime = now;

      if (!isHoveredRef.current) {
        offset += speed * dt;
        const halfWidth = track.scrollWidth / 2;

        if (halfWidth > 0 && offset >= halfWidth) {
          offset -= halfWidth;
        }

        // Left to right scrolling: translates from -halfWidth towards 0
        track.style.transform = `translate3d(${offset - halfWidth}px, 0, 0)`;
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [shouldReduceMotion]);

  return (
    <section className="pt-4 sm:pt-8 lg:pt-14 pb-3 sm:pb-6 lg:pb-10 bg-[#FAF6F4] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3 sm:mb-6 text-center sm:text-left">
        <ScrollReveal direction="up" distance={18} duration={0.55} className="max-w-3xl lg:max-w-4xl xl:max-w-5xl">
          {/* Standardized Eyebrow: — EXPLORE OUR APPAREL COLLECTIONS — */}
          <div className="inline-flex items-center justify-center sm:justify-start gap-2 sm:gap-2.5 mb-2.5 sm:mb-3 mx-auto sm:mx-0">
            <span className="w-5 sm:w-6 h-[1.5px] bg-[#80011F] rounded-full inline-block" />
            <span className="text-xs sm:text-sm font-heading font-extrabold uppercase tracking-widest text-[#80011F]">
              {eyebrow}
            </span>
            <span className="w-5 sm:w-6 h-[1.5px] bg-[#80011F] rounded-full inline-block" />
          </div>

          {/* Section Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-heading font-black tracking-tight text-charcoal-900 leading-[1.12]">
            {heading ? (
              <span>{heading}</span>
            ) : (
              <>
                <span className="block">Custom Apparel Solutions</span>
                <span className="text-[#80011F] block">For Every Industry</span>
              </>
            )}
          </h2>

          {/* Subtitle: Extended naturally across desktop width, eliminating empty space */}
          <p className="text-sm sm:text-base md:text-[18px] lg:text-[19px] text-charcoal-600 font-normal mt-3 max-w-2xl lg:max-w-4xl xl:max-w-5xl leading-relaxed mx-auto sm:mx-0">
            {description}
          </p>
        </ScrollReveal>
      </div>

      {/* Auto-scrolling infinite product marquee */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-6 lg:gap-7 py-2 will-change-transform"
          style={{ width: 'max-content' }}
        >
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[235px] sm:w-[250px] md:w-[270px] lg:w-[290px] shrink-0"
              onMouseEnter={() => {
                isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                isHoveredRef.current = false;
              }}
            >
              <Link
                to={`/category/${item.category}`}
                className="group block p-1.5 sm:p-2.5 hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="relative h-[235px] sm:h-[250px] md:h-[275px] lg:h-[295px] w-full flex items-center justify-center mb-2 sm:mb-3 overflow-hidden bg-transparent">
                  <img
                    src={HOMEPAGE_CARD_IMAGES[item.category] ?? item.image}
                    alt={HOMEPAGE_CARD_TITLES[item.category] ?? item.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                    loading="eager"
                    decoding="async"
                  />
                  {/* Arrow on image top corner without background color and border, visible only on hover */}
                  <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 text-burgundy-700 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0.5 pointer-events-none">
                    <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
                  </div>
                </div>
                <div className="space-y-1 text-center">
                  <div className="min-h-[2.25rem] sm:min-h-[2.75rem] flex items-center justify-center">
                    <h3 className="font-heading font-bold text-base sm:text-lg text-charcoal-900 group-hover:text-burgundy-700 transition-colors leading-snug">
                      {HOMEPAGE_CARD_TITLES[item.category] ?? item.name}
                    </h3>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
