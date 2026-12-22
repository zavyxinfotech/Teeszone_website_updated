import React from 'react';
import { usePageSEO } from '@/hooks/usePageSEO';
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

export const Home: React.FC<HomeProps> = ({ onOpenQuote }) => {
  usePageSEO({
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

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero with Factory & Workforce Collage */}
      <HeroSection onOpenQuote={onOpenQuote} />

      {/* 2. Product Categories Horizontal Showcase */}
      <RevealAnimation direction="up" duration={0.55}>
        <ProductCategories />
      </RevealAnimation>

      {/* 3. About Preview: More Than Just T-Shirts */}
      <AboutPreview />

      {/* 4. Manufacturing Process with Exact Section Divider & Background Theme */}
      <RevealAnimation direction="up" duration={0.55}>
        <ManufacturingPreview />
      </RevealAnimation>

      {/* 5. Custom T-Shirts for Every Sector */}
      <RevealAnimation direction="up" duration={0.55}>
        <SectorShowcase />
      </RevealAnimation>

      {/* 6. Why Choose TeesZone Strengths Section */}
      <RevealAnimation direction="up" duration={0.55}>
        <WhyChooseUs theme="light" variant="home" />
      </RevealAnimation>

      {/* 7. Bottom Banner CTA */}
      <QuoteCTA
        variant="home"
        title="Let's Create Your Custom T-Shirts"
        subtitle="Partner with TeesZone for high-quality, stylish and affordable T-shirts, uniforms and custom apparel for your business, team or event."
        onOpenQuote={onOpenQuote}
      />
    </div>
  );
};

export default Home;
