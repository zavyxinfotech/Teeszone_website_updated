import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/common/animations';
import { AeroSoftFabricShowcase } from './AeroSoftFabricShowcase';
import { AeroSoftSpecsInfographic } from './AeroSoftSpecsInfographic';
import { AeroSoftColoursSection } from './AeroSoftColoursSection';
import { CorporateApplicationsCarousel } from './CorporateApplicationsCarousel';
import { AEROSOFT_FAQS } from '@/data/aerosoftPolo';

interface AeroSoftPoloSectionsProps {
  onQuoteClick: () => void;
}

export const AeroSoftPoloSections: React.FC<AeroSoftPoloSectionsProps> = ({ onQuoteClick }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <>
      {/* 2. AEROSOFT FABRIC FEATURES — CINEMATIC 3D SHOWCASE */}
      <AeroSoftFabricShowcase />

      {/* 3. PRODUCT SPECIFICATIONS & CUSTOM LOGO INFOGRAPHIC */}
      <AeroSoftSpecsInfographic onQuoteClick={onQuoteClick} />

      {/* 4. EXACT AEROSOFT 20-COLOUR PEACOCK-FAN PALETTE */}
      <AeroSoftColoursSection onQuoteClick={onQuoteClick} />

      {/* 7. CORPORATE APPLICATIONS */}
      <section
        aria-labelledby="aerosoft-applications-heading"
        className="py-10 sm:py-12 lg:py-14 bg-[#FFFDF9]"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Badge, Heading & Description */}
            <div className="lg:col-span-5 space-y-3 text-left">
              <span className="text-[11px] sm:text-xs font-heading font-bold uppercase tracking-[0.2em] text-[#80011F] inline-flex items-center gap-2.5">
                <span className="w-6 h-[1.5px] bg-[#80011F]/40 rounded-full" />
                <span>INDUSTRY APPLICATIONS</span>
                <span className="w-6 h-[1.5px] bg-[#80011F]/40 rounded-full" />
              </span>
              <h2
                id="aerosoft-applications-heading"
                className="text-2xl sm:text-3xl xl:text-[36px] font-heading font-bold text-charcoal-900 leading-[1.15]"
              >
                Corporate Polo T-Shirts for Every Professional Environment
              </h2>
              <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed max-w-xl">
                Trusted custom corporate polo T-shirts engineered for diverse workplace teams,
                hospitality roles, retail floors, and branded corporate events.
              </p>
            </div>

            {/* Right Column: 3D Cylindrical Cards Carousel */}
            <div className="lg:col-span-7">
              <CorporateApplicationsCarousel />
            </div>
          </div>
        </div>
      </section>

      {/* 9. PRODUCT FAQ */}
      <section
        aria-labelledby="aerosoft-faq-heading"
        className="py-14 sm:py-18 bg-[#FAF7F2] border-t border-burgundy-100/60"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-start">
            {/* Left: 3D FAQ Illustration */}
            <ScrollReveal direction="scale" duration={0.65} className="lg:col-span-5 flex justify-center items-center lg:sticky lg:top-28">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/images/faq-3d-illustration.webp"
                alt="AeroSoft Polo T-Shirts Frequently Asked Questions Illustration"
                className="w-full max-w-[400px] sm:max-w-[460px] lg:max-w-full h-auto object-contain drop-shadow-md select-none transition-transform duration-500 hover:scale-[1.03]"
              />
            </ScrollReveal>

            {/* Right: All 11 SEO FAQs */}
            <ScrollReveal direction="up" distance={20} delay={0.1} className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-3.5 py-1 rounded-full inline-block">
                  AEROSOFT POLO FAQs
                </span>
                <h2
                  id="aerosoft-faq-heading"
                  className="text-2xl sm:text-3xl font-heading font-bold text-charcoal-900 mt-2"
                >
                  Frequently Asked Questions About AeroSoft Polo T-Shirts
                </h2>
              </div>

              <div className="space-y-3">
                {AEROSOFT_FAQS.map((faq, idx) => {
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
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 10. FINAL BULK ENQUIRY CTA */}
      <section
        aria-labelledby="aerosoft-final-cta-heading"
        className="py-12 sm:py-16 bg-[#FFFDF9] border-t border-burgundy-100/60"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={20} className="bg-white rounded-3xl p-7 sm:p-10 lg:p-12 border border-burgundy-100 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-3.5 py-1 rounded-full inline-block">
                BULK POLO UNIFORM ENQUIRY
              </span>
              <h2
                id="aerosoft-final-cta-heading"
                className="text-2xl sm:text-3xl font-heading font-bold text-charcoal-900"
              >
                Create Custom Corporate Polo T-Shirts for Your Team
              </h2>
              <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
                Looking for professional branded polo T-shirts for your organization? Connect with
                TeesZone to discuss your preferred colours, fit, customization, and bulk
                requirements.
              </p>
              <div className="pt-1 flex flex-wrap gap-4 text-xs font-heading font-semibold text-burgundy-700">
                <Link to="/products" className="hover:underline underline-offset-4">
                  All Apparel Collections
                </Link>
                <Link to="/category/corporate-uniforms" className="hover:underline underline-offset-4">
                  Custom Corporate Uniforms
                </Link>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={onQuoteClick}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-semibold text-sm shadow-soft hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>Request Bulk Quotation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <Link
                to="/contact?product=Corporate%20Polo%20T-shirts&mode=inquiry"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white hover:bg-burgundy-50 text-burgundy-700 border border-burgundy-700/50 font-heading font-semibold text-sm shadow-2xs transition-all text-center"
              >
                Enquire About Customization
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </>
  );
};
