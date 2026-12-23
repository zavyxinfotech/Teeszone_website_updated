import React from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Layers,
  Palette,
  PenTool,
  Printer,
  Shirt,
  SlidersHorizontal,
} from 'lucide-react';

interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  featured?: boolean;
  colSpanClass: string;
  shapeClass: string;
  surfaceClass: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'custom-colours',
    title: 'Custom Garment Colours',
    description: "Select garment colours to complement your organisation's brand identity.",
    icon: Palette,
    featured: true,
    colSpanClass: 'md:col-span-2 lg:col-span-6',
    shapeClass: 'rounded-[30px] rounded-tr-[64px]',
    surfaceClass: 'bg-gradient-to-br from-white via-[#FFFDF9] to-[#FDF2F4]',
  },
  {
    id: 'logo-printing',
    title: 'Logo Printing',
    description: 'Custom logo printing to showcase your brand across apparel.',
    icon: Printer,
    colSpanClass: 'md:col-span-1 lg:col-span-3',
    shapeClass: 'rounded-[26px] rounded-bl-[52px]',
    surfaceClass: 'bg-white/95',
  },
  {
    id: 'embroidery',
    title: 'Embroidery',
    description: 'Detailed embroidered branding for a refined and professional finish.',
    icon: Award,
    colSpanClass: 'md:col-span-1 lg:col-span-3',
    shapeClass: 'rounded-[26px] rounded-tl-[52px]',
    surfaceClass: 'bg-[#FFFDF9]',
  },
  {
    id: 'front-back-branding',
    title: 'Front & Back Branding',
    description: 'Customised branding placements on the front and back of garments.',
    icon: Shirt,
    colSpanClass: 'md:col-span-1 lg:col-span-3',
    shapeClass: 'rounded-[26px] rounded-br-[48px]',
    surfaceClass: 'bg-[#FFFDF9]',
  },
  {
    id: 'customised-designs',
    title: 'Customised Garment Designs',
    description: 'Apparel designs tailored to your requirements and preferences.',
    icon: PenTool,
    colSpanClass: 'md:col-span-1 lg:col-span-3',
    shapeClass: 'rounded-[26px] rounded-tr-[48px]',
    surfaceClass: 'bg-white/95',
  },
  {
    id: 'fabric-gsm',
    title: 'Fabric & GSM Selection',
    description: 'Choose suitable fabric options and GSM specifications based on product requirements.',
    icon: Layers,
    colSpanClass: 'md:col-span-1 lg:col-span-3',
    shapeClass: 'rounded-[26px] rounded-bl-[48px]',
    surfaceClass: 'bg-white/95',
  },
  {
    id: 'size-colour-combos',
    title: 'Size & Colour Combinations',
    description: 'Coordinate garment sizes and colours to accommodate different team requirements.',
    icon: SlidersHorizontal,
    colSpanClass: 'md:col-span-1 lg:col-span-3',
    shapeClass: 'rounded-[26px] rounded-tl-[48px]',
    surfaceClass: 'bg-[#FFFDF9]',
  },
];

interface CapabilityCardProps {
  item: CapabilityItem;
  index: number;
  shouldReduceMotion: boolean;
}

const CapabilityBentoCard: React.FC<CapabilityCardProps> = ({
  item,
  index,
  shouldReduceMotion,
}) => {
  const Icon = item.icon;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 220, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : item.featured
            ? { opacity: 0, y: 24, scale: 0.94 }
            : { opacity: 0, y: 26, scale: 0.96 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.56, delay: 0.08 + index * 0.075, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className={item.colSpanClass}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={shouldReduceMotion ? undefined : { y: -5 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
        style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`group relative h-full overflow-hidden ${item.shapeClass} ${item.surfaceClass} border ${
          item.featured
            ? 'border-[#800020]/25 p-6 sm:p-8 shadow-[0_18px_40px_-14px_rgba(128,0,32,0.16)]'
            : 'border-[#E8D8DC] p-5 sm:p-6 shadow-[0_12px_28px_-14px_rgba(27,42,74,0.1)]'
        } hover:border-[#800020] hover:shadow-[0_22px_46px_-14px_rgba(128,0,32,0.22)] transition-all duration-300 flex flex-col justify-between`}
      >
        {/* Subtle Decorative Corner Accent */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -right-8 -bottom-8 rounded-full transition-transform duration-500 group-hover:scale-125 ${
            item.featured
              ? 'w-36 h-36 bg-[#800020]/[0.06]'
              : 'w-24 h-24 bg-[#FAF6F4] border border-[#800020]/10'
          }`}
        />

        <div className="relative z-10 flex flex-col h-full justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div
              className={`rounded-2xl flex items-center justify-center border border-[#800020]/15 text-[#800020] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${
                item.featured
                  ? 'w-13 h-13 bg-[#800020] text-white border-transparent shadow-sm'
                  : 'w-11 h-11 bg-[#FAF6F4]'
              }`}
            >
              <Icon className="w-5 h-5 stroke-[1.85]" />
            </div>

            {item.featured && (
              <div className="flex items-center gap-1.5 pt-1" aria-hidden="true">
                <span className="w-3.5 h-3.5 rounded-full bg-[#800020] ring-2 ring-white shadow-2xs" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#1B2A4A] ring-2 ring-white shadow-2xs" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#D4AF37] ring-2 ring-white shadow-2xs" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#FAF6F4] border border-[#D9C7B8] ring-2 ring-white shadow-2xs" />
              </div>
            )}
          </div>

          <div>
            <h3
              className={`font-heading font-bold text-[#1B2A4A] group-hover:text-[#800020] transition-colors leading-snug ${
                item.featured ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
              }`}
            >
              {item.title}
            </h3>
            <p
              className={`text-[#475569] leading-relaxed mt-2 ${
                item.featured ? 'text-sm sm:text-base max-w-xl' : 'text-xs sm:text-sm'
              }`}
            >
              {item.description}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

interface ManufacturingShowcase3DProps {
  onOpenQuote?: () => void;
}

export const ManufacturingShowcase3D: React.FC<ManufacturingShowcase3DProps> = ({
  onOpenQuote,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-labelledby="customisation-capabilities-heading"
      className="relative w-full bg-gradient-to-b from-[#FAF6F4] via-[#FFFDF9] to-[#FAF6F4] py-14 sm:py-18 lg:py-22 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5"
        >
          <div className="max-w-3xl space-y-2.5">
            <span className="text-xs sm:text-sm font-heading font-extrabold uppercase tracking-widest text-[#800020] block">
              OUR CAPABILITIES
            </span>
            <h2
              id="customisation-capabilities-heading"
              className="text-2xl sm:text-4xl lg:text-[42px] font-heading font-black tracking-tight leading-[1.14] text-[#1B2A4A]"
            >
              CUSTOMISATION CAPABILITIES FOR EVERY APPAREL REQUIREMENT
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#334155] leading-relaxed">
              We understand that apparel is more than a garment. It is an extension of an
              organisation&apos;s identity.
            </p>
            <p className="text-xs sm:text-sm font-heading font-semibold text-[#800020] pt-0.5">
              Depending on the product and specifications, our customisation solutions include:
            </p>
          </div>

          {onOpenQuote ? (
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center gap-2 group cursor-pointer self-start lg:self-end shrink-0"
            >
              <span className="text-xs sm:text-sm font-heading font-bold tracking-wider uppercase text-[#1B2A4A] group-hover:text-[#800020] transition-colors">
                Request a Quote
              </span>
              <span className="w-8 h-8 rounded-full bg-white border border-[#800020]/20 flex items-center justify-center text-[#800020] group-hover:bg-[#800020] group-hover:text-white transition-all duration-300 shadow-2xs">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          ) : (
            <Link
              to="/contact?mode=quote"
              className="inline-flex items-center gap-2 group self-start lg:self-end shrink-0"
            >
              <span className="text-xs sm:text-sm font-heading font-bold tracking-wider uppercase text-[#1B2A4A] group-hover:text-[#800020] transition-colors">
                Request a Quote
              </span>
              <span className="w-8 h-8 rounded-full bg-white border border-[#800020]/20 flex items-center justify-center text-[#800020] group-hover:bg-[#800020] group-hover:text-white transition-all duration-300 shadow-2xs">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          )}
        </motion.div>

        {/* 7-Card Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {CAPABILITIES.map((item, idx) => (
            <CapabilityBentoCard
              key={item.id}
              item={item}
              index={idx}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>

        {/* Closing Description */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-center text-sm sm:text-base font-medium text-[#1B2A4A] bg-white/85 border border-[#E8D8DC] rounded-2xl px-5 py-3.5 max-w-3xl mx-auto shadow-2xs"
        >
          Every requirement is evaluated according to product specifications, quantity and
          customisation feasibility.
        </motion.p>
      </div>
    </section>
  );
};

export default ManufacturingShowcase3D;
