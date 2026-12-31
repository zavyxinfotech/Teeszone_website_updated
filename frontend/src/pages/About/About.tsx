import React from 'react';
import { usePageSEO } from '@/hooks/usePageSEO';
import { useCmsContent } from '@/hooks/useCmsContent';
import { AboutHero } from './components/AboutHero';
import { VisionMission } from './components/VisionMission';
import { AboutVideoSection } from './components/AboutVideoSection';
import { AboutStatsSection } from './components/AboutStatsSection';
import { OurStory } from './components/OurStory';
import { ManufacturingShowcase3D } from '@/pages/Gallery/components/ManufacturingShowcase3D';
import { ExpansionJourney } from '@/components/sections/ExpansionJourney';
import { TeamSection } from './components/TeamSection';
import { OurClients } from '@/components/sections/OurClients';
import { QuoteCTA } from '@/components/sections/QuoteCTA';
import { RevealAnimation } from '@/components/common/RevealAnimation';

interface AboutProps {
  onOpenQuote?: () => void;
}

const DEFAULT_ABOUT_ORDER = [
  'hero',
  'vision_mission',
  'video_section',
  'stats',
  'our_story',
  'capabilities',
  'locations',
  'team',
  'clients',
  'bottom_cta',
];

export const About: React.FC<AboutProps> = ({ onOpenQuote }) => {
  const { isSectionEnabled, getSectionOrder } = useCmsContent();
  usePageSEO({
    pageKey: 'about',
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

  const ordered = getSectionOrder('about', DEFAULT_ABOUT_ORDER);

  const renderSection = (key: string) => {
    if (!isSectionEnabled('about', key)) return null;
    switch (key) {
      case 'hero':
        return <AboutHero key={key} onOpenQuote={onOpenQuote} />;
      case 'vision_mission':
        return (
          <RevealAnimation key={key} direction="up" duration={0.55}>
            <VisionMission />
          </RevealAnimation>
        );
      case 'video_section':
        return (
          <RevealAnimation key={key} direction="up" duration={0.55}>
            <AboutVideoSection />
          </RevealAnimation>
        );
      case 'stats':
        return (
          <RevealAnimation key={key} direction="up" duration={0.55}>
            <AboutStatsSection />
          </RevealAnimation>
        );
      case 'our_story':
        return <OurStory key={key} />;
      case 'capabilities':
        return <ManufacturingShowcase3D key={key} onOpenQuote={onOpenQuote} />;
      case 'locations':
        return (
          <RevealAnimation key={key} direction="up" duration={0.55}>
            <ExpansionJourney />
          </RevealAnimation>
        );
      case 'team':
        return (
          <RevealAnimation key={key} direction="up" duration={0.55}>
            <TeamSection />
          </RevealAnimation>
        );
      case 'clients':
        return (
          <RevealAnimation key={key} direction="up" duration={0.55}>
            <OurClients />
          </RevealAnimation>
        );
      case 'bottom_cta':
        return (
          <QuoteCTA
            key={key}
            title="Let's Build Your Brand Together"
            subtitle="Partner with TeesZone for high-quality, stylish and affordable T-shirts, uniforms and custom apparel for your business, team or event."
            onOpenQuote={onOpenQuote}
          />
        );
      default:
        return null;
    }
  };

  return <div className="flex flex-col min-h-screen">{ordered.map(renderSection)}</div>;
};

export default About;
