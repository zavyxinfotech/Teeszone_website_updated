export interface AeroSoftFeature {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'shield' | 'droplets' | 'feather' | 'sun';
}

export interface AeroSoftColour {
  number: string;
  name: string;
  swatchHex: string;
}

export interface AeroSoftSpec {
  label: string;
  value: string;
}

export interface AeroSoftBrandingCapability {
  id: string;
  title: string;
  description: string;
}

export interface AeroSoftApplication {
  id: string;
  title: string;
  description: string;
}

export interface AeroSoftOrderStep {
  step: string;
  title: string;
  description: string;
}

export interface AeroSoftFaq {
  question: string;
  answer: string;
}

export const AEROSOFT_FEATURES: AeroSoftFeature[] = [
  {
    id: 'germ-shield',
    title: 'Germ Shield',
    subtitle: 'Antimicrobial feature',
    description:
      'Catalogue-specified antimicrobial feature designed to help keep corporate polo uniforms fresh across extended workplace shifts.',
    icon: 'shield',
  },
  {
    id: 'aero-dry',
    title: 'Aero Dry',
    subtitle: 'Moisture management',
    description:
      'Engineered for moisture management in 100% micro polyester fabric to support everyday breathability and active comfort.',
    icon: 'droplets',
  },
  {
    id: 'ultra-soft',
    title: 'Ultra Soft',
    subtitle: 'Comfortable soft-touch fabric',
    description:
      'Smooth, comfortable soft-touch fabric handfeel built for office, hospitality, retail, and daily team uniform wear.',
    icon: 'feather',
  },
  {
    id: 'uv-protection',
    title: 'UV Protection',
    subtitle: 'UPF 50+ and above',
    description:
      'Provides UPF 50+ and above UV protection as specified in the AeroSoft product catalogue for outdoor corporate and field teams.',
    icon: 'sun',
  },
];

export const AEROSOFT_SPECS: AeroSoftSpec[] = [
  { label: 'Product', value: 'AeroSoft Polo T-Shirt' },
  { label: 'Fabric Composition', value: '100% Micro Polyester' },
  { label: 'GSM', value: '200 GSM' },
  { label: 'Fit Options', value: 'Regular Fit' },
  { label: 'Collar', value: 'Rib Collar' },
  { label: 'Placket', value: '2-Button Placket' },
  { label: 'Logo Customization', value: 'Embroidery Available' },
  { label: 'Printing Methods', value: 'Screen Printing, DTF Printing, Sublimation' },
  { label: 'Available Colours', value: '20 colour options' },
  { label: 'Size Range', value: 'S to 3XL' },
  { label: 'Minimum Order Quantity', value: '100 Pieces Per Colour' },
  { label: 'Sampling', value: 'Paid Sample Available' },
  {
    label: 'Bulk Production Timeline',
    value:
      "Depends on the customer's confirmed order quantity and production requirements. Final delivery timeline will be provided during quotation.",
  },
];

export const AEROSOFT_COLOURS: AeroSoftColour[] = [
  { number: '01', name: 'French Wine', swatchHex: '#6E1F2E' },
  { number: '02', name: 'Black Melange', swatchHex: '#4E5155' },
  { number: '03', name: 'White', swatchHex: '#F3F4F6' },
  { number: '04', name: 'True Navy', swatchHex: '#242A3D' },
  { number: '05', name: 'Rama Blue', swatchHex: '#1F3E67' },
  { number: '06', name: 'Pine Green', swatchHex: '#25382C' },
  { number: '07', name: 'I Blue Melange', swatchHex: '#5C8DBD' },
  { number: '08', name: 'Arrow Red', swatchHex: '#C41D26' },
  { number: '09', name: 'Beige', swatchHex: '#BEB59A' },
  { number: '10', name: 'Woody Orange', swatchHex: '#D36E2F' },
  { number: '11', name: 'Navy Melange', swatchHex: '#6E7985' },
  { number: '12', name: 'Mint', swatchHex: '#A7DBC9' },
  { number: '13', name: 'Lt Grey Melange', swatchHex: '#B6B9BD' },
  { number: '14', name: 'Aluminium', swatchHex: '#C5C6C0' },
  { number: '15', name: 'Emerald Green', swatchHex: '#199E64' },
  { number: '16', name: 'Olive', swatchHex: '#5D5B44' },
  { number: '17', name: 'Black', swatchHex: '#181A1D' },
  { number: '18', name: 'Chrome Yellow', swatchHex: '#E3C42E' },
  { number: '19', name: 'Imperial Blue', swatchHex: '#2A4EA2' },
  { number: '20', name: 'Carbon Grey Mel', swatchHex: '#696C70' },
];

export const AEROSOFT_FITS = ['Regular Fit', 'Slim Fit'] as const;

export const AEROSOFT_SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL'] as const;

export const AEROSOFT_BRANDING_CAPABILITIES: AeroSoftBrandingCapability[] = [
  {
    id: 'embroidery',
    title: 'Logo Embroidery',
    description:
      'Stitched corporate logos, crests, and monograms suited for formal chest and sleeve uniform placements.',
  },
  {
    id: 'screen-printing',
    title: 'Screen Printing',
    description:
      'Layered ink branding capability suited for bold corporate graphics and high-volume uniform runs.',
  },
  {
    id: 'dtf-printing',
    title: 'DTF Printing',
    description:
      'Direct-to-Film transfer capability for crisp multi-colour emblems and detailed organization logos.',
  },
  {
    id: 'sublimation-printing',
    title: 'Sublimation Printing',
    description:
      'Sublimation branding option where compatible with garment shade and customer artwork specifications.',
  },
];

export const AEROSOFT_APPLICATIONS: AeroSoftApplication[] = [
  {
    id: 'corporate-office',
    title: 'Corporate Office Uniforms',
    description:
      'Consistent, collared daily workwear crafted for corporate teams seeking smart-casual uniformity across departments.',
  },
  {
    id: 'hospitality-hotel',
    title: 'Hospitality & Hotel Staff',
    description:
      'Soft-touch, moisture-managing polos suited for front-desk associates, concierge personnel, and hospitality service crews.',
  },
  {
    id: 'retail-showroom',
    title: 'Retail & Showroom Teams',
    description:
      'Easy-to-spot branded polo uniforms that help customers identify floor advisors and showroom specialists effortlessly.',
  },
  {
    id: 'sales-marketing',
    title: 'Sales & Marketing Teams',
    description:
      'Lightweight, UPF 50+ micro polyester polo shirts built for field representatives, client visits, and outreach drives.',
  },
  {
    id: 'industrial-business',
    title: 'Industrial & Business Organizations',
    description:
      'Structured 200 GSM corporate polo uniforms tailored for supervisors, facility teams, and enterprise operations staff.',
  },
  {
    id: 'customer-service',
    title: 'Customer Service Teams',
    description:
      'Presentable, antimicrobial-treated uniforms suited for support desks, field technicians, and service personnel.',
  },
  {
    id: 'promotional-corporate',
    title: 'Promotional Corporate Apparel',
    description:
      'Coordinated branded polo T-shirts for annual conferences, product launches, dealer meets, and corporate campaigns.',
  },
];

export const AEROSOFT_ORDER_STEPS: AeroSoftOrderStep[] = [
  {
    step: '01',
    title: 'Share Your Requirements',
    description: 'Provide colour, fit, size breakdown, branding and quantity.',
  },
  {
    step: '02',
    title: 'Receive a Bulk Quotation',
    description: 'Our team evaluates the specifications and provides pricing.',
  },
  {
    step: '03',
    title: 'Approve Your Sample',
    description:
      'Paid sample availability allows you to review the garment before bulk production.',
  },
  {
    step: '04',
    title: 'Confirm Your Order',
    description: 'Finalize colour, branding, quantities and production specifications.',
  },
  {
    step: '05',
    title: 'Production & Dispatch',
    description:
      'Bulk production and delivery timelines are confirmed according to order quantity and requirements.',
  },
];

export const AEROSOFT_FAQS: AeroSoftFaq[] = [
  {
    question: 'What is the fabric composition of AeroSoft Polo T-Shirts?',
    answer:
      'AeroSoft Polo T-Shirts are crafted from 100% micro polyester (200 GSM), featuring Germ Shield antimicrobial treatment, Aero Dry moisture management, an Ultra Soft handfeel, and UPF 50+ UV protection.',
  },
  {
    question: 'What is the minimum order quantity?',
    answer: 'The minimum order quantity is 100 pieces per colour.',
  },
  {
    question: 'Are paid samples available?',
    answer:
      'Yes, paid samples are available so your team can review the garment fabric, fit, colour, and branding prior to confirming bulk production.',
  },
  {
    question: 'How long does bulk production take?',
    answer:
      'Bulk production depends on the quantity and specifications confirmed by the customer. A final delivery timeline will be provided during quotation.',
  },
  {
    question: 'Can I order corporate uniforms for my company?',
    answer:
      'Yes. AeroSoft Polo T-Shirts are designed for corporate office uniforms, hospitality and hotel staff, retail and showroom teams, sales and marketing teams, industrial organizations, customer service teams, and promotional corporate apparel.',
  },
];
