import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Shirt,
  ChevronDown,
  ArrowRight,
  Award,
  Layers,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { BlankApparelShowcase3D } from './BlankApparelShowcase3D';
import { BLANK_APPAREL_FAQS } from '@/data/blankApparelCatalog';
import { useCmsContent } from '@/hooks/useCmsContent';

interface BlankApparelSectionsProps {
  onQuoteClick: () => void;
}

const BLANK_CINEMATIC_CATEGORIES = [
  {
    id: 'round-neck',
    title: 'Blank Round Neck T-Shirts',
    subtitle: 'Combed cotton & single jersey essentials ready for custom printing.',
    icon: Shirt,
    shape: 'rounded-[32px] rounded-tr-[68px]',
    proportionClass: 'lg:col-span-5 lg:min-h-[250px]',
  },
  {
    id: 'polo',
    title: 'Blank Polo T-Shirts',
    subtitle: 'Structured piqué & blend polos built for branding and uniforms.',
    icon: Award,
    shape: 'rounded-[40px] rounded-bl-[72px]',
    proportionClass: 'lg:col-span-4 lg:min-h-[280px] lg:-mt-4',
  },
  {
    id: 'hoodies',
    title: 'Premium Blank Hoodies',
    subtitle: 'Heavyweight fleece & loopknit silhouettes for retail and merch.',
    icon: Layers,
    shape: 'rounded-[36px] rounded-tl-[68px]',
    proportionClass: 'lg:col-span-3 lg:min-h-[240px] lg:mt-4',
  },
] as const;

const BlankCinematicCard: React.FC<{
  item: (typeof BLANK_CINEMATIC_CATEGORIES)[number];
  index: number;
  shouldReduceMotion: boolean;
}> = ({ item, index, shouldReduceMotion }) => {
  const Icon = item.icon;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 220, damping: 24 });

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
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className={item.proportionClass}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={shouldReduceMotion ? undefined : { y: -6 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
        style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`group relative h-full overflow-hidden ${item.shape} bg-white border border-[#E8D8DC] hover:border-[#800020] p-6 sm:p-7 shadow-[0_14px_34px_-14px_rgba(27,42,74,0.14)] hover:shadow-[0_24px_48px_-14px_rgba(128,0,32,0.22)] transition-all duration-300 flex flex-col justify-between`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-[#FAF6F4] border border-[#800020]/10 transition-transform duration-500 group-hover:scale-125"
        />
        <div className="relative z-10">
          <motion.div
            initial={shouldReduceMotion ? false : { rotate: -12, scale: 0.85 }}
            whileInView={{ rotate: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12 + index * 0.12 }}
            className="w-12 h-12 rounded-2xl bg-[#FAF6F4] border border-[#800020]/15 text-[#800020] flex items-center justify-center mb-5 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
          >
            <Icon className="w-5 h-5 stroke-[1.8]" />
          </motion.div>
          <h3 className="font-heading font-bold text-lg sm:text-xl text-[#1B2A4A] group-hover:text-[#800020] transition-colors leading-snug">
            {item.title}
          </h3>
          <p className="text-sm text-[#475569] mt-2 leading-relaxed">{item.subtitle}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const BlankApparelSections: React.FC<BlankApparelSectionsProps> = ({ onQuoteClick }) => {
  const { isSectionEnabled, getSectionText, getSectionList } = useCmsContent();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const specsHeading = getSectionText(
    'blank',
    'specifications',
    'heading',
    'Frequently Asked Questions About Blank Apparel Wholesale'
  );
  const cmsBlankFaqs = getSectionList<{ question: string; answer: string }>(
    'blank',
    'specifications',
    'faqs',
    []
  );
  const faqList = cmsBlankFaqs.length > 0 ? cmsBlankFaqs : BLANK_APPAREL_FAQS;

  return (
    <>
      {/* B, C, D & PART 5 — CINEMATIC 3D BLANK APPAREL CATALOGUE */}
      {isSectionEnabled('blank', 'wholesale_showcase') && <BlankApparelShowcase3D />}

      {/* PART 6 — BLANK APPAREL – WHOLESALE CINEMATIC SHOWCASE */}
      <section
        aria-labelledby="blank-policies-heading"
        className="py-14 sm:py-18 bg-[#FAF6F4] border-y border-burgundy-100/60"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-2.5"
          >
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-[#800020] bg-white border border-[#800020]/15 px-3.5 py-1 rounded-full inline-block">
              BLANK APPAREL – WHOLESALE
            </span>
            <h2
              id="blank-policies-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#1B2A4A]"
            >
              Premium Blank Apparel for Wholesale Buyers
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              We supply blank garments for apparel brands, garment resellers, printing businesses,
              merchandise companies and wholesale buyers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {BLANK_CINEMATIC_CATEGORIES.map((item, idx) => (
              <BlankCinematicCard
                key={item.id}
                item={item}
                index={idx}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base font-medium text-[#1B2A4A] bg-white/80 border border-[#E8D8DC] rounded-2xl px-5 py-3.5 w-fit"
          >
            Our blank apparel collections offer different fabric options, GSM specifications,
            colours and sizes.
          </motion.p>
        </div>
      </section>

      {/* FAQS */}
      {isSectionEnabled('blank', 'specifications') && (
      <section
        aria-labelledby="blank-faq-heading"
        className="py-14 sm:py-18 bg-[#FAF7F2]"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-center">
            <div className="lg:col-span-5 flex justify-center items-center">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/images/faq-3d-illustration.webp"
                alt="Blank Apparel Wholesale Frequently Asked Questions Illustration"
                className="w-full max-w-[420px] sm:max-w-[480px] lg:max-w-full h-auto object-contain drop-shadow-md select-none"
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-3.5 py-1 rounded-full inline-block">
                  WHOLESALE BLANK FAQs
                </span>
                <h2
                  id="blank-faq-heading"
                  className="text-2xl sm:text-3xl font-heading font-bold text-charcoal-900 mt-2"
                >
                  {specsHeading}
                </h2>
              </div>

              <div className="space-y-3.5">
                {faqList.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.question}
                      className="bg-white rounded-2xl border border-burgundy-100/80 overflow-hidden shadow-2xs transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between p-5 text-left font-heading font-bold text-sm sm:text-base text-charcoal-900 hover:text-burgundy-700 transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-burgundy-700 transition-transform duration-200 shrink-0 ml-4 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-charcoal-600 leading-relaxed border-t border-burgundy-50">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* PART 7 — BLANK APPAREL WHOLESALE CTA */}
      <section
        aria-labelledby="blank-final-cta-heading"
        className="py-12 sm:py-16 bg-[#FFFDF9] border-t border-burgundy-100/60"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-7 sm:p-10 lg:p-12 border border-burgundy-100 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-3.5 py-1 rounded-full inline-block">
                WHOLESALE BLANK ORDERS
              </span>
              <h2
                id="blank-final-cta-heading"
                className="text-2xl sm:text-3xl font-heading font-bold text-charcoal-900"
              >
                Source Blank Apparel for Your Brand
              </h2>
              <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
                Looking for wholesale blank T-shirts, oversized apparel, polos or hoodies? Explore
                available styles, fabric options, colours and quantities with TeesZone to find
                suitable apparel for your brand, printing business or resale requirements.
              </p>
              <div className="pt-1 flex flex-wrap gap-4 text-xs font-heading font-semibold text-burgundy-700">
                <Link to="/products" className="hover:underline underline-offset-4">
                  Explore All Products
                </Link>
                <Link to="/category/corporate" className="hover:underline underline-offset-4">
                  Corporate Polo T-Shirts
                </Link>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <Button
                variant="primary"
                size="md"
                onClick={onQuoteClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-semibold text-sm shadow-soft"
              >
                <span>Get a Wholesale Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Link
                to="/contact?product=Blank%20Apparel&mode=inquiry"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white hover:bg-burgundy-50 text-burgundy-700 border border-burgundy-700/50 font-heading font-semibold text-sm shadow-2xs transition-all text-center"
              >
                Enquire About Bulk Orders
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
