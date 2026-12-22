import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export interface CategoryCardData {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  link: string;
}

interface ProductCategoryCardProps {
  card: CategoryCardData;
  index: number;
  onRequestQuote?: (title: string) => void;
}

export const ProductCategoryCard: React.FC<ProductCategoryCardProps> = ({
  card,
  index,
  onRequestQuote: _onRequestQuote,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(card.link);
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: shouldReduceMotion ? 0 : 26,
        scale: shouldReduceMotion ? 1 : 0.96,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.1,
        ease: 'easeOut',
      }}
      whileHover={shouldReduceMotion ? {} : { y: -8 }}
      onClick={handleClick}
      className="group relative w-full h-[270px] xs:h-[300px] sm:h-[460px] lg:h-[520px] rounded-[20px] sm:rounded-[36px] bg-transparent border-0 flex flex-col justify-between transition-all duration-300 cursor-pointer overflow-hidden p-3 sm:p-6"
    >
      {/* 1. Integrated Card Background Artwork with Burgundy Flowing Wave & Arch */}
      <img
        src="/assets/images/products/card-bg-artwork.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
        loading={index < 3 ? 'eager' : 'lazy'}
        decoding="async"
      />

      {/* 2. Main Central Visual: Product Showcase Image */}
      <div className="relative z-10 w-full flex-1 min-h-0 flex items-center justify-center overflow-hidden pt-1 sm:pt-2 pb-1 sm:pb-2">
        <motion.img
          src={card.image}
          alt={`TeesZone ${card.title} custom apparel`}
          whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full h-full max-h-[165px] xs:max-h-[185px] sm:max-h-[330px] lg:max-h-[360px] object-contain object-center rounded-2xl pointer-events-none select-none drop-shadow-[0_12px_22px_rgba(0,0,0,0.09)]"
          loading={index < 3 ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>

      {/* 3. Bottom Content Row: Complete Product Name and Circular Cream/Ivory Arrow Button */}
      <div className="relative z-20 flex items-center justify-between gap-2 sm:gap-3 pt-2 sm:pt-3.5">
        <div className="text-left flex-1 min-w-0">
          <h3 className="text-[13px] xs:text-[14px] sm:text-lg font-heading font-bold text-charcoal-900 tracking-tight leading-snug group-hover:text-burgundy-700 transition-colors duration-200 break-words">
            {card.title}
          </h3>
        </div>

        {/* Circular Cream/Ivory Arrow Button with Deep Burgundy Icon */}
        <div className="w-7 h-7 sm:w-11 sm:h-11 rounded-full bg-[#FFF7ED] border border-[#80011F]/20 text-[#80011F] flex items-center justify-center shrink-0 shadow-md shadow-[#80011F]/10 transition-all duration-300 group-hover:bg-[#FFEED9] group-hover:border-[#80011F]/40 group-hover:scale-110">
          <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#80011F] transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCategoryCard;
