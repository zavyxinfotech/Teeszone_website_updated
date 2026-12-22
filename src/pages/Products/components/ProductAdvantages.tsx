import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Layers, Palette, Truck } from 'lucide-react';

const ADVANTAGES = [
  { icon: Sparkles, title: 'Quality Apparel & Fabric' },
  { icon: Layers, title: 'Bulk Apparel Production' },
  { icon: Palette, title: 'Custom Branding Solutions' },
  { icon: Truck, title: 'Pan India Apparel Supply' },
];

export const ProductAdvantages: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative -mt-6 sm:-mt-8 z-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="bg-[#FAF6F4] rounded-2xl sm:rounded-3xl px-5 py-4 sm:px-8 sm:py-5 border border-[#80011F]/10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between gap-4 lg:gap-6">
          {ADVANTAGES.map((item, index) => {
            const Icon = item.icon;
            return (
              <React.Fragment key={item.title}>
                <div className="flex items-center gap-3 text-left group min-w-0">
                  <Icon className="w-5 h-5 shrink-0 text-[#80011F] stroke-[1.75] transition-transform duration-300 group-hover:scale-110" />
                  <h2 className="text-sm sm:text-[15px] font-heading font-medium text-charcoal-900 group-hover:text-burgundy-700 transition-colors leading-snug">
                    {item.title}
                  </h2>
                </div>

                {index < ADVANTAGES.length - 1 && (
                  <div className="hidden lg:block w-[1px] h-7 bg-[#80011F]/15 shrink-0" />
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
