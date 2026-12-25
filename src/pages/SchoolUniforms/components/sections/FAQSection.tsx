import { useEffect, useRef, useState } from 'react';
import { faqItems, type FAQItem } from '@/data/schoolUniforms/faqs';
import { useCmsContent } from '@/hooks/useCmsContent';
import { Container } from '../ui/Container';
import { FAQ3DIllustration } from './faq/FAQ3DIllustration';
import { FAQAccordion } from './faq/FAQAccordion';

export function FAQSection() {
  const { getSectionList } = useCmsContent();
  const cmsFaqs = getSectionList<{ question: string; answer: string }>('school-uniforms', 'faqs', 'faqs', []);
  const activeFaqs: FAQItem[] =
    cmsFaqs.length > 0
      ? cmsFaqs.map((f, idx) => ({
          id: faqItems[idx]?.id || `faq-${idx}`,
          question: f.question || faqItems[idx]?.question || '',
          answer: f.answer || faqItems[idx]?.answer || '',
          iconName: faqItems[idx]?.iconName || 'shirt',
        }))
      : faqItems;
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    );
  });

  useEffect(() => {
    if (isVisible) return;
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="faqs"
      className="relative scroll-mt-20 overflow-hidden bg-[#FFFDF9] py-10 sm:py-12 lg:py-16"
    >
      {/* Subtle ambient cream/rose radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[#FDF2F4]/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-[320px] w-[320px] rounded-full bg-[#FFF7ED]/90 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-12">
          {/* Heading + Subtitle (Order 2 on mobile below illustration, Order 1 centered top on desktop) */}
          <div
            className={`order-2 text-center transition-all duration-700 ease-out lg:order-1 lg:col-span-12 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <h2 className="relative inline-block font-heading text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#59061A] sm:text-[36px] lg:text-[42px]">
              <span>Frequently Asked </span>
              <span className="relative inline-block text-[#800020]">
                Questions
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 12"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-2 left-0 h-2.5 w-full"
                >
                  <path
                    d="M 3 9 C 56 3, 126 3, 177 8"
                    stroke="#C9A227"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>

              {/* Subtle golden sparkle ticks top-right */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 24"
                fill="none"
                className="pointer-events-none absolute -right-6 -top-3 hidden h-5 w-6 sm:block lg:-right-8"
              >
                <path
                  d="M4 16 L8 6 M13 18 L21 11 M16 22 L24 20"
                  stroke="#C9A227"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </h2>

            <p
              className="mx-auto mt-5 max-w-xl text-[14px] font-normal leading-[1.6] text-[#475569] transition-all duration-700 ease-out sm:mt-6 sm:text-[15.5px]"
              style={{ transitionDelay: '100ms' }}
            >
              Find quick answers to common queries about our school apparel solutions.
            </p>
          </div>

          {/* Left Column: Cinematic 3D Scroll-Animated FAQ Illustration (Order 1 on mobile, Order 2 on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <FAQ3DIllustration sectionRef={sectionRef} />
          </div>

          {/* Right Column: Editorial Card-Free FAQ Accordion (Order 3 on mobile & desktop) */}
          <div className="order-3 lg:order-3 lg:col-span-7">
            <FAQAccordion items={activeFaqs} isVisible={isVisible} />
          </div>
        </div>
      </Container>
    </section>
  );
}
