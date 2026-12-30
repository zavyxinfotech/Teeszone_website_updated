import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Shirt, Layers, GraduationCap, Calendar, Trophy } from 'lucide-react';
import { ProductCategoryCard, CategoryCardData } from './ProductCategoryCard';
import { useCmsContent } from '@/hooks/useCmsContent';

const CATEGORIES: CategoryCardData[] = [
  {
    id: 'corporate',
    title: 'Corporate Polo T-shirts',
    description: 'Custom polo T-shirts with fabric, collar, placket and logo branding options.',
    image: '/assets/images/home/collection-corporate-polo.webp',
    icon: Shirt,
    link: '/category/corporate',
  },
  {
    id: 'blank',
    title: 'Blank Apparel Wholesale',
    description: 'Bulk unbranded T-shirts, polos and hoodies with wholesale packing options.',
    image: '/assets/images/home/collection-blank.webp',
    icon: Layers,
    link: '/category/blank',
  },
  {
    id: 'promotional',
    title: 'Promotional & Event T-shirts',
    description: 'Custom event T-shirts with screen or DTF printing aligned to event dates.',
    image: '/assets/images/home/collection-promotional.webp',
    icon: Calendar,
    link: '/category/promotional-events',
  },
  {
    id: 'school',
    title: 'School / Institutional Apparel',
    description: 'Uniforms and house T-shirts with crest branding and repeat-order support.',
    image: '/assets/images/home/collection-school.webp',
    icon: GraduationCap,
    link: '/category/school',
  },
  {
    id: 'sports',
    title: 'Sportswear',
    description: 'Performance jerseys and athletic team kits with sublimation or crest branding.',
    image: '/assets/images/home/collection-sports.webp',
    icon: Trophy,
    link: '/category/sports-academics',
  },
];

interface ProductGridProps {
  onRequestQuote?: (title: string) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ onRequestQuote }) => {
  const shouldReduceMotion = useReducedMotion();
  const { products: cmsProducts, getSectionText } = useCmsContent();
  const eyebrow = getSectionText('products', 'product_grid', 'eyebrow', 'OUR APPAREL COLLECTION');
  const gridHeading = getSectionText('products', 'product_grid', 'heading', '');
  const gridDesc = getSectionText(
    'products',
    'product_grid',
    'description',
    'Discover branded apparel and custom clothing for corporate teams, institutions, promotional campaigns and sports.'
  );

  const collectionImageMap: Record<string, string> = {
    corporate: getSectionText('products', 'product_grid', 'corporateImage', ''),
    blank: getSectionText('products', 'product_grid', 'blankImage', ''),
    'promotional-events': getSectionText('products', 'product_grid', 'promotionalImage', ''),
    school: getSectionText('products', 'product_grid', 'schoolImage', ''),
    'sports-academics': getSectionText('products', 'product_grid', 'sportswearImage', ''),
  };

  const displayCategories: CategoryCardData[] =
    cmsProducts.length > 0
      ? cmsProducts.map((p) => {
          const fallback = CATEGORIES.find((c) => c.id === p.category_slug) || CATEGORIES[0];
          const gridImg = collectionImageMap[p.category_slug] || '';
          return {
            id: p.slug || String(p.id),
            title: p.name || fallback.title,
            description: p.tagline || p.description || fallback.description,
            image: gridImg || p.image || fallback.image,
            icon: fallback.icon,
            link: `/category/${p.category_slug || fallback.id}`,
          };
        })
      : CATEGORIES.map((c) => ({
          ...c,
          image: collectionImageMap[c.link.replace('/category/', '')] || c.image,
        }));

  return (
    <section
      id="our-products"
      className="relative w-full py-16 sm:py-20 lg:py-28 bg-[#FAF6F4] select-none overflow-hidden"
      aria-label="TeesZone Product Range"
    >
      {/* Background Soft Ambient Accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-[#80011F]/[0.025] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-[550px] h-[550px] bg-[#80011F]/[0.03] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center space-y-3 mb-12 sm:mb-16 max-w-2xl mx-auto"
        >
          {/* Eyebrow Label with Delicate Burgundy Accent Lines matching Home Page */}
          <div className="flex items-center justify-center gap-3">
            <span className="w-8 h-[1.5px] bg-burgundy-700/35 rounded-full" />
            <span className="text-xs sm:text-sm font-heading font-extrabold uppercase tracking-widest text-burgundy-700 block">
              {eyebrow}
            </span>
            <span className="w-8 h-[1.5px] bg-burgundy-700/35 rounded-full" />
          </div>

          {/* Main Headline matching Home Page */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-heading font-black tracking-tight text-charcoal-900 leading-[1.12]">
            {gridHeading ? (
              gridHeading
            ) : (
              <>
                Explore Custom Apparel <span className="text-burgundy-700">for Every Need</span>
              </>
            )}
          </h2>

          {/* Subtitle Description matching Home Page */}
          <p className="text-base sm:text-lg text-charcoal-600 leading-relaxed max-w-xl mx-auto font-normal">
            {gridDesc}
          </p>
        </motion.div>

        {/* Editorial Product Cards Showcase: 2 columns on mobile, 3 columns on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8 items-stretch">
          {displayCategories.map((card, idx) => (
            <ProductCategoryCard
              key={card.id}
              card={card}
              index={idx}
              onRequestQuote={onRequestQuote}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductGrid;
