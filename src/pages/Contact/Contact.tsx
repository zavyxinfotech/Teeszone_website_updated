import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePageSEO } from '@/hooks/usePageSEO';
import { useCmsContent } from '@/hooks/useCmsContent';
import { ContactHero } from './components/ContactHero';
import { ContactInfo } from './components/ContactInfo';
import { ContactForm } from './components/ContactForm';
import { LocationMap } from './components/LocationMap';
import { RevealAnimation } from '@/components/common/RevealAnimation';

const DEFAULT_CONTACT_ORDER = ['hero', 'contact_details', 'contact_form'];

export const Contact: React.FC = () => {
  const { isSectionEnabled, getSectionOrder } = useCmsContent();

  usePageSEO({
    pageKey: 'contact',
    title: 'Contact TeesZone | Corporate Apparel Enquiries',
    description:
      'Contact TeesZone for customised corporate polo T-shirts, uniforms and bulk apparel enquiries. Submit your requirement or connect with our team.',
    canonicalPath: '/contact',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.teeszone.in/' },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://www.teeszone.in/contact' },
      ],
    },
  });

  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product') || '';
  const sectorParam = searchParams.get('sector') || '';
  const ordered = getSectionOrder('contact', DEFAULT_CONTACT_ORDER);

  return (
    <div className="flex flex-col min-h-screen">
      {ordered.map((key) => {
        if (!isSectionEnabled('contact', key)) return null;
        if (key === 'hero') return <ContactHero key={key} />;
        if (key === 'contact_details') {
          return (
            <RevealAnimation key={key} direction="up" duration={0.5}>
              <ContactInfo />
            </RevealAnimation>
          );
        }
        if (key === 'contact_form') {
          return (
            <section key={key} id="quote-form" className="pt-6 pb-8 sm:py-20 bg-warm-50/70 scroll-mt-20">
              <div className="max-w-[1400px] mx-auto px-3.5 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                  {/* Left: Contact Form */}
                  <RevealAnimation direction="up" duration={0.55} className="lg:col-span-7">
                    <ContactForm
                      initialProduct={productParam}
                      initialSector={sectorParam}
                    />
                  </RevealAnimation>

                  {/* Right: Interactive Location Map & Address */}
                  <RevealAnimation direction="up" delay={0.1} duration={0.55} className="lg:col-span-5 h-auto lg:h-full">
                    <LocationMap />
                  </RevealAnimation>
                </div>
              </div>
            </section>
          );
        }
        return null;
      })}
    </div>
  );
};

export default Contact;
