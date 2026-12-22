import { ProductCategory } from './products';

export type MetricIconKey = 'layers' | 'package' | 'clock' | 'calendar' | 'sparkles' | 'factory';

export interface CategoryHeroMetric {
  icon: MetricIconKey;
  label: string;
  value: string;
}

export interface CategoryDetail {
  slug: ProductCategory;
  title: string;
  badge: string;
  h1: string;
  tagline: string;
  metaDescription: string;
  heroImage: string;
  heroBg: string;
  heroBgBase: string;
  heroMetrics: CategoryHeroMetric[];
  primaryCtaText: string;
  secondaryCtaText: string;
  overview: string;
  mobileOverview?: string;
  detailsBadge: string;
  detailsHeading: string;
  detailsSubtitle: string;
  brandingTechniques: { name: string; description: string }[];
  specsHeading: string;
  specs: { label: string; value: string }[];
  specsCtaText: string;
  faqBadge: string;
  faqHeading: string;
  faqs: { question: string; answer: string }[];
}

export const categoryDetails: Record<ProductCategory, CategoryDetail> = {
  corporate: {
    slug: 'corporate',
    title: 'AeroSoft Polo T-Shirts',
    badge: 'CORPORATE & WORKPLACE APPAREL',
    h1: 'AeroSoft Polo T-Shirts for Custom Corporate Uniforms',
    tagline: '100% micro polyester 200 GSM corporate polo uniforms in 20 brochure colours',
    metaDescription:
      'Explore custom AeroSoft Polo T-Shirts from TeesZone. Choose 100% micro polyester corporate polo uniforms with embroidery, printing, multiple colours, fit options and bulk manufacturing.',
    heroImage: '/assets/products/polo-cream.webp',
    heroBg: '/assets/images/products/hero/corporate-desktop-1024.webp',
    heroBgBase: '/assets/images/products/hero/corporate',
    heroMetrics: [
      { icon: 'layers', label: 'Fabric', value: '100% Micro Polyester' },
      { icon: 'sparkles', label: 'Weight & UV', value: '200 GSM · UPF 50+' },
      { icon: 'package', label: 'Colour Range', value: '20 Brochure Colours' },
      { icon: 'calendar', label: 'MOQ & Sizing', value: '100 / Colour · S–3XL' },
    ],
    primaryCtaText: 'Get a Bulk Price Quote',
    secondaryCtaText: 'Request a Paid Sample',
    overview:
      'Trusted corporate uniform manufacturers crafting custom corporate polo T-shirts in 100% micro polyester. Ideal for bulk corporate apparel, office teams, and hospitality wear with custom logo branding.',
    detailsBadge: 'POLO CUSTOMIZATION & DETAILS',
    detailsHeading: 'Fabric, Fit & Branding Details',
    detailsSubtitle:
      'Configure your corporate polo T-shirts around your brand identity, garment comfort and order requirements.',
    brandingTechniques: [
      {
        name: 'Fabric Composition, GSM & Fit',
        description:
          'Available in combed cotton pique and cotton-poly blend options in regular or tailored corporate fits. Exact GSM options are confirmed with management based on your selected fabric.',
      },
      {
        name: 'Collar, Placket & Colour Options',
        description:
          'Structured ribbed collars with 2-button or 3-button placket options and coordinated brand colours subject to dye-lot and stock availability.',
      },
      {
        name: 'Embroidery & Printing',
        description:
          'Personalize chest, sleeve or back placements with corporate logo embroidery or screen and DTF printing depending on artwork and fabric.',
      },
    ],
    specsHeading: 'Corporate Polo T-Shirt Specifications',
    specs: [
      {
        label: 'Fabric Composition',
        value: 'Combed cotton pique and cotton-poly blend options (confirmed per order)',
      },
      {
        label: 'GSM',
        value: 'Multiple GSM options available — exact GSM confirmed by management upon enquiry',
      },
      {
        label: 'Fit',
        value: 'Regular and tailored corporate fit options',
      },
      {
        label: 'Collar & Placket Details',
        value: 'Flat-knit rib collar with 2-button or 3-button placket options',
      },
      {
        label: 'Colour Options',
        value: 'Standard and brand-coordinated colours (subject to availability and MOQ)',
      },
      {
        label: 'Embroidery & Printing',
        value: 'Logo embroidery, screen printing and DTF branding options',
      },
      {
        label: 'Size Range',
        value: 'Standard adult corporate sizes — full size chart confirmed prior to order',
      },
      {
        label: 'MOQ',
        value: 'Minimum order quantity confirmed based on style, colourway and branding',
      },
    ],
    specsCtaText: 'Request Bulk Polo Quotation',
    faqBadge: 'CORPORATE POLO FAQs',
    faqHeading: 'Frequently Asked Questions About Corporate Polo T-Shirts',
    faqs: [
      {
        question: 'What fabric composition and GSM options are available for corporate polo T-shirts?',
        answer:
          'Corporate polos are offered in combed cotton pique and cotton-poly blend options. Exact fabric GSM options and availability are confirmed by our team based on your requirement.',
      },
      {
        question: 'Can we choose collar, placket, colour and embroidery or printing details?',
        answer:
          'Yes. Collar style, 2- or 3-button plackets, brand colour options and logo embroidery or printing can be customized subject to order specifications and management confirmation.',
      },
      {
        question: 'How are size range and MOQ confirmed for bulk polo orders?',
        answer:
          'Share your required size breakdown, colourways and approximate quantity through our quotation form. Our team will confirm the exact size range, MOQ and pricing for your order.',
      },
    ],
  },

  'corporate-uniforms': {
    slug: 'corporate-uniforms',
    title: 'Custom Corporate Uniforms',
    badge: 'CORPORATE & WORKPLACE APPAREL',
    h1: 'Custom Corporate Uniforms & Branded Workwear',
    tagline: 'Branded polo T-shirts, staff apparel and structured corporate uniform solutions',
    metaDescription:
      'Explore custom corporate uniforms, branded polo T-shirts and bulk workwear from TeesZone. Choose garment styles, logo customization and wholesale uniform solutions.',
    heroImage: '/assets/images/home/collection-corporate.webp',
    heroBg: '/assets/images/products/hero/corporate-uniforms-desktop-1024.webp',
    heroBgBase: '/assets/images/products/hero/corporate-uniforms',
    heroMetrics: [
      { icon: 'factory', label: 'Applications', value: 'Offices, Retail & Ops' },
      { icon: 'layers', label: 'Garment Styles', value: 'Polos, Tees & Hoodies' },
      { icon: 'sparkles', label: 'AeroSoft Polo', value: '200 GSM · 20+ Colours' },
      { icon: 'clock', label: 'MOQ & Sampling', value: '100 / Colour · Paid Sample' },
    ],
    primaryCtaText: 'Get a Bulk Uniform Quote',
    secondaryCtaText: 'Explore Customization Options',
    overview:
      'TeesZone manufactures custom corporate uniforms, branded polo T-shirts and professional workwear for businesses, offices, hospitality teams and organizations. Choose suitable fabrics, garment styles, colours and branding options to create a consistent professional identity across your workforce.',
    mobileOverview:
      'Custom corporate uniforms and branded polo T-shirts for offices, hospitality, retail, and teams. Bulk workwear manufacturing with custom branding.',
    detailsBadge: 'CORPORATE UNIFORM WORKFLOW',
    detailsHeading: 'Applications, Ordering & Sample Approval',
    detailsSubtitle:
      'A clear end-to-end corporate uniform process built around your industry, garment mix and approval workflow.',
    brandingTechniques: [
      {
        name: 'Industry Applications & Garment Types',
        description:
          'Suitable for corporate offices, hospitality, retail stores, logistics and field teams across collared polos, staff crew-neck T-shirts and coordinated outerwear.',
      },
      {
        name: 'Customisation Options',
        description:
          'Logo embroidery, screen or DTF printing, coordinated department colourways, sleeve branding and custom trim details tailored to brand guidelines.',
      },
      {
        name: 'Ordering Process & Artwork / Sample Approval',
        description:
          'Share requirements and logo artwork, review quotation and digital mockups, complete sample approval where required, and confirm bulk production schedules.',
      },
    ],
    specsHeading: 'Custom Corporate Uniform Details',
    specs: [
      {
        label: 'Industry Applications',
        value: 'Corporate offices, IT teams, hospitality, retail, field service and operations',
      },
      {
        label: 'Garment Types',
        value: 'Corporate polo T-shirts, round-neck staff tees, uniform shirts and team hoodies',
      },
      {
        label: 'Customisation Options',
        value: 'Logo embroidery, chest/back/sleeve printing, brand colours and collar accents',
      },
      {
        label: 'Ordering Process',
        value: '1. Share requirement → 2. Quotation → 3. Artwork & sample approval → 4. Production & dispatch',
      },
      {
        label: 'Artwork & Sample Approval',
        value: 'Digital mockup and pre-production sample review confirmed before bulk run',
      },
      {
        label: 'MOQ & Timelines',
        value: 'Confirmed by management based on garment mix, customisation and schedule',
      },
    ],
    specsCtaText: 'Send Corporate Uniform Enquiry',
    faqBadge: 'CORPORATE UNIFORM FAQs',
    faqHeading: 'Frequently Asked Questions About Custom Corporate Uniforms',
    faqs: [
      {
        question: 'Which industries and garment types do you support for corporate uniforms?',
        answer:
          'We supply uniforms for offices, hospitality, retail, service and field teams, including collared polos, staff T-shirts and coordinated layers based on your requirement.',
      },
      {
        question: 'How does the corporate uniform ordering, artwork and sample approval process work?',
        answer:
          'You share your garment mix, logo files and quantities; we provide a quotation and artwork mockup, arrange sample approval where applicable, and confirm bulk production upon sign-off.',
      },
      {
        question: 'What specifications need confirmation before bulk uniform production?',
        answer:
          'Final fabric GSM, exact size splits, colour availability, MOQ and delivery schedule are confirmed with our team prior to order confirmation.',
      },
    ],
  },

  blank: {
    slug: 'blank',
    title: 'Blank Apparel Wholesale',
    badge: 'BLANK APPAREL WHOLESALE',
    h1: 'Wholesale Blank T-Shirts, Polos & Customizable Apparel',
    tagline: 'Ready-stock and make-to-order unbranded garments across cotton, pique, French Terry & fleece',
    metaDescription:
      'Shop wholesale blank T-shirts, oversized tees, polos and hoodies from TeesZone. Explore fabric options, GSM, colours, sizes and bulk apparel enquiries.',
    heroImage: '/assets/products/oversized-maroon.webp',
    heroBg: '/assets/images/products/hero/blank-desktop-1024.webp',
    heroBgBase: '/assets/images/products/hero/blank',
    heroMetrics: [
      { icon: 'layers', label: 'Catalogue Range', value: '6 Categories · 13 Styles' },
      { icon: 'sparkles', label: 'Fabric & GSM', value: '180 to 370 GSM' },
      { icon: 'package', label: 'MOQ Rules', value: 'Style-Specific MOQ' },
      { icon: 'calendar', label: 'Packing Standard', value: 'Size Label · 5-Pc Pack' },
    ],
    primaryCtaText: 'Get a Wholesale Quote',
    secondaryCtaText: 'Explore Blank Apparel',
    overview:
      'Explore TeesZone blank apparel for clothing brands, resellers, print businesses and private-label projects. Choose from ready-stock and make-to-order garments across multiple styles, fabrics, GSM options, colours and sizes for bulk purchasing and garment customization.',
    mobileOverview:
      'Wholesale blank T-shirts, polos, and apparel for brands and resellers. Multiple fabrics, GSM options, and colours for bulk garment sourcing.',
    detailsBadge: 'WHOLESALE BLANK DETAILS',
    detailsHeading: 'Garment Range, Fabric & Packing',
    detailsSubtitle:
      'Stock-verified blank apparel options prepared for custom printing, relabeling and wholesale supply.',
    brandingTechniques: [
      {
        name: 'Available Garment Types',
        description:
          'Plain round-neck T-shirts, oversized/drop-shoulder tees, blank polos and hoodies offered subject to active inventory and production availability.',
      },
      {
        name: 'Fabric, GSM, Colours & Sizes',
        description:
          'Combed cotton, single jersey and fleece options across core colours and adult sizes; exact GSM options and shade stock are confirmed upon enquiry.',
      },
      {
        name: 'Packing Details & Wholesale MOQ',
        description:
          'Standard folded polybag and master carton packing details along with style- and colour-specific wholesale MOQ are confirmed prior to dispatch.',
      },
    ],
    specsHeading: 'Blank Apparel Wholesale Specifications',
    specs: [
      {
        label: 'Available Garment Types',
        value: 'Crew-neck T-shirts, oversized tees, blank polo shirts and hoodies (stock-dependent)',
      },
      {
        label: 'Fabric & GSM',
        value: 'Combed cotton, single jersey and fleece options — exact GSM confirmed per style',
      },
      {
        label: 'Colours & Sizes',
        value: 'Core and seasonal colourways & adult size range subject to stock availability',
      },
      {
        label: 'Packing Details',
        value: 'Folded bulk / individual polybag and carton packing (confirmed per wholesale order)',
      },
      {
        label: 'MOQ',
        value: 'Wholesale minimum order quantity confirmed by garment style, colour and size mix',
      },
    ],
    specsCtaText: 'Send Wholesale Enquiry',
    faqBadge: 'WHOLESALE BLANK FAQs',
    faqHeading: 'Frequently Asked Questions About Blank Apparel Wholesale',
    faqs: [
      {
        question: 'Which garment types and fabrics are available for blank apparel wholesale?',
        answer:
          'Available blank styles typically include round-neck T-shirts, oversized tees, blank polos and hoodies in combed cotton or fleece options, subject to current stock availability.',
      },
      {
        question: 'How do I confirm GSM, available colours, sizes and wholesale MOQ?',
        answer:
          'Because stock varies by style and shade, share your required garment types and quantities via our wholesale enquiry form so management can confirm exact GSM, colourways, sizes and MOQ.',
      },
      {
        question: 'What packing details are provided for bulk wholesale orders?',
        answer:
          'Orders are packed in bulk cartons with folded or polybagged options as confirmed during order finalization.',
      },
    ],
  },

  'promotional-events': {
    slug: 'promotional-events',
    title: 'Promotional & Event T-shirts',
    badge: 'PROMOTIONAL & EVENT T-SHIRTS',
    h1: 'Promotional & Event T-Shirts for Campaigns & Events',
    tagline: 'Custom printed event apparel planned around quantities, deadlines and availability',
    metaDescription:
      'Promotional and event T-shirts with fabric options, printing methods and availability-dependent delivery planned around your event deadlines.',
    heroImage: '/assets/products/hoodie-white.webp',
    heroBg: '/assets/images/products/hero/promotional-events-desktop-1024.webp',
    heroBgBase: '/assets/images/products/hero/promotional-events',
    heroMetrics: [
      { icon: 'layers', label: 'Fabric Options', value: 'Cotton & Poly Blends' },
      { icon: 'sparkles', label: 'Printing Methods', value: 'Screen, DTF & Heat' },
      { icon: 'package', label: 'Quantity Rules', value: 'Confirmed per Setup' },
      { icon: 'clock', label: 'Event Delivery', value: 'Availability-Dependent' },
    ],
    primaryCtaText: 'Request Event Quotation',
    secondaryCtaText: 'Check Event Timeline',
    overview:
      'TeesZone supplies promotional and event T-shirts for conferences, brand activations, marathons and corporate gatherings. Share your preferred fabric options, printing methods, quantity requirements and event deadlines so we can confirm availability-dependent production and delivery schedules.',
    mobileOverview:
      'Custom promotional T-shirts for events, conferences, and campaigns. Choose fabrics, colours, and printing methods for bulk event apparel.',
    detailsBadge: 'EVENT APPAREL OPTIONS',
    detailsHeading: 'Fabrics, Printing & Event Scheduling',
    detailsSubtitle:
      'Practical promotional apparel options coordinated around print requirements, quantities and target event dates.',
    brandingTechniques: [
      {
        name: 'Fabric Options & Printing Methods',
        description:
          'Choose from single jersey cotton, poly-cotton blends or fleece options paired with screen printing, DTF or heat-transfer branding across chest, back or sleeves.',
      },
      {
        name: 'Quantity Requirements & Event Deadlines',
        description:
          'Minimum quantities depend on the chosen garment style and printing method. Early sharing of event dates and print artwork helps lock suitable production slots.',
      },
      {
        name: 'Availability-Dependent Delivery',
        description:
          'Production and dispatch timelines are strictly subject to garment stock availability, print complexity, order volume and confirmed schedule.',
      },
    ],
    specsHeading: 'Promotional & Event Apparel Details',
    specs: [
      {
        label: 'Fabric Options',
        value: 'Cotton single jersey, poly-cotton blends and fleece options (confirmed per order)',
      },
      {
        label: 'Printing Methods',
        value: 'Screen printing, Direct-to-Film (DTF) and heat-transfer logo/sponsor prints',
      },
      {
        label: 'Quantity Requirements',
        value: 'Bulk event quantities — exact minimum quantity confirmed per print setup and style',
      },
      {
        label: 'Event Deadlines',
        value: 'Target event dates reviewed upon enquiry and artwork approval',
      },
      {
        label: 'Delivery Information',
        value: 'Availability-dependent dispatch subject to stock, quantity and production schedule',
      },
    ],
    specsCtaText: 'Request Event Quotation',
    faqBadge: 'PROMOTIONAL & EVENT FAQs',
    faqHeading: 'Frequently Asked Questions About Promotional & Event T-Shirts',
    faqs: [
      {
        question: 'Which printing methods are offered for promotional and event T-shirts?',
        answer:
          'Depending on your artwork, fabric choice and order volume, we support screen printing, DTF printing and heat-transfer branding.',
      },
      {
        question: 'Are delivery timelines guaranteed for upcoming event deadlines?',
        answer:
          'Delivery timelines are availability-dependent and based on stock, quantity, print complexity and active production schedules. Please share your event date early for confirmation.',
      },
      {
        question: 'What quantity requirements apply to promotional T-shirt orders?',
        answer:
          'Quantity requirements vary by garment type and printing method. Contact our team with your approximate count to confirm exact minimums and pricing.',
      },
    ],
  },

  school: {
    slug: 'school',
    title: 'School / Institutional Apparel',
    badge: 'SCHOOL & INSTITUTIONAL APPAREL',
    h1: 'School & Institutional Apparel for Campuses & Teams',
    tagline: 'Consistent institutional uniforms, branding options and repeat-order coordination',
    metaDescription:
      'School and institutional apparel including uniform types, branding options, size ranges and streamlined repeat-order support. Send an institutional enquiry.',
    heroImage: '/assets/products/polo-maroon.webp',
    heroBg: '/assets/images/products/hero/school-desktop-1024.webp',
    heroBgBase: '/assets/images/products/hero/school',
    heroMetrics: [
      { icon: 'layers', label: 'Uniform Types', value: 'Polos, House & PE Tees' },
      { icon: 'sparkles', label: 'Branding Options', value: 'Crest & House Print' },
      { icon: 'package', label: 'Size Range', value: 'Student to Adult Fit' },
      { icon: 'calendar', label: 'Repeat Orders', value: 'Archived Specs Support' },
    ],
    primaryCtaText: 'Explore School Uniform Solutions',
    secondaryCtaText: 'Enquire About Repeat Orders',
    overview:
      'TeesZone provides school and institutional apparel designed for educational campuses, colleges and academies. From house-colour T-shirts and collared polos to institutional branding, multi-age size ranges and repeat-order coordination, specifications are confirmed directly with your institution.',
    mobileOverview:
      'Custom school uniforms, institutional T-shirts, and branded apparel for schools and colleges. Custom colours, sizing, and repeat-order support.',
    detailsBadge: 'INSTITUTIONAL UNIFORM DETAILS',
    detailsHeading: 'Uniform Types, Sizing & Repeat Orders',
    detailsSubtitle:
      'Consistent campus apparel with coordinated branding and ongoing repeat-order support across academic terms.',
    brandingTechniques: [
      {
        name: 'Uniform Types & Branding Options',
        description:
          'Institutional polo uniforms, house-colour T-shirts and activity tees customized with school crest embroidery, house colour blocking or screen/DTF prints.',
      },
      {
        name: 'Size Range Coordination',
        description:
          'Covers student and adult institutional sizing. Exact size charts and fitting requirements are confirmed with the institution before production.',
      },
      {
        name: 'Repeat-Order Process',
        description:
          'We maintain approved institutional artwork, colour references and garment specifications to simplify subsequent term or admission repeat orders.',
      },
    ],
    specsHeading: 'School & Institutional Apparel Details',
    specs: [
      {
        label: 'Uniform Types',
        value: 'School polo uniforms, house-division T-shirts, activity/PE tees and campus wear',
      },
      {
        label: 'Branding Options',
        value: 'School crest embroidery, woven badges, house colourways and screen/DTF prints',
      },
      {
        label: 'Size Range',
        value: 'Student and adult institutional sizes (exact size range confirmed per requirement)',
      },
      {
        label: 'Repeat-Order Process',
        value: 'Archived crest files and garment specs enable smooth repeat orders subject to schedule',
      },
      {
        label: 'MOQ & Timelines',
        value: 'Confirmed by management based on uniform type, house split and order volume',
      },
    ],
    specsCtaText: 'Send Institutional Enquiry',
    faqBadge: 'INSTITUTIONAL APPAREL FAQs',
    faqHeading: 'Frequently Asked Questions About School & Institutional Apparel',
    faqs: [
      {
        question: 'What uniform types and branding options are supported for schools and colleges?',
        answer:
          'We supply school polo uniforms, house-colour T-shirts and activity apparel with options for crest embroidery, badges and printing.',
      },
      {
        question: 'How do you handle sizing across different student age groups?',
        answer:
          'We support student through adult sizing ranges, with exact size charts and fitting sets confirmed prior to bulk manufacturing.',
      },
      {
        question: 'How does the repeat-order process work for new admissions?',
        answer:
          'Once initial specifications and crest artwork are approved, we retain those references so repeat orders can be quoted and scheduled efficiently.',
      },
    ],
  },

  'sports-academics': {
    slug: 'sports-academics',
    title: 'Sportswear',
    badge: 'SPORTSWEAR & TEAM APPAREL',
    h1: 'Custom Sportswear & Athletic Team Apparel',
    tagline: 'Performance fabric options, athletic fits and custom team branding for bulk orders',
    metaDescription:
      'Custom sportswear including team jerseys and athletic apparel with breathable performance fabrics, fit choices and sublimation or print branding. Enquire for bulk orders.',
    heroImage: '/assets/products/sportswear-jersey.webp',
    heroBg: '/assets/images/products/hero/sports-academics-desktop-1024.webp',
    heroBgBase: '/assets/images/products/hero/sports-academics',
    heroMetrics: [
      { icon: 'layers', label: 'Performance Fabric', value: 'Dry-Fit & Micro-Mesh' },
      { icon: 'sparkles', label: 'Garment Types', value: 'Jerseys & Team Kits' },
      { icon: 'package', label: 'Fit Options', value: 'Athletic & Relaxed' },
      { icon: 'calendar', label: 'Bulk Orders', value: 'Confirmed on Enquiry' },
    ],
    primaryCtaText: 'Send Bulk Sportswear Enquiry',
    secondaryCtaText: 'Enquire About Team Kits',
    overview:
      'TeesZone supplies custom sportswear and team uniforms for sports academies, schools, colleges, clubs and corporate tournaments. Choose breathable performance fabrics, garment types, athletic or relaxed fits and team branding options, with exact GSM and MOQ confirmed upon enquiry.',
    mobileOverview:
      'Custom sportswear, athletic T-shirts, and team uniforms for clubs and tournaments. Performance fabrics with custom branding for bulk team orders.',
    detailsBadge: 'SPORTSWEAR SPECIFICATIONS',
    detailsHeading: 'Performance Fabrics, Fit & Team Branding',
    detailsSubtitle:
      'Coordinated team sportswear built around active comfort, fit preferences and custom team identification.',
    brandingTechniques: [
      {
        name: 'Performance Fabric Details',
        description:
          'Breathable, lightweight moisture-wicking polyester and micro-mesh knit options suited for training and match wear (exact GSM confirmed per fabric selection).',
      },
      {
        name: 'Garment Types & Fit',
        description:
          'Custom sports jerseys, athletic T-shirts, warm-up layers and coordinated shorts in athletic or relaxed sports fits.',
      },
      {
        name: 'Team Branding Options',
        description:
          'All-over dye sublimation, club crests, sponsor graphics and player name or squad number customization.',
      },
    ],
    specsHeading: 'Sportswear Specifications',
    specs: [
      {
        label: 'Performance Fabric Details',
        value: 'Moisture-wicking dry-fit polyester and micro-mesh knit options (GSM confirmed on enquiry)',
      },
      {
        label: 'Garment Types',
        value: 'Team jerseys, athletic T-shirts, training kits and coordinated shorts',
      },
      {
        label: 'Fit',
        value: 'Athletic fit and relaxed sports fit options',
      },
      {
        label: 'Branding Options',
        value: 'Dye sublimation, team crests, sponsor logos and player names/numbers',
      },
      {
        label: 'MOQ & Availability',
        value: 'Bulk order minimums and kit timelines confirmed per design and fabric choice',
      },
    ],
    specsCtaText: 'Send Bulk Sportswear Enquiry',
    faqBadge: 'SPORTSWEAR FAQs',
    faqHeading: 'Frequently Asked Questions About Custom Sportswear',
    faqs: [
      {
        question: 'What performance fabrics and garment types are available for sportswear?',
        answer:
          'Options include breathable dry-fit polyester and micro-mesh knits across team jerseys, athletic tees and coordinated shorts, with exact GSM confirmed upon specification.',
      },
      {
        question: 'Can we customize team kits with crests, sponsor logos and player names or numbers?',
        answer:
          'Yes. Branding options include sublimation graphics, team crests, sponsor placements and individual player names or squad numbers depending on garment type.',
      },
      {
        question: 'How are bulk sportswear MOQ and lead times confirmed?',
        answer:
          'Share your kit breakdown, branding requirements and quantities via our bulk enquiry form so our team can confirm MOQ, sizing and delivery schedule.',
      },
    ],
  },
};
