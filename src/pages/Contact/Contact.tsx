import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePageSEO } from '@/hooks/usePageSEO';
import { ContactHero } from './components/ContactHero';
import { ContactInfo } from './components/ContactInfo';
import { ContactForm } from './components/ContactForm';
import { LocationMap } from './components/LocationMap';
import { RevealAnimation } from '@/components/common/RevealAnimation';

export const Contact: React.FC = () => {
  usePageSEO({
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

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Contact Hero */}
      <ContactHero />

      {/* 2. Quick Action Cards (Call, Email, Location, WhatsApp) */}
      <RevealAnimation direction="up" duration={0.5}>
        <ContactInfo />
      </RevealAnimation>

      {/* 3. Main Form & Location Map Grid */}
      <section id="quote-form" className="pt-6 pb-8 sm:py-20 bg-warm-50/70 scroll-mt-20">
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
    </div>
  );
};

export default Contact;
