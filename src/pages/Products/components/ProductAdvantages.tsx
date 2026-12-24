import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Layers, Palette, Truck } from 'lucide-react';
import { useCmsContent } from '@/hooks/useCmsContent';

const ADVANTAGES = [
  { icon: Sparkles, title: 'Quality Apparel & Fabric' },
  { icon: Layers, title: 'Bulk Apparel Production' },
  { icon: Palette, title: 'Custom Branding Solutions' },
  { icon: Truck, title: 'Pan India Apparel Supply' },
];

export const ProductAdvantages: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { getSectionList } = useCmsContent();
  const cmsItems = getSectionList<{ title: string }>('products', 'advantages', 'items', []);
  const items = ADVANTAGES.map((adv, idx) => ({
    ...adv,
    title: cmsItems[idx]?.title || adv.title,
  }));

  return (
    <div className="relative mt-3 lg:-mt-8 z-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="lg:bg-[#FAF6F4] lg:rounded-3xl px-0 py-3 lg:px-8 lg:py-5 lg:border lg:border-[#80011F]/10"
      >
        {/* Mobile: Continuous single-row auto-scroll without card border or background */}
        <div className="lg:hidden w-full overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="animate-clients-ltr-mobile items-center shrink-0" style={{ animationDuration: '28s' }}>
            {[...items, ...items].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={`mob-adv-${item.title}-${index}`} className="pr-8 shrink-0">
                  <div className="flex items-center gap-2.5 text-left whitespace-nowrap">
                    <Icon className="w-4 h-4 shrink-0 text-[#80011F] stroke-[1.75]" />
                    <span className="text-xs sm:text-sm font-heading font-medium text-charcoal-900 leading-snug">
                      {item.title}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop: Preserved 4-column horizontal layout */}
        <div className="hidden lg:flex lg:items-center lg:justify-between gap-6">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <React.Fragment key={item.title}>
                <div className="flex items-center gap-3 text-left group min-w-0">
                  <Icon className="w-5 h-5 shrink-0 text-[#80011F] stroke-[1.75] transition-transform duration-300 group-hover:scale-110" />
                  <h2 className="text-sm sm:text-[15px] font-heading font-medium text-charcoal-900 group-hover:text-burgundy-700 transition-colors leading-snug">
                    {item.title}
                  </h2>
                </div>

                {index < items.length - 1 && (
                  <div className="w-[1px] h-7 bg-[#80011F]/15 shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default ProductAdvantages;
