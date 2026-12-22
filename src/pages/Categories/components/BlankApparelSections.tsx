import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Package,
  Truck,
  CreditCard,
  Ruler,
  Sparkles,
  ChevronDown,
  ArrowRight,
  Palette,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/common/animations';
import { BlankApparelShowcase3D } from './BlankApparelShowcase3D';
import {
  BLANK_WHOLESALE_POLICIES,
  BLANK_APPAREL_FAQS,
} from '@/data/blankApparelCatalog';

interface BlankApparelSectionsProps {
  onQuoteClick: () => void;
}

const POLICY_ICONS = [
  Package,
  Sparkles,
  Ruler,
  CreditCard,
  Layers,
  Truck,
  Truck,
  Palette,
] as const;

export const BlankApparelSections: React.FC<BlankApparelSectionsProps> = ({ onQuoteClick }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <>
      {/* B, C, D & PART 5 — CINEMATIC 3D BLANK APPAREL CATALOGUE */}
      <BlankApparelShowcase3D />

      {/* PART 6 — BLANK APPAREL PACKING, PAYMENT & ORDER INFORMATION */}
      <section
        aria-labelledby="blank-policies-heading"
        className="py-14 sm:py-18 bg-[#FAF7F2] border-y border-burgundy-100/60"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <ScrollReveal direction="up" distance={18} className="max-w-3xl">
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-3.5 py-1 rounded-full inline-block">
              CATALOGUE TERMS &amp; ORDERING DETAILS
            </span>
            <h2
              id="blank-policies-heading"
              className="text-2xl sm:text-3xl font-heading font-bold text-charcoal-900 mt-2.5"
            >
              Blank Apparel Packing, Payment &amp; Order Information
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600 mt-1.5 leading-relaxed">
              Catalogue guidelines covering packing format, ready-garment customization, sizing
              tolerance, payment terms, dispatch and production line timelines.
            </p>
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.05} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {BLANK_WHOLESALE_POLICIES.map((item, idx) => {
              const Icon = POLICY_ICONS[idx % POLICY_ICONS.length];
              return (
                <StaggerItem
                  key={item.title}
                  direction="up"
                  className="bg-white rounded-2xl p-5 border border-burgundy-100/80 shadow-2xs flex flex-col tz-hover-lift hover:border-burgundy-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-burgundy-50 flex items-center justify-center text-burgundy-700 mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-charcoal-900">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-600 mt-1.5 leading-relaxed">
                    {item.detail}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* FAQS */}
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
                  Frequently Asked Questions About Blank Apparel Wholesale
                </h2>
              </div>

              <div className="space-y-3.5">
                {BLANK_APPAREL_FAQS.map((faq, idx) => {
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
                <Link to="/category/corporate-uniforms" className="hover:underline underline-offset-4">
                  Custom Corporate Uniforms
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
