export interface CmsPageDefinition {
  key: string;
  label: string;
  previewPath: string;
}

export interface CmsBlueprintSection {
  sectionKey: string;
  title: string;
  fields: Record<string, string>;
}

export const CMS_PAGES: CmsPageDefinition[] = [
  { key: 'home', label: 'Homepage', previewPath: '/' },
  { key: 'about', label: 'About Us', previewPath: '/about' },
  { key: 'products', label: 'Products', previewPath: '/products' },
  { key: 'gallery', label: 'Gallery', previewPath: '/gallery' },
  { key: 'contact', label: 'Contact', previewPath: '/contact' },
  { key: 'corporate-polo', label: 'Corporate Polo (AeroSoft)', previewPath: '/category/corporate' },
  { key: 'blank', label: 'Blank Apparel Wholesale', previewPath: '/category/blank' },
  { key: 'school', label: 'School / Institutional', previewPath: '/category/school' },
  { key: 'promotional', label: 'Promotional & Events', previewPath: '/category/promotional-events' },
  { key: 'sportswear', label: 'Sportswear & Academics', previewPath: '/category/sports-academics' },
  { key: 'school-uniforms', label: 'School Uniform Landing', previewPath: '/school-uniforms' },
  { key: 'product-images', label: 'Product Images Management', previewPath: '/products' },
  { key: 'enquiry-pages', label: 'Enquiry Pages', previewPath: '/school-uniform-enquiry' },
  { key: 'navigation-footer', label: 'Navigation & Footer', previewPath: '/' },
  { key: 'seo', label: 'SEO Settings', previewPath: '/' },
];

export const DEFAULT_BLUEPRINTS: Record<string, CmsBlueprintSection[]> = {
  home: [
    {
      sectionKey: 'hero',
      title: 'Hero Banner & Trust Badges',
      fields: {
        subheading: 'Every brand deserves apparel that represents its identity.',
        heading: 'Customised Apparel Manufacturing & Supply Partner',
        description:
          'We specialise in customised T-shirts, corporate uniforms, institutional apparel and bulk garment solutions for businesses, educational institutions, organisations, events and apparel brands.',
        ctaLabel: 'Request a Corporate Uniform Quote',
        ctaLink: '/contact?mode=quote',
        secondaryCtaLabel: 'Explore Products',
        secondaryCtaLink: '/products',
        heroImage: '/assets/images/hero-models-cutout.webp',
        mobileHeroImage: '/assets/images/hero-models-mobile.webp',
        factoryImage: '/assets/images/hero-factory-clean.webp',
        badgeScript: 'Your Brand. Our Expertise.',
        trustBadges: JSON.stringify([
          { title: 'Premium Fabric', subtitle: 'Quality' },
          { title: 'Custom Printing', subtitle: '& Branding' },
          { title: 'Bulk Apparel', subtitle: 'Manufacturing' },
          { title: 'Pan India', subtitle: 'Delivery' },
        ]),
      },
    },
    {
      sectionKey: 'product_categories',
      title: 'Product Category Showcase',
      fields: {
        eyebrow: 'OUR PRODUCTS',
        heading: 'Explore Custom Apparel for Every Need',
        description:
          'Discover customised T-shirts, corporate uniforms, blank wholesale apparel, sportswear, and institutional garments manufactured to your brand specifications.',
      },
    },
    {
      sectionKey: 'about_preview',
      title: 'About Preview (Identity & Story)',
      fields: {
        eyebrow: 'ABOUT TEESZONE',
        heading: 'Every brand deserves apparel that represents its identity.',
        description:
          'TeesZone Clothing Private Limited is a customised apparel manufacturing and supply company headquartered at Texvalley, Erode, Tamil Nadu, India.',
        ctaLabel: 'Our Company Story',
        ctaLink: '/about',
        image: '/assets/images/about-office-framed.webp',
      },
    },
    {
      sectionKey: 'manufacturing_process',
      title: 'Manufacturing Process (7 Steps)',
      fields: {
        eyebrow: 'OUR MANUFACTURING PROCESS',
        heading: 'From Fabric Selection to Finished Apparel',
        description:
          'From fabric selection and garment specifications to custom branding, manufacturing, and bulk supply, we provide complete apparel solutions tailored to your business needs.',
        steps: JSON.stringify([
          { title: 'Share Requirements', subtitle: '(Quantity, style & logo)' },
          { title: 'Receive Free Quote', subtitle: '(Pricing in 24 hours)' },
          { title: 'Approve Mockups', subtitle: '(See before you commit)' },
          { title: 'Confirm & Pay', subtitle: '(Advance locks your slot)' },
          { title: 'Production & Quality Check', subtitle: '(Manufacturing and inspection)' },
          { title: 'Finishing & Packing', subtitle: '(Final garment preparation)' },
          { title: 'Delivered to Your Door', subtitle: '(Pan India delivery)' },
        ]),
      },
    },
    {
      sectionKey: 'sector_showcase',
      title: 'Industry & Sector Showcase',
      fields: {
        eyebrow: 'WHO WE SERVE',
        heading: 'Tailored Apparel Across Industries',
        description:
          'Supporting corporate teams, IT companies, manufacturing plants, schools, colleges, hospitality venues, events, and wholesale apparel buyers.',
      },
    },
    {
      sectionKey: 'why_choose',
      title: 'Why Choose TeesZone',
      fields: {
        eyebrow: 'WHY TEESZONE',
        heading: 'Why Businesses & Institutions Choose TeesZone',
        description:
          'Our focus is to understand every customer’s unique apparel requirements and deliver customised garment solutions that reflect their identity, purpose and brand.',
        centerImage: '/assets/images/why-choose/question-man-center.webp',
        features: JSON.stringify([
          {
            title: 'Customisation Focus',
            description: 'Apparel solutions developed around your brand identity and requirements.',
          },
          {
            title: 'Multiple Product Categories',
            description: 'From corporate uniforms and school apparel to blank garments and sportswear.',
          },
          {
            title: 'Bulk Apparel Solutions',
            description: 'Support for institutional, corporate and wholesale garment requirements.',
          },
          {
            title: 'Product-Focused Guidance',
            description: 'Assistance in selecting suitable fabric, GSM, colours and customisation options.',
          },
          {
            title: 'Customer-Oriented Approach',
            description: 'A structured approach from initial enquiry to order fulfilment.',
          },
        ]),
      },
    },
    {
      sectionKey: 'reviews_cta',
      title: 'Client Reviews & Bottom Quote CTA',
      fields: {
        eyebrow: 'CLIENT EXPERIENCES',
        heading: 'Brands Trust Us. Their Experiences Speak.',
        description:
          'Discover why corporates, schools, and event organisers rely on TeesZone for consistent fabric quality, branding precision, and timely dispatch.',
        ctaLabel: 'Get a Custom Quote',
        ctaLink: '/contact?mode=quote',
      },
    },
  ],

  about: [
    {
      sectionKey: 'hero',
      title: 'About Us Hero & BNI Partnership',
      fields: {
        eyebrow: 'ABOUT TEESZONE',
        heading: 'Custom Apparel Manufacturing with Trust, Quality & Partnerships',
        description:
          'TeesZone Clothing Private Limited is a customised apparel manufacturing and supply company headquartered at Texvalley, Erode, Tamil Nadu, India.',
        ctaLabel: 'Know More About Us',
        ctaLink: 'https://www.teeszone.in/bni/',
        heroImage: '/assets/images/about/about-hero-team-quartet.webp',
        bniImage: '/assets/images/about/bni-handshake.webp',
      },
    },
    {
      sectionKey: 'vision_mission',
      title: 'Vision & Mission',
      fields: {
        visionTitle: 'Our Vision',
        visionText:
          'To be India’s most trusted custom apparel & institutional uniform manufacturing partner through consistent quality and service.',
        visionImage: '/assets/images/about/vision-binoculars.webp',
        missionTitle: 'Our Mission',
        missionText:
          'Deliver consistent fabric quality, custom branding accuracy, and reliable bulk production timelines for every organisation.',
        missionImage: '/assets/images/about/mission-target.webp',
      },
    },
    {
      sectionKey: 'video_section',
      title: 'About Video Showcase',
      fields: {
        heading: 'Inside TeesZone Manufacturing',
        description: 'See how fabric selection, stitching precision, and custom branding come together.',
        videoUrl: '/videos/teeszone-hero.mp4',
      },
    },
    {
      sectionKey: 'stats',
      title: 'Company Statistics & Counters',
      fields: {
        clientsCount: '400+',
        clientsLabel: 'Clients',
        monthlyOutput: '100K+',
        monthlyOutputLabel: 'Monthly Production Output',
        washCycles: '100+',
        washCyclesLabel: 'Commercial Wash Cycles',
      },
    },
    {
      sectionKey: 'our_story',
      title: 'Our Story Milestones',
      fields: {
        eyebrow: 'OUR JOURNEY',
        heading: 'Our Story & Growth Milestones',
        closingText: 'The Journey Continues...',
        milestones: JSON.stringify([
          { period: '2024', title: 'Foundation in Tiruppur & Erode', description: 'Established TeesZone with a clear vision for customised corporate and institutional apparel.' },
          { period: '2025', title: 'Texvalley Corporate Headquarters', description: 'Expanded operations to #2155, Fortune City, Global Market – Texvalley, Erode.' },
          { period: '2026', title: '400+ Active Corporate & School Clients', description: 'Scaled production capacity to support bulk uniform programs across South India and pan-India.' },
        ]),
      },
    },
    {
      sectionKey: 'locations',
      title: 'Expansion Journey Locations',
      fields: {
        eyebrow: 'REGIONAL PRESENCE',
        heading: 'Expanding Across Key Apparel & Business Hubs',
        hqName: 'Erode Tex Valley',
        hqAddress: '#2155, Fortune City, Global Market – Texvalley, Chithode, Erode – 638 102',
        hqImage: '/assets/images/about/global-market-erode.jpg',
        locations: JSON.stringify([
          { name: 'Erode Tex Valley', role: 'Corporate Headquarters' },
          { name: 'Tiruppur', role: 'Knitwear & Manufacturing Hub' },
          { name: 'Chennai', role: 'Enterprise & Institutional Supply' },
          { name: 'Bengaluru', role: 'Corporate & IT Uniform Partner' },
          { name: 'Kanchipuram', role: 'Educational & Industrial Network' },
        ]),
      },
    },
    {
      sectionKey: 'team',
      title: 'Leadership & Team Members',
      fields: {
        eyebrow: 'OUR TEAM',
        heading: 'People Behind TeesZone',
        description: 'Dedicated textile, branding, and client-service specialists ensuring every order meets specification.',
      },
    },
    {
      sectionKey: 'clients',
      title: 'Our Clients Marquee',
      fields: {
        eyebrow: 'TRUSTED BY',
        heading: 'Organisations That Trust TeesZone',
        clientCountText: '500+ Happy Brands & Clients',
      },
    },
    {
      sectionKey: 'bottom_cta',
      title: 'Testimonials & Bottom CTA',
      fields: {
        heading: 'Real Clients. Real Experiences.',
        description: 'Let’s build your custom apparel requirements together.',
        ctaLabel: 'Request a Custom Quote',
        ctaLink: '/contact?mode=quote',
      },
    },
  ],

  products: [
    {
      sectionKey: 'products_hero',
      title: 'Products Hero Video Section',
      fields: {
        eyebrow: 'OUR APPAREL COLLECTION',
        heading: 'Explore Custom Apparel for Every Need',
        description:
          'Discover branded apparel and custom clothing for corporate teams, educational institutions, promotional campaigns, wholesale buyers and sports academies.',
        ctaLabel: 'Explore Our Apparel',
        ctaLink: '#product-grid',
        videoUrl: '/videos/teeszone-hero.mp4',
        heroImage: '/assets/images/products/card-bg-artwork.webp',
      },
    },
    {
      sectionKey: 'advantages',
      title: 'Product Advantages',
      fields: {
        eyebrow: 'WHY TEESZONE APPAREL',
        heading: 'Built for Comfort, Branding & Scale',
        items: JSON.stringify([
          { title: 'Quality Apparel & Fabric', description: 'Carefully sourced cotton, poly-cotton, and micro-polyester fabrics.' },
          { title: 'Bulk Apparel Production', description: 'Consistent sizing and colour matching for high-volume institutional and corporate orders.' },
          { title: 'Custom Branding Solutions', description: 'Precision embroidery, screen printing, DTF, and sublimation.' },
          { title: 'Pan India Apparel Supply', description: 'Reliable dispatch and logistics coordination across India.' },
        ]),
      },
    },
    {
      sectionKey: 'products_cta',
      title: 'Products Bottom CTA',
      fields: {
        heading: 'Need Customised Bulk Apparel for Your Brand?',
        description: 'Share your quantity, fabric preference, and logo requirements to get a tailored quotation within 24 hours.',
        ctaLabel: 'Request a Custom Quote',
        ctaLink: '/contact?mode=quote',
        image: '/assets/images/products/folded-stack.webp',
      },
    },
  ],

  gallery: [
    {
      sectionKey: 'gallery_hero',
      title: 'Gallery Hero & Facility Showcase',
      fields: {
        eyebrow: 'OUR PRODUCTION FACILITY',
        heading: 'Our Production Facility & Apparel Gallery',
        description:
          'Explore our customised corporate polo T-shirts, corporate uniforms, branding techniques and bulk apparel projects.',
        heroImage: '/assets/images/gallery/gallery-hero-facility.webp',
      },
    },
    {
      sectionKey: 'capabilities',
      title: 'Our Customisation Capabilities (7 Options)',
      fields: {
        eyebrow: 'OUR CAPABILITIES',
        heading: 'CUSTOMISATION CAPABILITIES FOR EVERY APPAREL REQUIREMENT',
        description: 'We understand that apparel is more than a garment. It is an extension of an organisation’s identity.',
        supportingDescription: 'Depending on the product and specifications, our customisation solutions include:',
        ctaLabel: 'Request a Quote',
        ctaLink: '/contact?mode=quote',
        options: JSON.stringify([
          { title: 'Custom Garment Colours', description: 'Select garment colours to complement your organisation’s brand identity.' },
          { title: 'Logo Printing', description: 'Custom logo printing to showcase your brand across apparel.' },
          { title: 'Embroidery', description: 'Detailed embroidered branding for a refined and professional finish.' },
          { title: 'Front & Back Branding', description: 'Customised branding placements on the front and back of garments.' },
          { title: 'Customised Garment Designs', description: 'Apparel designs tailored to your requirements and preferences.' },
          { title: 'Fabric & GSM Selection', description: 'Choose suitable fabric options and GSM specifications based on product requirements.' },
          { title: 'Size & Colour Combinations', description: 'Coordinate garment sizes and colours to accommodate different team requirements.' },
        ]),
      },
    },
    {
      sectionKey: 'reviews_section',
      title: '3D Client Reviews Gallery Header',
      fields: {
        eyebrow: 'CLIENT REVIEWS',
        heading: 'What Our Clients Say About TeesZone',
        description: 'Verified feedback from corporates, institutions, and event teams across India.',
      },
    },
  ],

  contact: [
    {
      sectionKey: 'hero',
      title: 'Contact Page Hero',
      fields: {
        eyebrow: 'GET IN TOUCH',
        heading: 'Let’s Build Your Apparel Requirements Together',
        description:
          'Whether you need customised corporate uniforms, school apparel, bulk T-shirts, blank garments or promotional apparel, TeesZone is ready to help.',
      },
    },
    {
      sectionKey: 'contact_details',
      title: 'Contact Information & Map',
      fields: {
        heading: 'Contact TeesZone',
        description: 'Reach out for custom T-shirts, corporate uniforms, and bulk manufacturing quotes.',
        phone: '+91 75500 67704',
        email: 'info@teeszone.in',
        address: '#2155, Fortune City, Global Market – Texvalley, NH 544 Salem – Cochin Highway, Gangapuram, Chithode, Erode – 638 102, Tamil Nadu, India.',
        hours: 'Monday – Saturday, 9:00 AM – 7:00 PM IST',
        mapImage: '/assets/images/contact-google-map.webp',
      },
    },
    {
      sectionKey: 'contact_form',
      title: 'Contact Form Headings',
      fields: {
        formHeading: 'Send Us Your Apparel Requirement',
        formSubheading: 'Share your garment type, quantity, and branding details for a prompt response.',
        submitLabel: 'Submit Enquiry',
      },
    },
  ],

  'corporate-polo': [
    {
      sectionKey: 'hero',
      title: 'Corporate Polo (AeroSoft) Hero',
      fields: {
        eyebrow: 'CORPORATE APPAREL & UNIFORMS',
        heading: 'AeroSoft Polo T-Shirts Manufacturer',
        description: '100% micro polyester corporate polo uniforms with embroidery and custom Pantone shades.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/corporate-polo-enquiry',
        heroImage: '/images/hero-corporate-polo-desktop.jpg',
        mobileHeroImage: '/images/hero-corporate-polo-mobile.jpg',
      },
    },
    {
      sectionKey: 'applications',
      title: 'Corporate Polo Applications & FAQs',
      fields: {
        heading: 'Built for Every Corporate Environment',
        faqs: JSON.stringify([
          { question: 'What is the minimum order quantity for AeroSoft Polos?', answer: 'Our standard MOQ starts from 30 pieces per design/colour.' },
          { question: 'Can we add embroidered company logos?', answer: 'Yes, we offer high-density embroidery as well as screen and DTF printing.' },
        ]),
      },
    },
  ],

  blank: [
    {
      sectionKey: 'hero',
      title: 'Blank Apparel Wholesale Hero',
      fields: {
        eyebrow: 'BLANK APPAREL – WHOLESALE',
        heading: 'Blank T-Shirts Wholesale & Plain Apparel',
        description: 'Bio-washed blank tees, oversized streetwear, polos, and hoodies directly from Tiruppur.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/black-apparel-enquiry',
        heroImage: '/images/hero-blank-apparel-desktop.jpg',
        mobileHeroImage: '/images/hero-blank-apparel-mobile.jpg',
      },
    },
    {
      sectionKey: 'wholesale_showcase',
      title: 'Wholesale Collection Showcase',
      fields: {
        heading: 'Ready-to-Brand Blank Garments',
        description: 'Our blank apparel collections offer different fabric options, GSM specifications, colours and sizes.',
      },
    },
  ],

  school: [
    {
      sectionKey: 'hero',
      title: 'School / Institutional Category Hero',
      fields: {
        eyebrow: 'SCHOOL UNIFORMS & INSTITUTIONAL APPAREL',
        heading: 'Customised School & Institutional Uniforms',
        description: 'Regular school uniforms, school polo T-shirts, sports uniforms, house uniforms, and school event T-shirts.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/school-uniform-enquiry',
        heroImage: '/images/hero-school-students-desktop.jpg',
        mobileHeroImage: '/images/hero-school-students-mobile.jpg',
      },
    },
  ],

  promotional: [
    {
      sectionKey: 'hero',
      title: 'Promotional & Event T-Shirts Hero',
      fields: {
        eyebrow: 'EVENT & PROMOTIONAL APPAREL',
        heading: 'Promotional & Event T-Shirts Supplier',
        description: 'Custom event T-shirts for corporate events, exhibitions, conferences, marathons, and college fests.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/promotional-tshirt-enquiry',
        heroImage: '/images/hero-promotional-desktop.jpg',
        mobileHeroImage: '/images/hero-promotional-mobile.jpg',
      },
    },
  ],

  sportswear: [
    {
      sectionKey: 'hero',
      title: 'Sportswear & Athleisure Hero',
      fields: {
        eyebrow: 'SPORTSWEAR & ATHLEISURE',
        heading: 'Custom Sportswear & Team Jerseys',
        description: 'Performance T-shirts, sportswear, athleisure apparel, sports jackets, and functional outerwear.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/sportswear-enquiry',
        heroImage: '/images/hero-sportswear-desktop.jpg',
        mobileHeroImage: '/images/hero-sportswear-mobile.jpg',
      },
    },
  ],

  'school-uniforms': [
    {
      sectionKey: 'hero_video',
      title: 'School Uniforms Video Banner',
      fields: {
        heading: 'School Uniforms Built for Every Campus',
        videoUrl: '/videos/teeszone-hero.mp4',
        posterImage: '/images/hero-school-students.jpg',
      },
    },
    {
      sectionKey: 'hero',
      title: 'School Uniforms Hero',
      fields: {
        academicYear: 'SCHOOL UNIFORMS 2027–28',
        heading: 'Customised School Uniforms Built for Daily Comfort',
        description: 'Regular uniforms, sports & house T-shirts, and event apparel for schools.',
        ctaLabel: 'Explore School Uniform Solutions',
        ctaLink: '#solutions',
        heroImage: '/images/hero-school-students.jpg',
        mobileHeroImage: '/images/hero-school-students.jpg',
      },
    },
    {
      sectionKey: 'solutions',
      title: 'School Uniform Solutions (4 Cards & Images)',
      fields: {
        eyebrow: 'OUR SOLUTIONS',
        heading: 'Complete School Apparel Solutions Under One Roof',
        description: 'Consistent colours, breathable fabrics, and durable stitching across every grade.',
        items: JSON.stringify([
          {
            title: 'Customised School Uniforms',
            description: "Comfortable, well-designed uniforms customised to reflect your institution's identity.",
            image: '/images/solution-school-uniforms.jpg',
            imageAlt: 'Two school students wearing customised light-blue, white, and orange-trimmed polo uniforms',
          },
          {
            title: 'Sports & House Uniforms',
            description: 'Customised sportswear and house uniforms designed for student activities, sports and team identity.',
            image: '/images/solution-sports-house.jpg',
            imageAlt: 'Students wearing Ruby, Sapphire, Topaz, and Emerald house sports polo uniforms',
          },
          {
            title: 'School Event T-Shirts',
            description: 'Customised T-shirts for annual days, school celebrations, special events and activities.',
            image: '/images/solution-event-tshirts.jpg',
            imageAlt: 'Students wearing customised school event T-shirts for Annual Day and Sports Fest',
          },
          {
            title: 'Custom Designs & Branding',
            description: 'Personalised apparel designs, colour combinations, logos and branding based on your requirements.',
            image: '/images/solution-custom-branding.jpg',
            imageAlt: 'Apparel designers reviewing custom navy and yellow school uniform polo designs',
          },
        ]),
      },
    },
    {
      sectionKey: 'why_teeszone',
      title: 'Why Schools Choose TeesZone',
      fields: {
        eyebrow: 'WHY CHOOSE TEESZONE',
        heading: 'More Than Uniforms. A Complete Apparel Partnership.',
        modelImage: '/images/why-teeszone-models.png',
        benefits: JSON.stringify([
          { title: 'Comfort-First Design', description: 'Breathable, lightweight T-shirts that keep students comfortable throughout the school day.' },
          { title: 'Trusted by Institutions', description: 'Built on long-term partnerships, reliability, and service excellence.' },
          { title: 'Quality You Can Rely On', description: 'Carefully selected fabrics, precise stitching, and consistent finishes—every batch, every time.' },
          { title: 'Color & Fit Consistency', description: 'Uniform sizing and long-lasting colors that maintain a neat, unified appearance.' },
          { title: 'Scalable Bulk Production', description: 'Capable of fulfilling small to large orders efficiently without compromising quality.' },
          { title: 'Custom Branding Accuracy', description: 'Sharp logo prints and exact color matching that reflect your school’s identity with pride.' },
          { title: 'Committed Delivery Timelines', description: 'Production planned around academic calendars for dependable, on-time supply.' },
        ]),
      },
    },
    {
      sectionKey: 'how_it_works',
      title: 'How School Uniform Ordering Works',
      fields: {
        eyebrow: 'PROCESS',
        heading: 'Simple 4-Step Institutional Onboarding',
      },
    },
    {
      sectionKey: 'enquiry_section',
      title: 'School Enquiry CTA Section',
      fields: {
        heading: 'Plan Your 2027–28 School Uniform Supply',
        description: 'Request fabric samples and custom institutional pricing.',
        ctaLabel: 'Request School Proposal',
        ctaLink: '/school-uniform-enquiry',
      },
    },
    {
      sectionKey: 'faqs',
      title: 'School Uniform FAQs',
      fields: {
        heading: 'Frequently Asked Questions',
        faqs: JSON.stringify([
          { question: 'Can uniforms be customised according to our school colours?', answer: "Yes, we provide customised uniforms that can be designed to match your school's specific colours, logo and identity." },
          { question: 'Do you provide sports and house uniforms?', answer: 'Yes, we provide customised sportswear and house uniforms designed for student activities, sports and team identity.' },
          { question: 'Can we order event T-shirts separately?', answer: 'Yes, schools can order customised event T-shirts separately for annual days, celebrations, school events and special occasions.' },
          { question: 'How can we receive a quotation?', answer: 'You can submit your requirements using our quotation form. Our team will review your requirements and contact you to discuss the details.' },
        ]),
      },
    },
    {
      sectionKey: 'contact_strip',
      title: 'School Contact Strip',
      fields: {
        heading: 'Speak Directly with Our Institutional Team',
        phone: '+91 75500 67704',
      },
    },
  ],

  'enquiry-pages': [
    {
      sectionKey: 'product_enquiry_terms',
      title: 'Product & School Enquiry Terms',
      fields: {
        termsHeading: 'Order & Service Terms',
        paymentTitle: 'Payment Terms',
        paymentText: '50% advance on order confirmation, 50% before dispatch.',
        logoTitle: 'Logo & Design',
        logoText: 'Production will start after your final artwork & sample approval.',
        timelineTitle: 'Production Timeline',
        timelineText: 'Depends on order quantity, customisation, and final approval.',
        otherTerms: 'Other Terms: Fabric and specifications as per approval | Delivery as per agreed schedule.',
      },
    },
    {
      sectionKey: 'school_enquiry_copy',
      title: 'School Uniform Enquiry Header',
      fields: {
        heading: 'School Uniform & Institutional Enquiry',
        description: 'Share your institution details, uniform categories, and estimated student strength for a tailored proposal.',
        submitLabel: 'REQUEST A QUOTATION',
      },
    },
  ],

  'navigation-footer': [
    {
      sectionKey: 'navbar',
      title: 'Navbar Labels & Logo',
      fields: {
        logoImage: '/assets/logo/teeszone-logo.webp',
        homeLabel: 'Home',
        aboutLabel: 'About',
        productsLabel: 'Products',
        galleryLabel: 'Gallery',
        contactLabel: 'Contact',
      },
    },
    {
      sectionKey: 'footer_main',
      title: 'Footer Company & Social Links',
      fields: {
        companyName: 'TEESZONE CLOTHING PRIVATE LIMITED',
        bio: 'Customised apparel manufacturing and supply partner headquartered at Texvalley, Erode, Tamil Nadu.',
        gstin: '33AAMCT4535C1ZI',
        phone: '+91 75500 67704',
        email: 'info@teeszone.in',
        address: '#2155, Fortune City, Global Market – Texvalley, NH 544 Salem – Cochin Highway, Gangapuram, Chithode, Erode – 638 102, Tamil Nadu, India.',
        copyright: '© 2026 TeesZone Clothing Private Limited. All rights reserved.',
        instagram: 'https://www.instagram.com/teeszoneindia',
        facebook: 'https://www.facebook.com/teeszoneindia',
        youtube: 'https://youtube.com/@teeszoneindia',
        linkedin: 'https://www.linkedin.com/company/teeszone/',
      },
    },
  ],

  seo: [
    {
      sectionKey: 'home',
      title: 'Homepage SEO & Open Graph',
      fields: {
        seoTitle: 'Custom Corporate Polo T-Shirts & Uniforms | TeesZone',
        seoDescription: 'Custom corporate polo T-shirts, uniforms and branded apparel for businesses and institutions. Explore fabric options and request a bulk quotation from TeesZone.',
        ogTitle: 'TeesZone | Customised Apparel Manufacturing & Supply Partner',
        ogDescription: 'Customised T-shirts, corporate uniforms, institutional apparel and bulk garment solutions.',
        ogImage: '/assets/logo/teeszone-logo.webp',
        canonicalUrl: 'https://www.teeszone.in/',
      },
    },
    {
      sectionKey: 'about',
      title: 'About Us SEO & Open Graph',
      fields: {
        seoTitle: 'About TeesZone | Custom Apparel Manufacturer in Erode & Tiruppur',
        seoDescription: 'Learn about TeesZone Clothing Private Limited, our manufacturing standards, leadership, and pan-India custom apparel capabilities.',
        ogImage: '/assets/images/about/about-hero-team-quartet.webp',
        canonicalUrl: 'https://www.teeszone.in/about',
      },
    },
    {
      sectionKey: 'products',
      title: 'Products Page SEO',
      fields: {
        seoTitle: 'Custom Apparel Products | Polo, Uniforms & Blank Tees | TeesZone',
        seoDescription: 'Explore TeesZone apparel solutions including corporate polos, uniforms, blank apparel, event T-shirts and sportswear.',
        ogImage: '/assets/images/products/card-bg-artwork.webp',
        canonicalUrl: 'https://www.teeszone.in/products',
      },
    },
    {
      sectionKey: 'gallery',
      title: 'Gallery Page SEO',
      fields: {
        seoTitle: 'Production Facility & Apparel Gallery | TeesZone',
        seoDescription: 'Explore TeesZone manufacturing capabilities, customisation options, and verified client reviews.',
        ogImage: '/assets/images/gallery/gallery-hero-facility.webp',
        canonicalUrl: 'https://www.teeszone.in/gallery',
      },
    },
    {
      sectionKey: 'contact',
      title: 'Contact Page SEO',
      fields: {
        seoTitle: 'Contact TeesZone | Request Bulk Apparel & Uniform Quotes',
        seoDescription: 'Contact TeesZone Clothing Private Limited at Texvalley, Erode for custom corporate uniforms, school apparel, and bulk T-shirts.',
        ogImage: '/assets/logo/teeszone-logo.webp',
        canonicalUrl: 'https://www.teeszone.in/contact',
      },
    },
    {
      sectionKey: 'school-uniforms',
      title: 'School Uniforms Landing SEO',
      fields: {
        seoTitle: 'School Uniform Manufacturer & Supplier | TeesZone',
        seoDescription: 'Customised school uniforms, sportswear, house uniforms and event T-shirts for educational institutions.',
        ogImage: '/images/hero-school-students-desktop.jpg',
        canonicalUrl: 'https://www.teeszone.in/school-uniforms',
      },
    },
  ],
};
