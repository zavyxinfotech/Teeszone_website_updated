import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shirt,
  Sparkles,
  ChevronDown,
  ArrowRight,
  X,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/common/animations';
import { WorkplaceEcosystem } from './WorkplaceEcosystem';
import { CorporatePoloSpecsChevron } from './CorporatePoloSpecsChevron';
import {
  CORPORATE_GARMENT_CATEGORIES,
  CORPORATE_CUSTOMIZATION_OPTIONS,
  CORPORATE_UNIFORMS_FAQS,
  AEROSOFT_BROCHURE_SIZE_CHART,
} from '@/data/corporateUniforms';

interface CorporateUniformsSectionsProps {
  onQuoteClick: () => void;
}

const FILTERED_CUSTOMIZATION_OPTIONS = CORPORATE_CUSTOMIZATION_OPTIONS.filter(
  (opt) =>
    opt.id !== 'colour-selection' &&
    opt.id !== 'size-selection' &&
    opt.id !== 'custom-enquiry'
);

export const CorporateUniformsSections: React.FC<CorporateUniformsSectionsProps> = ({
  onQuoteClick,
}) => {
  const [selectedGarmentId, setSelectedGarmentId] = useState<string>(
    CORPORATE_GARMENT_CATEGORIES[0].id
  );
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const selectedGarment =
    CORPORATE_GARMENT_CATEGORIES.find((g) => g.id === selectedGarmentId) ??
    CORPORATE_GARMENT_CATEGORIES[0];

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <>
      {/* B. CORPORATE UNIFORM SOLUTIONS FOR EVERY WORKPLACE */}
      <WorkplaceEcosystem />

      {/* Garment Categories */}
      <section className="py-12 sm:py-14 bg-[#FAF7F2]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={18} className="bg-white rounded-3xl p-6 sm:p-8 border border-burgundy-100 shadow-soft space-y-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-3.5 py-1 rounded-full inline-block mb-2">
                  GARMENT STYLES
                </span>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-heading font-extrabold text-charcoal-900 tracking-tight">
                  Garment <span className="text-burgundy-700">Categories</span>
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
                  Select a corporate garment category below to review suitability or submit an
                  availability and customization enquiry.
                </p>
              </div>
              <Link
                to={`/contact?product=${encodeURIComponent(
                  selectedGarment.id === 'polo-tshirts' ? 'Corporate Polo T-shirts' : 'Corporate Uniforms'
                )}&mode=inquiry&garment=${encodeURIComponent(selectedGarment.name)}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-semibold text-xs sm:text-sm transition-colors self-start"
              >
                <span>Enquire for {selectedGarment.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {CORPORATE_GARMENT_CATEGORIES.map((item) => {
                const isActive = item.id === selectedGarmentId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedGarmentId(item.id)}
                    className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex flex-col ${
                      isActive
                        ? 'bg-[#FAF7F2] border-burgundy-700 ring-2 ring-burgundy-700/15 shadow-2xs'
                        : 'bg-white border-burgundy-100/80 hover:border-burgundy-300'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-burgundy-50 flex items-center justify-center text-burgundy-700 mb-3">
                      <Shirt className="w-4 h-4" />
                    </div>
                    <h4 className="font-heading font-bold text-sm sm:text-base text-charcoal-900">
                      {item.name}
                    </h4>
                    <p className="text-xs text-charcoal-600 mt-1.5 leading-relaxed flex-1">
                      {item.description}
                    </p>
                    <span className="text-[11px] font-heading font-semibold text-burgundy-700 mt-3 block">
                      {item.fabricNote}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* C. CORPORATE POLO T-SHIRTS SPECIFICATIONS (3D Chevron Flow) */}
      <CorporatePoloSpecsChevron onOpenSizeChart={() => setIsSizeChartOpen(true)} />

      {/* E. CORPORATE UNIFORM CUSTOMIZATION */}
      <section
        id="corporate-customization"
        aria-labelledby="corp-customization-heading"
        className="py-14 sm:py-18 bg-[#FFFDF9] scroll-mt-24"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <ScrollReveal direction="up" distance={18} className="max-w-3xl">
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-3.5 py-1 rounded-full inline-block">
              UNIFORM CUSTOMIZATION
            </span>
            <h2
              id="corp-customization-heading"
              className="text-2xl sm:text-3xl lg:text-[36px] font-heading font-extrabold text-charcoal-900 mt-2.5 tracking-tight"
            >
              Custom Branding &amp;{' '}
              <span className="text-burgundy-700">Uniform Personalization</span>
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600 mt-2 leading-relaxed">
              Customize corporate apparel to reflect your brand identity through suitable garment
              selection, logo placement, and available printing or embroidery techniques.
            </p>
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.06} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {FILTERED_CUSTOMIZATION_OPTIONS.map((option) => (
              <StaggerItem
                key={option.id}
                direction="up"
                className="bg-white rounded-2xl p-5 border border-burgundy-100/80 shadow-2xs flex flex-col tz-hover-lift hover:border-burgundy-300"
              >
                <div className="w-9 h-9 rounded-full bg-burgundy-50 flex items-center justify-center text-burgundy-700 mb-3">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="font-heading font-bold text-base text-charcoal-900">
                  {option.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-600 mt-1.5 leading-relaxed">
                  {option.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* FAQS */}
      <section
        aria-labelledby="corp-uniform-faq-heading"
        className="py-14 sm:py-18 bg-[#FAF7F2]"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-center">
            <ScrollReveal direction="scale" duration={0.65} className="lg:col-span-5 flex justify-center items-center">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/images/faq-3d-illustration.webp"
                alt="Custom Corporate Uniforms Frequently Asked Questions Illustration"
                className="w-full max-w-[420px] sm:max-w-[480px] lg:max-w-full h-auto object-contain drop-shadow-md select-none transition-transform duration-500 hover:scale-[1.03]"
              />
            </ScrollReveal>

            <ScrollReveal direction="up" distance={20} delay={0.1} className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-3.5 py-1 rounded-full inline-block">
                  CORPORATE UNIFORM FAQs
                </span>
                <h2
                  id="corp-uniform-faq-heading"
                  className="text-2xl sm:text-3xl lg:text-[36px] font-heading font-extrabold text-charcoal-900 mt-2 tracking-tight"
                >
                  Frequently Asked Questions About{' '}
                  <span className="text-burgundy-700">Custom Corporate Uniforms</span>
                </h2>
              </div>

              <div className="space-y-3.5">
                {CORPORATE_UNIFORMS_FAQS.map((faq, idx) => {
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

      {/* G. CORPORATE UNIFORM CTA */}
      <section
        aria-labelledby="corp-final-cta-heading"
        className="py-12 sm:py-16 bg-[#FFFDF9]"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <span className="text-xs font-heading font-medium uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-3.5 py-1 rounded-full inline-block">
                CORPORATE WORKWEAR ENQUIRY
              </span>
              <h2
                id="corp-final-cta-heading"
                className="text-2xl sm:text-3xl lg:text-[34px] font-heading font-bold text-charcoal-900 tracking-tight"
              >
                Looking for <span className="text-burgundy-700">Custom Corporate Uniforms?</span>
              </h2>
              <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
                Get in touch with TeesZone for branded corporate apparel, bulk uniform manufacturing
                and customization options tailored to your organization&apos;s requirements.
              </p>
              <div className="pt-1 flex flex-wrap gap-4 text-xs font-heading font-medium text-burgundy-700">
                <Link to="/products" className="hover:underline underline-offset-4">
                  Explore All Products
                </Link>
                <Link to="/category/corporate" className="hover:underline underline-offset-4">
                  Corporate Polo T-Shirts
                </Link>
                <Link to="/category/blank" className="hover:underline underline-offset-4">
                  Blank Apparel Wholesale
                </Link>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Button
                variant="primary"
                size="md"
                onClick={onQuoteClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-medium text-sm whitespace-nowrap"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Button>
              <Link
                to="/contact?product=Corporate%20Uniforms&mode=inquiry"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white hover:bg-burgundy-50 text-burgundy-700 border border-burgundy-700/50 font-heading font-medium text-sm whitespace-nowrap transition-colors text-center"
              >
                Customise Uniforms
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* AEROSOFT BROCHURE SIZE CHART MODAL */}
      {isSizeChartOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="corp-aerosoft-sizechart-title"
        >
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 border border-burgundy-100 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-burgundy-700">
                  CORPORATE POLO SIZE CHART
                </span>
                <h3
                  id="corp-aerosoft-sizechart-title"
                  className="text-xl font-heading font-bold text-charcoal-900 mt-0.5"
                >
                  Men&apos;s Corporate Polo T-shirt Size Chart
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSizeChartOpen(false)}
                aria-label="Close Size Chart"
                className="w-8 h-8 rounded-full bg-[#FAF7F2] hover:bg-burgundy-50 flex items-center justify-center text-charcoal-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-burgundy-100">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-burgundy-700 text-white font-heading text-xs uppercase tracking-wider">
                    <th className="py-3 px-4">Label Size</th>
                    <th className="py-3 px-4">Chest</th>
                    <th className="py-3 px-4">Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-burgundy-50">
                  {AEROSOFT_BROCHURE_SIZE_CHART.map((row) => (
                    <tr key={row.size} className="bg-white even:bg-[#FAF7F2]/60">
                      <td className="py-2.5 px-4 font-heading font-bold text-charcoal-900">
                        {row.size}
                      </td>
                      <td className="py-2.5 px-4 text-charcoal-700">{row.chest}</td>
                      <td className="py-2.5 px-4 text-charcoal-700">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-charcoal-600 leading-relaxed">
              Source: <span className="font-semibold">AeroSoft Polo Catalogue</span>. Chest is
              measured across the fullest part of the chest; length from the highest part of the
              shoulder seam to the bottom hem.
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setIsSizeChartOpen(false)}
                className="px-6 py-2.5 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-semibold text-xs sm:text-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
