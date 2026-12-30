import React from 'react';
import { usePageSEO } from '@/hooks/usePageSEO';
import { useCmsContent } from '@/hooks/useCmsContent';
import { GalleryHeroCinematic } from './components/GalleryHeroCinematic';
import { ManufacturingShowcase3D } from './components/ManufacturingShowcase3D';
import { ClientReviews3DGallery } from './components/ClientReviews3DGallery';

interface GalleryProps {
  onOpenQuote?: () => void;
}

const DEFAULT_GALLERY_ORDER = ['gallery_hero', 'capabilities', 'reviews_section'];

export const Gallery: React.FC<GalleryProps> = ({ onOpenQuote }) => {
  const { isSectionEnabled, getSectionOrder } = useCmsContent();

  usePageSEO({
    pageKey: 'gallery',
    title: 'Corporate Apparel Projects & T-Shirt Work | TeesZone',
    description:
      'View selected TeesZone corporate apparel, custom polo, uniform and promotional T-shirt projects. Images and project details subject to customer approval.',
    canonicalPath: '/gallery',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.teeszone.in/' },
        { '@type': 'ListItem', position: 2, name: 'Gallery', item: 'https://www.teeszone.in/gallery' },
      ],
    },
  });

  const ordered = getSectionOrder('gallery', DEFAULT_GALLERY_ORDER);

  return (
    <div className="relative flex flex-col min-h-screen bg-[#0D0B0E]">
      {ordered.map((key) => {
        if (!isSectionEnabled('gallery', key)) return null;
        if (key === 'gallery_hero') return <GalleryHeroCinematic key={key} />;
        if (key === 'capabilities') return <ManufacturingShowcase3D key={key} onOpenQuote={onOpenQuote} />;
        if (key === 'reviews_section') return <ClientReviews3DGallery key={key} onOpenQuote={onOpenQuote} />;
        return null;
      })}
    </div>
  );
};

export default Gallery;
