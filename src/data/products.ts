export type ProductCategory =
  | 'corporate'
  | 'corporate-uniforms'
  | 'blank'
  | 'school'
  | 'promotional-events'
  | 'sports-academics';

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  tagline: string;
  description: string;
  image: string;
  fabrics: string[];
  gsmRange: string;
  moq: string;
  brandingTechniques: string[];
  features: string[];
  bestFor: string;
}

export const productCategories = [
  { id: 'all', label: 'All Apparel' },
  { id: 'corporate', label: 'Corporate Polo T-Shirts' },
  { id: 'corporate-uniforms', label: 'Custom Corporate Uniforms' },
  { id: 'blank', label: 'Blank Apparel Wholesale' },
  { id: 'promotional-events', label: 'Promotional & Event T-Shirts' },
  { id: 'school', label: 'School / Institutional Apparel' },
  { id: 'sports-academics', label: 'Sportswear' },
] as const;

export const productsData: ProductItem[] = [
  {
    id: 'corporate-polo-tshirts',
    name: 'Corporate Polo T-shirts',
    category: 'corporate',
    categoryLabel: 'Corporate Polo T-shirts',
    tagline: 'Tailored corporate polo shirts with custom fabric, collar and branding options',
    description:
      'Custom corporate polo T-shirts in combed cotton pique and blend options with ribbed collars, placket details and logo embroidery or printing.',
    image: '/assets/products/polo-cream.webp',
    fabrics: ['Combed Cotton Pique', 'Cotton-Poly Blend Options'],
    gsmRange: 'Confirmed per fabric choice',
    moq: 'Confirmed per order',
    brandingTechniques: ['Logo Embroidery', 'Chest & Sleeve Printing', 'Custom Tipping'],
    features: ['Regular & tailored fit options', 'Ribbed collar & placket details', 'Brand colour coordination'],
    bestFor: 'Corporate teams, office staff, client-facing executives and corporate events',
  },
  {
    id: 'custom-corporate-uniforms',
    name: 'Custom Corporate Uniforms',
    category: 'corporate-uniforms',
    categoryLabel: 'Custom Corporate Uniforms',
    tagline: 'Coordinated employee uniforms tailored for workplace teams and industries',
    description:
      'Custom corporate uniforms for offices, hospitality, retail and field teams with structured ordering, artwork mockups and sample approval.',
    image: '/assets/images/home/collection-corporate.webp',
    fabrics: ['Cotton Pique', 'Single Jersey', 'Blended Uniform Fabrics'],
    gsmRange: 'Confirmed per garment type',
    moq: 'Confirmed per order',
    brandingTechniques: ['Logo Embroidery', 'Screen & DTF Printing', 'Coordinated Colourways'],
    features: ['Industry-suited garment options', 'Artwork & sample sign-off', 'Bulk uniform coordination'],
    bestFor: 'Corporate offices, hospitality, retail chains, logistics and service teams',
  },
  {
    id: 'blank-apparel-wholesale',
    name: 'Blank Apparel Wholesale',
    category: 'blank',
    categoryLabel: 'Blank Apparel Wholesale',
    tagline: 'Unbranded bulk garments for resellers, print businesses and private labels',
    description:
      'Wholesale blank T-shirts, polos and hoodies in selected fabrics, colours and sizes with bulk packing details confirmed per order.',
    image: '/assets/products/oversized-maroon.webp',
    fabrics: ['Combed Cotton', 'Single Jersey', 'Fleece / Loopknit Options'],
    gsmRange: 'Confirmed per style',
    moq: 'Confirmed per wholesale order',
    brandingTechniques: ['Print-Ready Surfaces', 'Labeling Options on Enquiry'],
    features: ['Multiple blank garment types', 'Bulk packing options', 'Stock-dependent colourways'],
    bestFor: 'Clothing brands, screen & DTF print shops, resellers and merchandisers',
  },
  {
    id: 'promotional-events-merchandise',
    name: 'Promotional & Event T-shirts',
    category: 'promotional-events',
    categoryLabel: 'Promotional & Event T-shirts',
    tagline: 'Custom branded T-shirts and event wear aligned to campaign schedules',
    description:
      'Promotional and event T-shirts with fabric options, printing methods and availability-dependent delivery planned around your event dates.',
    image: '/assets/products/hoodie-white.webp',
    fabrics: ['Single Jersey Cotton', 'Poly-Cotton Blends', 'Fleece Options'],
    gsmRange: 'Confirmed per budget & use',
    moq: 'Confirmed per print requirement',
    brandingTechniques: ['Screen Printing', 'DTF Printing', 'Heat-Transfer Branding'],
    features: ['Multiple printing methods', 'Event-deadline planning', 'Availability-dependent dispatch'],
    bestFor: 'Corporate events, conferences, marathons, trade shows and brand promotions',
  },
  {
    id: 'school-institutional-uniforms',
    name: 'School / Institutional Apparel',
    category: 'school',
    categoryLabel: 'School / Institutional Apparel',
    tagline: 'Uniforms, house T-shirts and institutional wear with repeat-order support',
    description:
      'School and institutional uniforms with crest embroidery, printing, student-to-adult size ranges and streamlined repeat-order coordination.',
    image: '/assets/products/polo-maroon.webp',
    fabrics: ['Cotton-Poly Interlock', 'Pique Knit', 'Breathable Cotton Options'],
    gsmRange: 'Confirmed per uniform type',
    moq: 'Confirmed per institutional order',
    brandingTechniques: ['Institutional Crest Embroidery', 'House Colour Blocking', 'Screen & DTF Print'],
    features: ['Student & adult sizing options', 'Archived specs for repeat orders', 'Multi-house colour options'],
    bestFor: 'Schools, colleges, universities, training institutes and campus houses',
  },
  {
    id: 'sports-academics-athletic',
    name: 'Sportswear',
    category: 'sports-academics',
    categoryLabel: 'Sportswear',
    tagline: 'Performance team jerseys and athletic apparel for clubs and institutions',
    description:
      'Custom sportswear featuring breathable performance fabrics, athletic fits, team jerseys, training kits and sublimation or vinyl branding.',
    image: '/assets/products/sportswear-jersey.webp',
    fabrics: ['Dry-Fit Polyester', 'Micro-Mesh Knit Options'],
    gsmRange: 'Confirmed per performance fabric',
    moq: 'Confirmed per team kit order',
    brandingTechniques: ['Dye Sublimation', 'Team Crests & Logos', 'Player Names & Numbers'],
    features: ['Breathable athletic fabrics', 'Athletic & relaxed sports fit', 'Coordinated team kits'],
    bestFor: 'School & college teams, sports academies, clubs and corporate tournaments',
  },
];
