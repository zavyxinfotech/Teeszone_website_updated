import { useLayoutEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer as MainFooter } from '@/components/layout/Footer';
import { usePageSEO } from '@/hooks/usePageSEO';
import { useCmsContent } from '@/hooks/useCmsContent';
import '@/styles/schoolUniforms.css';
import { FloatingEnquiryButton } from './components/floating/FloatingEnquiryButton';
import { WhatsAppButton } from './components/floating/WhatsAppButton';
import { ContactStrip } from './components/layout/ContactStrip';
import { EnquirySection } from './components/sections/EnquirySection';
import { FAQSection } from './components/sections/FAQSection';
import { HeroSection } from './components/sections/HeroSection';
import { HeroVideoSection } from './components/sections/HeroVideoSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { SolutionsSection } from './components/sections/SolutionsSection';
import { WhyTeesZoneSection } from './components/sections/WhyTeesZoneSection';

export function SchoolUniformsPage() {
  const { isSectionEnabled, getSectionOrder } = useCmsContent();
  usePageSEO({
    pageKey: 'school-uniforms',
    title: 'School Uniform Manufacturer & Supplier | TeesZone',
    description:
      'Customised school uniforms, sportswear, house uniforms and event T-shirts for educational institutions. Discuss your 2027–28 apparel requirements with TeesZone.',
    canonicalPath: '/school-uniforms',
    ogImage: 'https://www.teeszone.in/images/hero-school-students.jpg',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'TEESZONE CLOTHING PRIVATE LIMITED',
      url: 'https://www.teeszone.in',
      logo: 'https://www.teeszone.in/images/teeszone-logo.png',
      telephone: ['+917550067704', '+917550067723', '+917550067707'],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Texvalley',
        addressLocality: 'Erode',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
      },
    },
  });

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <div className="school-uniforms-landing flex min-h-screen flex-col bg-[#FFFDF9] text-charcoal-900 selection:bg-burgundy-700 selection:text-white">
      <Navbar
        sticky
        forceSolid
        logoOnly
        onLogoClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />
      <main className="flex-1 overflow-x-clip">
        {getSectionOrder('school-uniforms', [
          'hero_video',
          'hero',
          'solutions',
          'why_teeszone',
          'how_it_works',
          'enquiry_section',
          'faqs',
          'contact_strip',
        ]).map((key) => {
          if (!isSectionEnabled('school-uniforms', key)) return null;
          if (key === 'hero_video') return <HeroVideoSection key={key} />;
          if (key === 'hero') return <HeroSection key={key} />;
          if (key === 'solutions') return <SolutionsSection key={key} />;
          if (key === 'why_teeszone') return <WhyTeesZoneSection key={key} />;
          if (key === 'how_it_works') return <HowItWorksSection key={key} />;
          if (key === 'enquiry_section') return <EnquirySection key={key} />;
          if (key === 'faqs') return <FAQSection key={key} />;
          if (key === 'contact_strip') return <ContactStrip key={key} />;
          return null;
        })}
      </main>
      <MainFooter />
      <FloatingEnquiryButton />
      <WhatsAppButton />
    </div>
  );
}

export default SchoolUniformsPage;
