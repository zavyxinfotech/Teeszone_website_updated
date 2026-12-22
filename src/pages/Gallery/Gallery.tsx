import React from 'react';
import { usePageSEO } from '@/hooks/usePageSEO';
import { GalleryHeroCinematic } from './components/GalleryHeroCinematic';
import { ManufacturingShowcase3D } from './components/ManufacturingShowcase3D';
import { ClientReviews3DGallery } from './components/ClientReviews3DGallery';

interface GalleryProps {
  onOpenQuote?: () => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onOpenQuote }) => {
  usePageSEO({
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

  return (
    <div className="relative flex flex-col min-h-screen bg-[#0D0B0E]">
      {/* 1. Full-Screen Cinematic Opening Hero Section */}
      <GalleryHeroCinematic />

      {/* 2. Premium 3D Manufacturing Showcase with Horizontal Image-Focus Animation & SEO Content */}
      <ManufacturingShowcase3D onOpenQuote={onOpenQuote} />

      {/* 3. Dedicated 3D Rotating Client Reviews Gallery with All 30 Genuine Reviews */}
      <ClientReviews3DGallery onOpenQuote={onOpenQuote} />
    </div>
  );
};

export default Gallery;
