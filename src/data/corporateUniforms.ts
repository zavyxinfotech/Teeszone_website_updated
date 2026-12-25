export interface CorporateGarmentCategory {
  id: string;
  name: string;
  description: string;
  fabricNote: string;
}

export interface AeroSoftBrochureColour {
  number: string;
  name: string;
  swatchHex: string;
  swatchNote?: string;
}

export interface CorporateUniformSpec {
  label: string;
  value: string;
}

export interface CorporateOrderStep {
  step: string;
  title: string;
  description: string;
}

export interface CorporateFaq {
  question: string;
  answer: string;
}

export const CORPORATE_INDUSTRY_APPLICATIONS = [
  {
    id: 'corporate-offices',
    name: 'Corporate Offices',
    description:
      'Consistent collared uniforms and smart-casual tees tailored for daily office staff and multi-department teams.',
  },
  {
    id: 'business-organizations',
    name: 'Business Organizations',
    description:
      'Coordinated organization-wide branded workwear built to maintain a unified visual identity across branches.',
  },
  {
    id: 'hospitality-teams',
    name: 'Hospitality Teams',
    description:
      'Presentable polo shirts and uniform garments suited for guest-facing hospitality and service associates.',
  },
  {
    id: 'sales-field-staff',
    name: 'Sales and Field Staff',
    description:
      'Practical branded apparel options designed for on-ground sales representatives and outdoor client visits.',
  },
  {
    id: 'service-teams',
    name: 'Service Teams',
    description:
      'Comfortable branded uniforms suited for technical support crews, installation personnel, and facility teams.',
  },
  {
    id: 'workplace-programs',
    name: 'Workplace Uniform Programs',
    description:
      'Structured bulk uniform fulfillment with repeatable sizing, logo placement consistency, and quotation support.',
  },
] as const;

export const CORPORATE_GARMENT_CATEGORIES: CorporateGarmentCategory[] = [
  {
    id: 'polo-tshirts',
    name: 'Polo T-Shirts',
    description:
      'Collared corporate polo T-shirts including AeroSoft 100% micro polyester options as well as cotton pique styles confirmed on enquiry.',
    fabricNote: 'AeroSoft & Cotton Pique options available',
  },
  {
    id: 'round-neck-tshirts',
    name: 'Round Neck T-Shirts',
    description:
      'Versatile crew-neck staff T-shirts suited for workplace teams, onboarding kits, and corporate outreach campaigns.',
    fabricNote: 'Fabric & GSM confirmed per garment style',
  },
  {
    id: 'full-sleeve-tshirts',
    name: 'Full Sleeve T-Shirts',
    description:
      'Full-sleeve corporate T-shirts for warehouse staff, operations teams, and climate-controlled office environments.',
    fabricNote: 'Availability & GSM confirmed per enquiry',
  },
  {
    id: 'hoodies',
    name: 'Hoodies',
    description:
      'Branded corporate hoodies and pullover layers suited for employee welcome kits, winter uniforms, and campus apparel.',
    fabricNote: 'Fleece weight & stock confirmed on enquiry',
  },
  {
    id: 'other-apparel',
    name: 'Other Apparel Categories',
    description:
      'Additional workplace garment requirements and custom team kits evaluated individually against production capability and MOQ.',
    fabricNote: 'Confirmed during requirement evaluation',
  },
];

export const CORPORATE_AEROSOFT_SPECS: CorporateUniformSpec[] = [
  { label: 'Fabric Composition', value: '100% Micro Polyester' },
  { label: 'Fabric GSM', value: '200 GSM' },
  { label: 'Fit', value: 'Regular Fit and Slim Fit' },
  { label: 'Collar', value: 'Rib Collar' },
  { label: 'Placket', value: '2-Button Placket' },
  { label: 'Available Sizes', value: 'S, M, L, XL, 2XL, 3XL' },
  {
    label: 'Branding Options',
    value: 'Screen Printing, DTF Printing, Sublimation Printing, Embroidery',
  },
  { label: 'MOQ', value: '100 Pieces per Colour' },
  { label: 'Sampling', value: 'Paid Sample Available' },
  {
    label: 'Bulk Production Timeline',
    value:
      'Production and delivery timelines depend on the order quantity and customer requirements. Confirm the timeline during quotation.',
  },
];

// Brochure Page 1 ("Men's AeroSoft Polo T-shirt Size Chart") verbatim measurements
export const AEROSOFT_BROCHURE_SIZE_CHART = [
  { size: 'S', chest: '38', length: '27' },
  { size: 'M', chest: '40', length: '28' },
  { size: 'L', chest: '42', length: '29' },
  { size: 'XL', chest: '44', length: '30' },
  { size: '2XL', chest: '46', length: '31' },
  { size: '3XL', chest: '48', length: '32' },
] as const;

// 20 brochure colours visually referenced directly from AeroSoft Polo Brochure.pdf Page 2
export const CORPORATE_AEROSOFT_COLOURS: AeroSoftBrochureColour[] = [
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
  { number: '20', name: 'Carbon Grey Melange', swatchHex: '#696C70' },
];

export const CORPORATE_CUSTOMIZATION_OPTIONS = [
  {
    id: 'screen-printing',
    title: 'Screen Printing',
    description:
      'Clean layered ink branding suited for high-contrast corporate logos and bulk employee uniform orders.',
  },
  {
    id: 'dtf-printing',
    title: 'DTF Printing',
    description:
      'Direct-to-Film transfer option supporting multi-colour emblems and detailed corporate artwork on compatible garments.',
  },
  {
    id: 'sublimation-printing',
    title: 'Sublimation Printing',
    description:
      'Available on compatible polyester styles and light shades as confirmed with our production team.',
  },
  {
    id: 'embroidery',
    title: 'Embroidery',
    description:
      'Structured thread logo embroidery suited for corporate polo collars, chests, and executive workwear.',
  },
  {
    id: 'logo-placement',
    title: 'Logo Placement',
    description:
      'Left chest, right chest, sleeve, or back placement coordinated around your brand guidelines.',
  },
  {
    id: 'colour-selection',
    title: 'Garment Colour Selection',
    description:
      'Select from catalogue-listed garment colourways, with batch availability confirmed per order.',
  },
  {
    id: 'size-selection',
    title: 'Size Selection',
    description:
      'Structured size breakdowns from S to 3XL (or style-specific sizes) matching team distributions.',
  },
  {
    id: 'custom-enquiry',
    title: 'Custom Apparel Enquiry',
    description:
      'Dedicated team guidance to align garment styles, fabric choice, branding method, and MOQ.',
  },
] as const;

export const CORPORATE_ORDER_PROCESS: CorporateOrderStep[] = [
  {
    step: 'Step 1',
    title: 'Submit Your Enquiry',
    description:
      'Share your garment category, required quantity, colour preferences, size range, and branding requirements.',
  },
  {
    step: 'Step 2',
    title: 'Receive Your Quotation',
    description:
      'TeesZone reviews the requirements and provides a quotation based on product selection and order quantity.',
  },
  {
    step: 'Step 3',
    title: 'Artwork and Sample Approval',
    description:
      'Share brand artwork and logo files to discuss placement and customization methods. Paid samples are available where applicable, and artwork/sample approval is completed before bulk production.',
  },
  {
    step: 'Step 4',
    title: 'Confirm Your Order',
    description:
      'Finalize product specifications, quantities, sizes, branding, quotation, and payment.',
  },
  {
    step: 'Step 5',
    title: 'Bulk Production',
    description:
      'Production timelines are confirmed based on the customer-provided quantity and order requirements.',
  },
  {
    step: 'Step 6',
    title: 'Dispatch and Delivery',
    description:
      'Delivery timelines and transportation details are confirmed during order processing.',
  },
];

export const CORPORATE_UNIFORMS_FAQS: CorporateFaq[] = [
  {
    question: 'What garment types can be included in a custom corporate uniform order?',
    answer:
      'Corporate uniform orders can include Polo T-Shirts (including AeroSoft Corporate Polo T-Shirts), Round Neck T-Shirts, Full Sleeve T-Shirts, Hoodies, and other apparel categories based on availability and customization confirmation.',
  },
  {
    question: 'What are the confirmed specifications for AeroSoft Corporate Polo T-Shirts?',
    answer:
      'AeroSoft Corporate Polo T-Shirts use 100% Micro Polyester fabric at 200 GSM with a Rib Collar and 2-Button Placket, Regular Fit and Slim Fit options, sizes S to 3XL, and a 100-piece per colour MOQ.',
  },
  {
    question: 'Are samples available before bulk corporate uniform manufacturing?',
    answer:
      'Paid samples are available where applicable so your team can verify garment sizing, fabric, and logo customization prior to confirming bulk production.',
  },
  {
    question: 'Which branding and customization options are supported for corporate uniforms?',
    answer:
      'Supported customization options include Screen Printing, DTF Printing, Sublimation Printing (on compatible garments/colours), Embroidery, logo placement, garment colour selection, and size selection. Suitability depends on the selected garment.',
  },
  {
    question: 'How are corporate uniform production and delivery timelines determined?',
    answer:
      'Production and delivery timelines depend on the confirmed order quantity, garment mix, artwork approvals, and transportation details. Final schedules are confirmed during quotation and order processing.',
  },
];
