import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layers, Award, Truck, ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/common/animations';
import { useCmsContent } from '@/hooks/useCmsContent';

export const AboutPreview: React.FC = () => {
  const { getSection } = useCmsContent();
  const cmsAbout = getSection<Record<string, string>>('home', 'about_preview');
  const aboutEyebrow = cmsAbout.eyebrow || 'ABOUT TEESZONE';
  const aboutDesc = cmsAbout.description || '';
  const aboutCtaLabel = cmsAbout.ctaLabel || 'Our Company Story';
  const aboutCtaLink = cmsAbout.ctaLink || '/about';
  const aboutImage = cmsAbout.image || '/assets/images/about-office-framed.webp';
  return (
    <section className="pt-4 sm:pt-10 lg:pt-16 pb-8 sm:pb-12 lg:pb-16 bg-[#FAF6F4] relative overflow-hidden">
      {/* Background soft ambient gradient ribbons (Strictly Warm Cream & Burgundy theme - no other colors) */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-burgundy-50/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-warm-100/50 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10 xl:gap-12 w-full">

          {/* Left Column: Brand Content & Stats (Centered on mobile, left-aligned on desktop) */}
          <ScrollReveal direction="up" distance={20} duration={0.6} className="w-full lg:w-[50%] xl:w-[49%] shrink-0 flex flex-col items-center lg:items-start text-center lg:text-left justify-center">
            {/* Standardized Eyebrow: — ABOUT TEESZONE — */}
            <div className="inline-flex items-center justify-center lg:justify-start gap-2 sm:gap-2.5 mb-2 sm:mb-2.5">
              <span className="w-5 sm:w-6 h-[1.5px] bg-[#80011F] rounded-full inline-block" />
              <span className="text-xs sm:text-sm font-heading font-extrabold uppercase tracking-widest text-[#80011F]">
                ABOUT TEESZONE
              </span>
              <span className="w-5 sm:w-6 h-[1.5px] bg-[#80011F] rounded-full inline-block" />
            </div>

            {/* Main Headline: Exactly two lines on desktop */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[36px] xl:text-[42px] font-heading font-black leading-[1.16] tracking-tight">
              <span className="text-charcoal-900 block lg:whitespace-nowrap">
                Every brand deserves apparel
              </span>
              <span className="text-burgundy-700 block lg:whitespace-nowrap">
                that represents its identity.
              </span>
            </h2>

            {/* Subtitle Description */}
            <p className="text-sm sm:text-base md:text-[18px] lg:text-[19px] text-charcoal-600 leading-relaxed max-w-xl lg:max-w-2xl mt-3 sm:mt-4 font-normal mx-auto lg:mx-0">
              {aboutDesc ? (
                aboutDesc
              ) : (
                <>
                  <strong className="font-bold text-charcoal-900">
                    TeesZone Clothing Private Limited
                  </strong>{' '}
                  is a customised apparel manufacturing and supply company headquartered at
                  Texvalley, Erode, Tamil Nadu, India.
                </>
              )}
            </p>

            {/* CTA Button: Our Company Story -> */}
            <div className="mt-4 sm:mt-5 flex justify-center lg:justify-start w-full">
              <Link
                to={aboutCtaLink}
                className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-bold text-sm sm:text-base transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group w-fit"
              >
                <span>{aboutCtaLabel}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Mobile Showcase Image (Positioned under CTA button on mobile, clean transparent frame) */}
            <div className="block lg:hidden mt-5 sm:mt-6 w-full max-w-[560px] mx-auto">
              <div className="relative w-full aspect-[1024/682]">
                {/* Cinematic Ambient Glow */}
                <motion.div
                  animate={{
                    scale: [1, 1.06, 1],
                    opacity: [0.35, 0.55, 0.35],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute inset-0 bg-burgundy-200/30 rounded-full blur-2xl pointer-events-none"
                />
                <motion.div
                  animate={{ y: [-3, 3, -3] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative w-full h-full"
                >
                  <img
                    src={aboutImage}
                    alt="TeesZone corporate showroom and executive office framed"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </motion.div>
              </div>
            </div>

            {/* 3 Core Value Badges - Brought closer to CTA button */}
            <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-burgundy-100/70 w-full flex justify-center lg:justify-start">
              <div className="flex flex-row items-center justify-center sm:justify-start gap-2 xs:gap-3.5 sm:gap-7 md:gap-9 max-w-xl mx-auto lg:mx-0">
                {/* Badge 1 */}
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left shrink-0">
                  <div className="w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9 rounded-full bg-burgundy-50 border border-burgundy-100/70 flex items-center justify-center mb-1 text-burgundy-700 mx-auto sm:mx-0">
                    <Layers className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 text-burgundy-700" />
                  </div>
                  <p className="text-[12.5px] xs:text-[13.5px] sm:text-base md:text-lg font-heading font-bold text-charcoal-900 leading-tight sm:whitespace-nowrap">
                    Custom Apparel
                  </p>
                  <p className="text-[11px] xs:text-xs sm:text-sm text-burgundy-700 font-medium sm:whitespace-nowrap mt-0.5">
                    Solutions
                  </p>
                </div>

                {/* Divider 1 */}
                <div className="w-px h-8 xs:h-10 sm:h-12 bg-burgundy-200/60 shrink-0" />

                {/* Badge 2 */}
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left shrink-0">
                  <div className="w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9 rounded-full bg-burgundy-50 border border-burgundy-100/70 flex items-center justify-center mb-1 text-burgundy-700 mx-auto sm:mx-0">
                    <Award className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 text-burgundy-700" />
                  </div>
                  <p className="text-[12.5px] xs:text-[13.5px] sm:text-base md:text-lg font-heading font-bold text-charcoal-900 leading-tight sm:whitespace-nowrap">
                    End-to-End
                  </p>
                  <p className="text-[11px] xs:text-xs sm:text-sm text-burgundy-700 font-medium sm:whitespace-nowrap mt-0.5">
                    B2B Support
                  </p>
                </div>

                {/* Divider 2 */}
                <div className="w-px h-8 xs:h-10 sm:h-12 bg-burgundy-200/60 shrink-0" />

                {/* Badge 3 */}
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left shrink-0">
                  <div className="w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9 rounded-full bg-burgundy-50 border border-burgundy-100/70 flex items-center justify-center mb-1 text-burgundy-700 mx-auto sm:mx-0">
                    <Truck className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5 text-burgundy-700" />
                  </div>
                  <p className="text-[12.5px] xs:text-[13.5px] sm:text-base md:text-lg font-heading font-bold text-charcoal-900 leading-tight sm:whitespace-nowrap">
                    Reliable Bulk
                  </p>
                  <p className="text-[11px] xs:text-xs sm:text-sm text-burgundy-700 font-medium sm:whitespace-nowrap mt-0.5">
                    Manufacturing
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Precision-Aligned Framed Image matching Office Interior (Desktop) */}
          <div className="hidden lg:flex w-full lg:w-[50%] xl:w-[51%] shrink-0 relative items-center justify-end">
            <div className="relative w-full max-w-[760px] xl:max-w-[840px] 2xl:max-w-[880px] aspect-[1024/682]">
              {/* Cinematic Ambient Glow & Pulse Behind Frame */}
              <motion.div
                animate={{
                  scale: [1, 1.07, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -inset-8 bg-gradient-to-tr from-burgundy-200/40 via-burgundy-100/25 to-transparent rounded-full blur-3xl pointer-events-none"
              />

              {/* Floating Framed Image Container with transparent background */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="relative w-full h-full"
              >
                <motion.div
                  animate={{ y: [-4, 4, -4] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full h-full"
                >
                  <img
                    src="/assets/images/about-office-framed.webp"
                    alt="TeesZone executive office showroom framed in signature organic ribbon"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
