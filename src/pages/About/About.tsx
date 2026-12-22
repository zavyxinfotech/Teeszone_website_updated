import React from 'react';
import { usePageSEO } from '@/hooks/usePageSEO';
import { AboutHero } from './components/AboutHero';
import { VisionMission } from './components/VisionMission';
import { AboutVideoSection } from './components/AboutVideoSection';
import { AboutStatsSection } from './components/AboutStatsSection';
import { OurStory } from './components/OurStory';
import { ExpansionJourney } from '@/components/sections/ExpansionJourney';
import { TeamSection } from './components/TeamSection';
import { OurClients } from '@/components/sections/OurClients';
import { QuoteCTA } from '@/components/sections/QuoteCTA';
import { RevealAnimation } from '@/components/common/RevealAnimation';

interface AboutProps {
  onOpenQuote?: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenQuote }) => {
  usePageSEO({
    title: 'About TeesZone | Corporate Apparel & Uniform Specialist',
    description:
      'Learn about TeesZone Clothing Private Limited, our customised corporate apparel focus, approach to bulk orders and Erode, Tamil Nadu office.',
    canonicalPath: '/about',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.teeszone.in/' },
        { '@type': 'ListItem', position: 2, name: 'About', item: 'https://www.teeszone.in/about' },
      ],
    },
  });

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. About Hero Carousel */}
      <AboutHero onOpenQuote={onOpenQuote} />

      {/* 2. Our Vision & Our Mission: Aligned directly below Hero section */}
      <RevealAnimation direction="up" duration={0.55}>
        <VisionMission />
      </RevealAnimation>

      {/* 3. Text Animation Video Section (Desktop & Mobile) */}
      <RevealAnimation direction="up" duration={0.55}>
        <AboutVideoSection />
      </RevealAnimation>

      {/* 4. Full Desktop Width Animated Stats Section */}
      <RevealAnimation direction="up" duration={0.55}>
        <AboutStatsSection />
      </RevealAnimation>

      {/* 5. Our Story: Interactive Milestone Journey */}
      <OurStory />

      {/* 6. Expansion Journey: Growing Closer to Your Business */}
      <RevealAnimation direction="up" duration={0.55}>
        <ExpansionJourney />
      </RevealAnimation>

      {/* 7. Meet the Team Behind TeesZone */}
      <RevealAnimation direction="up" duration={0.55}>
        <TeamSection />
      </RevealAnimation>

      {/* 8. 500+ Clients Showcase */}
      <RevealAnimation direction="up" duration={0.55}>
        <OurClients />
      </RevealAnimation>

      {/* 9. Bottom Brand CTA */}
      <QuoteCTA
        title="Let's Build Your Brand Together"
        subtitle="Partner with TeesZone for high-quality, stylish and affordable T-shirts, uniforms and custom apparel for your business, team or event."
        onOpenQuote={onOpenQuote}
      />
    </div>
  );
};

export default About;
