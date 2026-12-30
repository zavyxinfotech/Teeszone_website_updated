import React from 'react';
import { usePageSEO } from '@/hooks/usePageSEO';
import { useCmsContent } from '@/hooks/useCmsContent';
import { companyContact } from '@/data/navigation';
import { HeroSection } from './components/HeroSection';
import { ProductCategories } from './components/ProductCategories';
import { AboutPreview } from './components/AboutPreview';
import { ManufacturingPreview } from './components/ManufacturingPreview';
import { SectorShowcase } from './components/SectorShowcase';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { QuoteCTA } from '@/components/sections/QuoteCTA';
import { RevealAnimation } from '@/components/common/RevealAnimation';

interface HomeProps {
  onOpenQuote?: () => void;
}

const DEFAULT_HOME_ORDER = [
  'hero',
  'product_categories',
  'about_preview',
  'manufacturing_process',
  'sector_showcase',
  'why_choose',
  'reviews_cta',
];

export const Home: React.FC<HomeProps> = ({ onOpenQuote }) => {
  const { isSectionEnabled, getSectionOrder } = useCmsContent();
  usePageSEO({
    pageKey: 'home',
    title: 'Custom Corporate Polo T-Shirts & Uniforms | TeesZone',
    description:
      'Custom corporate polo T-shirts, uniforms and branded apparel for businesses and institutions. Explore fabric options and request a bulk quotation from TeesZone.',
    canonicalPath: '/',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: companyContact.legalEntity,
        alternateName: 'TeesZone',
        url: 'https://www.teeszone.in/',
        logo: 'https://www.teeszone.in/assets/logo/teeszone-logo.webp',
        email: companyContact.email,
        telephone: companyContact.phone,
        sameAs: [
          companyContact.socials.instagram,
          companyContact.socials.facebook,
          companyContact.socials.youtube,
          companyContact.socials.linkedin,
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'TeesZone Corporate Office',
        url: 'https://www.teeszone.in/',
        telephone: companyContact.phone,
        email: companyContact.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '#2155, Fortune City, Global Market – Texvalley, Chithode',
          addressLocality: 'Erode',
          addressRegion: 'Tamil Nadu',
          postalCode: '638102',
          addressCountry: 'IN',
        },
      },
    ],
  });

  const orderedSections = getSectionOrder('home', DEFAULT_HOME_ORDER);

  const renderSection = (key: string) => {
    if (!isSectionEnabled('home', key)) return null;
    switch (key) {
      case 'hero':
        return <HeroSection key={key} onOpenQuote={onOpenQuote} />;
      case 'product_categories':
        return (
          <RevealAnimation key={key} direction="up" duration={0.55}>
            <ProductCategories />
          </RevealAnimation>
        );
      case 'about_preview':
        return <AboutPreview key={key} />;
      case 'manufacturing_process':
        return (
          <RevealAnimation key={key} direction="up" duration={0.55}>
            <ManufacturingPreview />
          </RevealAnimation>
        );
      case 'sector_showcase':
        return (
          <RevealAnimation key={key} direction="up" duration={0.55}>
            <SectorShowcase />
          </RevealAnimation>
        );
      case 'why_choose':
        return (
          <RevealAnimation key={key} direction="up" duration={0.55}>
            <WhyChooseUs theme="light" variant="home" />
          </RevealAnimation>
        );
      case 'reviews_cta':
        return (
          <QuoteCTA
            key={key}
            variant="home"
            title="Let's Create Your Custom T-Shirts"
            subtitle="Partner with TeesZone for high-quality, stylish and affordable T-shirts, uniforms and custom apparel for your business, team or event."
            onOpenQuote={onOpenQuote}
          />
        );
      default:
        return null;
    }
  };

  return <div className="flex flex-col min-h-screen">{orderedSections.map(renderSection)}</div>;
};

export default Home;
