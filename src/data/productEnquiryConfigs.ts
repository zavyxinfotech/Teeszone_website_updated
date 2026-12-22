export type ProductEnquiryCategoryKey =
  | 'corporate_polo'
  | 'corporate_uniform'
  | 'black_apparel'
  | 'promotional_event'
  | 'sportswear';

export type FieldType =
  | 'text'
  | 'email'
  | 'tel'
  | 'number'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox-group'
  | 'color-swatches'
  | 'date'
  | 'file';

export interface EnquiryFieldConfig {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  helperText?: string;
  required?: boolean;
  enabled?: boolean;
  options?: string[];
  colSpan?: 1 | 2;
}

export interface EnquirySectionConfig {
  id: string;
  title: string;
  mobilePrompt: string;
  fields: EnquiryFieldConfig[];
}

export interface ProductEnquiryPageConfig {
  category: ProductEnquiryCategoryKey;
  formKey: string;
  route: string;
  apiEndpoint: string;
  seoTitle: string;
  seoDescription: string;
  desktopHeroImage?: string;
  mobileHeroImage?: string;
  heroHeadingLine1: string;
  heroHeadingLine2: string;
  heroSubtitle: string;
  submitLabel: string;
  successTitle: string;
  successDescription: string;
  highlights: { line1: string; line2: string }[];
  sections: EnquirySectionConfig[];
}

export const PRODUCT_ENQUIRY_CONFIGS: Record<
  ProductEnquiryCategoryKey,
  ProductEnquiryPageConfig
> = {
  corporate_polo: {
    category: 'corporate_polo',
    formKey: 'corporate_polo_enquiry',
    route: '/corporate-polo-enquiry',
    apiEndpoint: '/api/corporate-polo-enquiries/create.php',
    seoTitle: 'Corporate Polo T-Shirts Quotation | Custom AeroSoft Polos – TeesZone',
    seoDescription:
      'Request a bulk quotation for custom Corporate Polo T-Shirts with embroidered or printed logos, AeroSoft micro-polyester fabrics, and Pan-India delivery.',
    desktopHeroImage: '/images/hero-corporate-polo-desktop.jpg',
    mobileHeroImage: '/images/hero-corporate-polo-mobile.jpg',
    heroHeadingLine1: 'Plan Your',
    heroHeadingLine2: 'Corporate Polo T-Shirt Requirement',
    heroSubtitle:
      'Share a few details and let our team suggest the best corporate polo solution for your brand.',
    submitLabel: 'REQUEST A QUOTATION',
    successTitle: 'Corporate Polo Quotation Request Received',
    successDescription:
      'Our corporate apparel specialists will prepare your custom polo pricing and sample options shortly.',
    highlights: [
      { line1: 'AeroSoft', line2: 'Micro-Polyester' },
      { line1: 'HD Logo', line2: 'Embroidery' },
      { line1: 'Colour-Fast', line2: 'Dyeing' },
      { line1: 'On-Time', line2: 'Bulk Dispatch' },
    ],
    sections: [
      {
        id: 'company-details',
        title: '1. Company Details',
        mobilePrompt: "Let's get started! Tell us about your company.",
        fields: [
          { name: 'organizationName', label: 'Company Name', type: 'text', placeholder: 'e.g., Acme Technologies Pvt. Ltd.', required: true, colSpan: 2 },
          { name: 'contactPerson', label: 'Contact Person & Designation', type: 'text', placeholder: 'Full Name & Designation', required: true, colSpan: 2 },
          { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', placeholder: '10-digit mobile number', required: true, colSpan: 1 },
          { name: 'email', label: 'Email Address', type: 'email', placeholder: 'name@company.com', required: true, colSpan: 1 },
          { name: 'companyLocation', label: 'Company Location', type: 'text', placeholder: 'City / District', required: true, colSpan: 2 },
        ],
      },
      {
        id: 'polo-requirements',
        title: '2. Polo Colours & Fabric',
        mobilePrompt: 'Select your polo quantity, colours, and fabric preference.',
        fields: [
          {
            name: 'quantity',
            label: 'Approximate Quantity',
            type: 'select',
            required: true,
            colSpan: 1,
            options: ['25 – 50 pcs', '51 – 150 pcs', '151 – 500 pcs', '501 – 1,000 pcs', '1,000+ pcs'],
          },
          {
            name: 'fabricPreference',
            label: 'Fabric Preference',
            type: 'select',
            required: true,
            colSpan: 1,
            options: [
              'AeroSoft 100% Micro Polyester (180 GSM)',
              'Cotton Rich Pique (220 GSM)',
              '100% Combed Cotton Pique (240 GSM)',
              'Dry-Fit Honeycomb Mesh',
              'Recommend Best Option',
            ],
          },
          {
            name: 'poloColors',
            label: 'Polo T-Shirt Colours',
            type: 'color-swatches',
            required: true,
            colSpan: 2,
          },
        ],
      },
      {
        id: 'branding-delivery',
        title: '3. Branding, Sizing & Delivery',
        mobilePrompt: 'Final step! Share customisation, sizing, and delivery details.',
        fields: [
          {
            name: 'logoCustomisation',
            label: 'Logo Customisation',
            type: 'select',
            required: true,
            colSpan: 1,
            options: [
              'Left Chest Logo',
              'Left Chest + Sleeve Logo',
              'Chest + Back Branding',
              'Unbranded / No Logo',
            ],
          },
          {
            name: 'printingRequirements',
            label: 'Printing / Embroidery Requirements',
            type: 'select',
            required: true,
            colSpan: 1,
            options: [
              'Computerised Embroidery',
              'Screen Printing',
              'DTF Full-Colour Transfer',
              'Sublimation',
              'Recommend Best Method',
            ],
          },
          {
            name: 'deliveryRequirement',
            label: 'Delivery Requirement',
            type: 'select',
            required: true,
            colSpan: 1,
            options: ['Urgent (Within 2 Weeks)', 'Standard (3 – 4 Weeks)', 'Planned Rollout (1 – 2 Months)', 'Flexible'],
          },
          {
            name: 'sizeBreakdown',
            label: 'Size Breakdown',
            type: 'text',
            placeholder: 'e.g., S: 15, M: 40, L: 35, XL: 20, XXL: 10',
            required: false,
            colSpan: 1,
          },
          {
            name: 'additionalRequirements',
            label: 'Additional Requirements',
            type: 'textarea',
            placeholder: 'Tipping collar details, pocket requirement, individual polybag packing, etc.',
            required: false,
            colSpan: 2,
          },
        ],
      },
    ],
  },

  corporate_uniform: {
    category: 'corporate_uniform',
    formKey: 'corporate_uniform_enquiry',
    route: '/corporate-uniform-enquiry',
    apiEndpoint: '/api/corporate-uniform-enquiries/create.php',
    seoTitle: 'Custom Corporate Uniforms Quotation | Workwear – TeesZone',
    seoDescription:
      'Request a tailored corporate uniform quotation for staff polos, shirts, jackets, and coordinated workwear from TeesZone.',
    desktopHeroImage: '/images/hero-corporate-uniform-desktop.jpg',
    mobileHeroImage: '/images/hero-corporate-uniform-mobile.jpg',
    heroHeadingLine1: 'Plan Your',
    heroHeadingLine2: 'Corporate Uniform Requirement',
    heroSubtitle:
      'Share your team size, industry, uniform mix, and branding requirements for coordinated corporate workwear.',
    submitLabel: 'REQUEST A QUOTATION',
    successTitle: 'Corporate Uniform Enquiry Saved',
    successDescription:
      'Our institutional & corporate uniform team will review your requirements and get back with a tailored proposal.',
    highlights: [
      { line1: 'Consistent', line2: 'Brand Identity' },
      { line1: 'Multi-Garment', line2: 'Uniform Kits' },
      { line1: 'Pre-Production', line2: 'Sample Approval' },
      { line1: 'Repeat', line2: 'Reorder Support' },
    ],
    sections: [
      {
        id: 'company',
        title: '1. Company & Industry Details',
        mobilePrompt: 'Tell us about your company and industry.',
        fields: [
          { name: 'organizationName', label: 'Company Name', type: 'text', placeholder: 'e.g., Apex Logistics India Pvt. Ltd.', required: true, colSpan: 2 },
          { name: 'contactPerson', label: 'Contact Person', type: 'text', placeholder: 'Full Name & Role', required: true, colSpan: 1 },
          {
            name: 'industryType',
            label: 'Industry / Business Type',
            type: 'select',
            required: true,
            colSpan: 1,
            options: [
              'IT & Corporate Offices',
              'Manufacturing & Industrial',
              'Logistics & Warehousing',
              'Retail & Hospitality',
              'Healthcare & Diagnostics',
              'Automobile & Dealerships',
              'Other Industry',
            ],
          },
          { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', placeholder: '10-digit mobile number', required: true, colSpan: 1 },
          { name: 'email', label: 'Email', type: 'email', placeholder: 'procurement@company.com', required: true, colSpan: 1 },
        ],
      },
      {
        id: 'uniforms',
        title: '2. Uniform Category & Workforce Size',
        mobilePrompt: 'Specify number of employees, uniform category, and fabric.',
        fields: [
          {
            name: 'employeeCount',
            label: 'Number of Employees',
            type: 'select',
            required: true,
            colSpan: 1,
            options: ['25 – 50 Employees', '51 – 150 Employees', '151 – 500 Employees', '501 – 1,000 Employees', '1,000+ Employees'],
          },
          {
            name: 'fabricPreference',
            label: 'Fabric Preference',
            type: 'select',
            required: true,
            colSpan: 1,
            options: [
              'AeroSoft Performance Micro-Poly',
              'Combed Cotton Pique',
              'Polycotton Twill / Workwear Blend',
              'Breathable Dry-Fit',
              'Mixed Fabrics by Department',
            ],
          },
          {
            name: 'uniformTypes',
            label: 'Uniform Category',
            type: 'checkbox-group',
            required: true,
            colSpan: 2,
            options: [
              'Corporate Polo T-Shirts',
              'Round Neck Staff Tees',
              'Formal / Industrial Shirts',
              'Hoodies / Winter Jackets',
              'Workwear Trousers / Cargo',
              'Complete Employee Kit',
            ],
          },
          {
            name: 'uniformColors',
            label: 'Fabric Colour Options',
            type: 'color-swatches',
            required: true,
            colSpan: 2,
          },
        ],
      },
      {
        id: 'branding',
        title: '3. Logo, Sizing & Delivery Requirement',
        mobilePrompt: 'Final step! Share logo requirements, sizing, and delivery timeline.',
        fields: [
          {
            name: 'logoRequirements',
            label: 'Logo Requirements',
            type: 'select',
            required: true,
            colSpan: 1,
            options: [
              'Chest Embroidery Only',
              'Chest Embroidery + Back Print',
              'Screen / DTF Logo Print',
              'Reflective Safety Branding',
              'Need Design Consultation',
            ],
          },
          {
            name: 'deliveryTimeline',
            label: 'Delivery Requirement',
            type: 'select',
            required: true,
            colSpan: 1,
            options: [
              'Urgent (Within 2 Weeks)',
              'Standard (3 – 4 Weeks)',
              'Scheduled Rollout (1 – 2 Months)',
              'Annual / Phased Supply',
            ],
          },
          {
            name: 'sizeBreakdown',
            label: 'Size Breakdown',
            type: 'text',
            placeholder: 'e.g., XS to 3XL mix or department-wise counts',
            required: false,
            colSpan: 2,
          },
          {
            name: 'customisationDetails',
            label: 'Customisation Details',
            type: 'textarea',
            placeholder: 'Department colour coding, reflective strips, name tags, etc.',
            required: false,
            colSpan: 2,
          },
        ],
      },
    ],
  },

  black_apparel: {
    category: 'black_apparel',
    formKey: 'black_apparel_enquiry',
    route: '/black-apparel-enquiry',
    apiEndpoint: '/api/black-apparel-enquiries/create.php',
    seoTitle: 'Black Apparel Wholesale Quotation | Plain & Blank Tees – TeesZone',
    seoDescription:
      'Enquire for wholesale blank T-shirts, oversized tees, polos, and hoodies directly from our Tiruppur factory.',
    desktopHeroImage: '/images/hero-blank-apparel-desktop.jpg',
    mobileHeroImage: '/images/hero-blank-apparel-mobile.jpg',
    heroHeadingLine1: 'Plan Your',
    heroHeadingLine2: 'Black Apparel Wholesale Order',
    heroSubtitle:
      'Direct-from-Tiruppur wholesale pricing on jet-black and blank tees, oversized streetwear, polos, and fleece hoodies.',
    submitLabel: 'REQUEST A QUOTATION',
    successTitle: 'Wholesale Enquiry Submitted',
    successDescription:
      'Our wholesale dispatch team will share tier pricing, GSM specs, and stock availability shortly.',
    highlights: [
      { line1: 'Factory-Direct', line2: 'Tier Pricing' },
      { line1: '180–320 GSM', line2: 'Bio-Washed' },
      { line1: 'Pre-Shrunk', line2: 'Zero-Logo Stock' },
      { line1: 'Pan-India', line2: 'Bulk Dispatch' },
    ],
    sections: [
      {
        id: 'business',
        title: '1. Business Details',
        mobilePrompt: 'Tell us about your brand or wholesale business.',
        fields: [
          { name: 'organizationName', label: 'Business Name', type: 'text', placeholder: 'e.g., Urban Thread Studio / PrintHub', required: true, colSpan: 2 },
          { name: 'contactPerson', label: 'Contact Person', type: 'text', placeholder: 'Full Name', required: true, colSpan: 2 },
          { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', placeholder: '10-digit mobile number', required: true, colSpan: 1 },
          { name: 'email', label: 'Email', type: 'email', placeholder: 'orders@yourbrand.com', required: true, colSpan: 1 },
          { name: 'deliveryLocation', label: 'Business Location', type: 'text', placeholder: 'City / State', required: true, colSpan: 2 },
        ],
      },
      {
        id: 'wholesale-specs',
        title: '2. Product Types, Quantity & Fabric',
        mobilePrompt: 'Select product types, required quantity, and fabric preference.',
        fields: [
          {
            name: 'quantity',
            label: 'Required Quantity',
            type: 'select',
            required: true,
            colSpan: 1,
            options: ['50 – 100 pcs', '101 – 300 pcs', '301 – 1,000 pcs', '1,001 – 5,000 pcs', '5,000+ pcs'],
          },
          {
            name: 'fabricPreference',
            label: 'Fabric Preference',
            type: 'select',
            required: true,
            colSpan: 1,
            options: [
              '180 GSM Combed Cotton (Bio-Wash)',
              '220 GSM Heavyweight Cotton',
              '240 GSM French Terry (Oversized)',
              '320 GSM Loopknit / Fleece',
              'Micro-Polyester / Dry-Fit',
            ],
          },
          {
            name: 'productTypes',
            label: 'Product Types',
            type: 'checkbox-group',
            required: true,
            colSpan: 2,
            options: [
              'Blank Round Neck Tees',
              'Oversized Drop-Shoulder Tees',
              'Blank Polo T-Shirts',
              'Blank Pullover Hoodies',
              'Zipper Hoodies / Sweatshirts',
            ],
          },
        ],
      },
      {
        id: 'sizing-notes',
        title: '3. Size Breakdown & Additional Notes',
        mobilePrompt: 'Final step! Share size breakdown and additional requirements.',
        fields: [
          {
            name: 'sizeBreakdown',
            label: 'Size Breakdown',
            type: 'text',
            placeholder: 'e.g., S: 20, M: 50, L: 50, XL: 30, XXL: 10',
            required: false,
            colSpan: 2,
          },
          {
            name: 'additionalRequirements',
            label: 'Additional Requirements',
            type: 'textarea',
            placeholder: 'Colour mix, GSM notes, neck label / custom packing preferences.',
            required: false,
            colSpan: 2,
          },
        ],
      },
    ],
  },

  promotional_event: {
    category: 'promotional_event',
    formKey: 'promotional_tshirt_enquiry',
    route: '/promotional-tshirt-enquiry',
    apiEndpoint: '/api/promotional-tshirt-enquiries/create.php',
    seoTitle: 'Promotional & Event T-Shirts Quotation | Bulk Events – TeesZone',
    seoDescription:
      'Get fast quotation and deadline-guaranteed printing for marathons, college fests, corporate events, and promotional campaigns.',
    desktopHeroImage: '/images/hero-promotional-desktop.jpg',
    mobileHeroImage: '/images/hero-promotional-mobile.jpg',
    heroHeadingLine1: 'Plan Your',
    heroHeadingLine2: 'Promotional & Event T-Shirt Order',
    heroSubtitle:
      'Share your event date, quantity, printing style, and delivery location for fast turnaround pricing.',
    submitLabel: 'REQUEST A QUOTATION',
    successTitle: 'Event T-Shirt Enquiry Received',
    successDescription:
      'Our event production desk will confirm delivery feasibility against your event date and send pricing.',
    highlights: [
      { line1: 'Event-Date', line2: 'Aligned Delivery' },
      { line1: 'Vibrant', line2: 'Screen & DTF' },
      { line1: 'Budget to', line2: 'Premium GSM' },
      { line1: 'Bulk Event', line2: 'Packing' },
    ],
    sections: [
      {
        id: 'event-org',
        title: '1. Organisation & Contact Details',
        mobilePrompt: 'Tell us about your organisation and event.',
        fields: [
          { name: 'organizationName', label: 'Organisation / Event Name', type: 'text', placeholder: 'e.g., Chennai Marathon / TechFest 2027', required: true, colSpan: 2 },
          { name: 'contactPerson', label: 'Contact Person', type: 'text', placeholder: 'Coordinator / Organiser Name', required: true, colSpan: 2 },
          { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', placeholder: '10-digit mobile number', required: true, colSpan: 1 },
          { name: 'email', label: 'Email', type: 'email', placeholder: 'events@organisation.org', required: true, colSpan: 1 },
        ],
      },
      {
        id: 'event-specs',
        title: '2. Event Date, Quantity & T-Shirt Type',
        mobilePrompt: 'Share your event date, quantity, and T-shirt type.',
        fields: [
          { name: 'eventDate', label: 'Event Date', type: 'date', required: true, colSpan: 1 },
          {
            name: 'quantity',
            label: 'Required Quantity',
            type: 'select',
            required: true,
            colSpan: 1,
            options: ['50 – 150 pcs', '151 – 500 pcs', '501 – 1,500 pcs', '1,501 – 5,000 pcs', '5,000+ pcs'],
          },
          {
            name: 'tshirtTypes',
            label: 'T-Shirt Type',
            type: 'checkbox-group',
            required: true,
            colSpan: 2,
            options: [
              'Promotional Round Neck (Cotton)',
              'Marathon / Dry-Fit Event Tees',
              'Event Crew Polo T-Shirts',
              'Oversized Merch / Fest Tees',
              'Caps / Tote Bags Add-on',
            ],
          },
        ],
      },
      {
        id: 'printing',
        title: '3. Colour, Printing & Delivery Location',
        mobilePrompt: 'Final step! Share colour preference, printing, and delivery location.',
        fields: [
          { name: 'colorPreference', label: 'Colour Preference', type: 'text', placeholder: 'e.g., White, Navy Blue, Neon Yellow', required: false, colSpan: 1 },
          {
            name: 'printingRequirements',
            label: 'Printing Requirements',
            type: 'select',
            required: true,
            colSpan: 1,
            options: [
              'Single-Colour Screen Print',
              'Multi-Colour Screen Print',
              'Full-Colour DTF Print',
              'All-Over Sublimation (Dry-Fit)',
              'Front + Back + Sleeve Branding',
            ],
          },
          { name: 'deliveryLocation', label: 'Delivery Location', type: 'text', placeholder: 'e.g., Chennai, Tamil Nadu', required: true, colSpan: 1 },
          { name: 'sizeBreakdown', label: 'Size Breakdown', type: 'text', placeholder: 'e.g., S: 50, M: 150, L: 150, XL: 100', required: false, colSpan: 1 },
        ],
      },
    ],
  },

  sportswear: {
    category: 'sportswear',
    formKey: 'sportswear_enquiry',
    route: '/sportswear-enquiry',
    apiEndpoint: '/api/sportswear-enquiries/create.php',
    seoTitle: 'Sportswear & Team Jersey Quotation | Custom Kits – TeesZone',
    seoDescription:
      'Request a quotation for custom sports jerseys, track suits, and academy kits with sublimation printing and player names/numbers.',
    desktopHeroImage: '/images/hero-sportswear-desktop.jpg',
    mobileHeroImage: '/images/hero-sportswear-mobile.jpg',
    heroHeadingLine1: 'Plan Your',
    heroHeadingLine2: 'Custom Sportswear Requirement',
    heroSubtitle:
      'Share your sport, jersey or track suit mix, performance fabric, and player customisation needs.',
    submitLabel: 'REQUEST A QUOTATION',
    successTitle: 'Sportswear Quotation Request Saved',
    successDescription:
      'Our sportswear production team will review your kit requirements and share fabric & sublimation options.',
    highlights: [
      { line1: 'Moisture-Wick', line2: 'Dry-Fit Tech' },
      { line1: 'Full-Body', line2: 'Sublimation' },
      { line1: 'Name & Number', line2: 'Customisation' },
      { line1: 'Academy &', line2: 'Club Ready' },
    ],
    sections: [
      {
        id: 'team',
        title: '1. Team / Organisation Details',
        mobilePrompt: 'Tell us about your team, club, or sports academy.',
        fields: [
          { name: 'organizationName', label: 'Team / Organisation Name', type: 'text', placeholder: 'e.g., Coimbatore Titans Cricket Academy', required: true, colSpan: 2 },
          { name: 'contactPerson', label: 'Contact Person', type: 'text', placeholder: 'Coach / Manager / Coordinator Name', required: true, colSpan: 1 },
          {
            name: 'sportsCategory',
            label: 'Sports Category',
            type: 'select',
            required: true,
            colSpan: 1,
            options: [
              'Cricket',
              'Football / Futsal',
              'Basketball / Volleyball',
              'Athletics / Running / Marathon',
              'Badminton / Tennis',
              'Multi-Sport Academy / College',
            ],
          },
          { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', placeholder: '10-digit mobile number', required: true, colSpan: 1 },
          { name: 'email', label: 'Email', type: 'email', placeholder: 'team@academy.in', required: true, colSpan: 1 },
        ],
      },
      {
        id: 'kit-specs',
        title: '2. Product Type, Quantity & Fabric',
        mobilePrompt: 'Select product type, required quantity, and performance fabric.',
        fields: [
          {
            name: 'productType',
            label: 'Product Type',
            type: 'select',
            required: true,
            colSpan: 1,
            options: ['Team Match Kit', 'Training / Practice Kit', 'Track Suit Set', 'Academy Uniform Kit', 'Tournament Merchandise'],
          },
          {
            name: 'quantity',
            label: 'Required Quantity',
            type: 'select',
            required: true,
            colSpan: 1,
            options: ['20 – 50 kits', '51 – 150 kits', '151 – 500 kits', '500+ kits'],
          },
          {
            name: 'fabricPreference',
            label: 'Fabric Preference',
            type: 'select',
            required: true,
            colSpan: 2,
            options: [
              '140–160 GSM Dot-Knit Dry-Fit',
              '180 GSM Jacquard / Micro-Mesh',
              '4-Way Stretch Performance Poly',
              'NS / Micro-Peach Track Suit Fabric',
              'Recommend Best Sport Fabric',
            ],
          },
          {
            name: 'garmentTypes',
            label: 'Jersey / Track Suit Requirements',
            type: 'checkbox-group',
            required: true,
            colSpan: 2,
            options: [
              'Match Jerseys (Half / Full Sleeve)',
              'Team Shorts / Track Pants',
              'Full Track Suits (Jacket + Lower)',
              'Training Bibs / Practice Tees',
              'Travel Polo & Hoodie Kit',
            ],
          },
        ],
      },
      {
        id: 'sport-custom',
        title: '3. Logo Customisation, Sizing & Delivery',
        mobilePrompt: 'Final step! Share logo customisation, sizing, and delivery date.',
        fields: [
          {
            name: 'customisationRequirements',
            label: 'Logo Customisation',
            type: 'select',
            required: true,
            colSpan: 1,
            options: [
              'Full Sublimation + Player Names & Numbers',
              'Team Crest + Sponsor Logos',
              'Embroidered Crest + Printed Numbers',
              'Standard Team Kit (No Individual Names)',
            ],
          },
          { name: 'deliveryDate', label: 'Delivery Date', type: 'date', required: true, colSpan: 1 },
          {
            name: 'sizeBreakdown',
            label: 'Size Breakdown',
            type: 'text',
            placeholder: 'e.g., Kids 28–34 & Adult S–XXL counts',
            required: false,
            colSpan: 2,
          },
        ],
      },
    ],
  },
};
