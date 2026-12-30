import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePageSEO } from '@/hooks/usePageSEO';
import { useCmsContent } from '@/hooks/useCmsContent';
import { useQuoteModal } from '@/app/providers';
import { ProductsHero } from './components/ProductsHero';
import { ProductAdvantages } from './components/ProductAdvantages';
import { ProductGrid } from './components/ProductGrid';
import { ProductsCTA } from './components/ProductsCTA';

interface ProductsProps {
  onOpenQuote?: (productName?: string) => void;
}

const DEFAULT_PRODUCTS_ORDER = ['products_hero', 'advantages', 'product_grid', 'products_cta'];

export const Products: React.FC<ProductsProps> = ({ onOpenQuote }) => {
  const { isSectionEnabled, getSectionOrder } = useCmsContent();
  usePageSEO({
    pageKey: 'products',
    title: 'Custom Apparel Products | Polo, Uniforms & Blank Tees | TeesZone',
    description:
      'Explore TeesZone apparel solutions including corporate polos, uniforms, blank apparel, event T-shirts and sportswear. Enquire for bulk orders.',
    canonicalPath: '/products',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.teeszone.in/' },
        { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.teeszone.in/products' },
      ],
    },
  });

  const navigate = useNavigate();
  const { openQuote } = useQuoteModal();

  const handleOpenQuote = (productName?: string) => {
    if (onOpenQuote) {
      onOpenQuote(productName);
    } else if (openQuote) {
      openQuote(productName);
    } else {
      navigate(`/contact?mode=quote${productName ? `&product=${encodeURIComponent(productName)}` : ''}`);
    }
  };

  const ordered = getSectionOrder('products', DEFAULT_PRODUCTS_ORDER);

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF6F4] text-[#211D20] selection:bg-[#80011F] selection:text-white">
      {ordered.map((key) => {
        if (!isSectionEnabled('products', key)) return null;
        if (key === 'products_hero') {
          return (
            <ProductsHero
              key={key}
              onExploreClick={() => {
                const el = document.getElementById('our-products');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          );
        }
        if (key === 'advantages') return <ProductAdvantages key={key} />;
        if (key === 'product_grid') return <ProductGrid key={key} onRequestQuote={handleOpenQuote} />;
        if (key === 'products_cta') return <ProductsCTA key={key} onOpenQuote={() => handleOpenQuote()} />;
        return null;
      })}
    </div>
  );
};

export default Products;
