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
        corporateImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/collection-corporate-polo.webp',
        blankImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/collection-blank.webp',
        schoolImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/collection-school.webp',
        promotionalImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/collection-promotional.webp',
        sportswearImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/collection-sports.webp',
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
        sectors: JSON.stringify([
          { title: 'Corporate Events', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/sector-corporate-event.webp' },
          { title: 'Promotional Apparel', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/sector-promotional-apparel.webp' },
          { title: 'Corporate & IT', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/sector-corporate.webp' },
          { title: 'Schools & Colleges', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/sector-education.webp' },
          { title: 'Sports & Academies', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/sector-sports.webp' },
        ]),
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
      title: 'About Us Hero Carousel (3 Slides)',
      fields: {
        slide1Heading: 'Custom Apparel Manufacturing with Trust, Quality & Partnerships',
        slide1Description:
          'At TeesZone, we specialize in custom T-shirt manufacturing, corporate uniforms and branded apparel, delivering quality-driven production and tailored clothing solutions for businesses, institutions and brands.',
        slide1CtaLabel: 'Know More About TeesZone',
        slide1CtaLink: '#our-story',
        slide1Image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/event-partnership-stage.webp',
        slide2ChapterLabel: 'BNI TYCOON ERODE',
        slide2Heading: 'TeesZone is a Proud Member of BNI',
        slide2Description:
          'As part of the global BNI business network, we build meaningful partnerships and connect with businesses to deliver trusted custom apparel and corporate clothing solutions.',
        slide2CtaLabel: 'Know More About Our BNI Journey',
        slide2CtaLink: 'https://www.teeszone.in/bni/',
        slide2LogoImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/bni-proud-member-logo.webp',
        slide2Image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/bni-team-award.webp',
        slide3Heading: 'Your Trusted Partner in Custom Branded Apparel Solutions',
        slide3Description:
          'TeesZone Clothing Private Limited manufactures custom corporate polo T-shirts, uniforms, and branded apparel—guiding businesses from fabric selection to bulk delivery from Texvalley, Erode.',
        slide3CtaLabel: 'Know More About Us',
        slide3CtaLink: '#our-story',
        slide3Image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/about-hero-reception-showcase.webp',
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
        desktopVideoUrl: '/assets/videos/teeszone-text-animation-desktop.mp4',
        mobileVideoUrl: '/assets/videos/teeszone-text-animation-mobile.mp4',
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
        eyebrow: 'OUR STORY',
        heading: 'From a Small Beginning to a Growing Apparel Brand',
        subtitle: 'A journey of growth, expansion and trusted apparel solutions.',
        closingText: 'The Journey Continues...',
        milestones: JSON.stringify([
          { yearOrDate: '2024', title: 'Started in Chennai', description: 'Launched our custom apparel journey in Chennai.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/m1_chennai-card.webp' },
          { yearOrDate: 'NOV 2025', title: 'Official Incorporation', description: 'Formally incorporated to scale operations.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/m2_incorporation-card.webp' },
          { yearOrDate: '2025', title: 'Bengaluru Branch', description: 'Opened our first branch in Bengaluru.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/m3_bengaluru-card.webp' },
          { yearOrDate: 'ERODE', title: 'Texvalley Corporate Office', description: 'Set up our corporate office at Texvalley, Erode.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/m4_texvalley-card.webp' },
          { yearOrDate: 'AUG 2026', title: 'Puducherry Expansion', description: 'Expanded our apparel services to Puducherry.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/m5_puducherry-card.webp' },
          { yearOrDate: 'SEP 2026', title: 'Kanchipuram Expansion', description: 'Opened our branch in Kanchipuram.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/m6_kanchipuram-card.webp' },
          { yearOrDate: 'NOV 2026', title: 'Ilaiyaraaja Event Merchandise', description: 'Delivered official merchandise for the Ilaiyaraaja live event on Nov 1, 2026.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/event-partnership-stage.webp' },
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
        hqImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/global-market-erode.webp',
        locations: JSON.stringify([
          { name: 'Erode Tex Valley', role: 'Corporate Office', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/about/global-market-erode.webp' },
          { name: 'Chennai', role: 'Branch', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/general/chennai.webp' },
          { name: 'Bengaluru', role: 'Branch', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/general/bengaluru.webp' },
          { name: 'Kanchipuram', role: 'Branch', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/general/kanchipuram.webp' },
          { name: 'Tiruppur', role: 'Manufacturing Partner', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/general/tiruppur.webp' },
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
        members: JSON.stringify([
          { name: 'Sakthivel Muthusamy', role: 'Managing Director', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/general/sakthivel-cutout.webp' },
          { name: 'Saranya Sakthivel', role: 'Head of Operations', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/general/saranya-cutout.webp' },
          { name: 'Vijaya Darshini M', role: 'E commerce & Digital Growth Manager', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/general/vijayadharshini-cutout.webp' },
          { name: 'Archana R', role: 'HR Manager', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/general/archana-cutout.webp' },
          { name: 'Vasuki Thangaraj', role: 'Full Stack Developer', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/general/vasuki-cutout.webp' },
        ]),
      },
    },
    {
      sectionKey: 'clients',
      title: 'Our Clients Marquee',
      fields: {
        eyebrow: 'TRUSTED BY',
        heading: 'Organisations That Trust TeesZone',
        clientCountText: '500+ Happy Brands & Clients',
        clients: JSON.stringify([{"name":"Cognizant","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/cognizant.webp"},{"name":"Zoho","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/zoho.webp"},{"name":"Tech Mahindra","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/tech-mahindra.webp"},{"name":"IIT Madras","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/iit-madras.webp"},{"name":"SRM University","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/srm-university.webp"},{"name":"The Lawrence School Lovedale","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/the-lawrence-school.webp"},{"name":"Accenture","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/accenture.webp"},{"name":"Acendra Technologies","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/acendra-technologies.webp"},{"name":"ACI Workwear","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/aci-workwear.webp"},{"name":"Address Developers","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/address-developers.webp"},{"name":"Agam Homes","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/agam-homes.webp"},{"name":"AIS Advanced","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/ais-advanced.webp"},{"name":"Ampo","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/ampo.webp"},{"name":"ARC","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/arc.webp"},{"name":"Arun's Cafe","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/aruns-cafe.webp"},{"name":"Ascendra Technology","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/ascendra-technology.webp"},{"name":"Asian Hitech Industries","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/asian-hitech-industries.webp"},{"name":"Avaneetha","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/avaneetha.webp"},{"name":"Agam Homes","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/axle-addition.webp"},{"name":"Besten Pumps","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/besten-pumps.webp"},{"name":"Beyomo","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/beyomo.webp"},{"name":"Bharat G Mart","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/bharat-g-mart.webp"},{"name":"Big Idea Advertising Agency","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/big-idea-advertising-agency.webp"},{"name":"Chem Tex Aqua","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/chem-tex-aqua.webp"},{"name":"Chinna Mobiles","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/chinna-mobiles.webp"},{"name":"Client 22","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/client-22.webp"},{"name":"Dipp'd Idly","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/dippd-idly.webp"},{"name":"Eethal Plumbing Work","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/eethal-plumbing-work.webp"},{"name":"EPR Venture India","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/epr-venture-india-private-limited.webp"},{"name":"Erode Light House","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/erode-light-house.webp"},{"name":"Fortune City","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/fortune-city.webp"},{"name":"Galaxy Health Insurance","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/galaxy-health-insurance.webp"},{"name":"Garudans","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/garudans.webp"},{"name":"GI Interiors","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/gi-interiors.webp"},{"name":"Global School","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/global-school.webp"},{"name":"G.R. Hi-Tech","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/gr-hi-tech.webp"},{"name":"Hajee A.P. Bava Construction","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/hajee-ap-bava-company-construction-private-limited.webp"},{"name":"Hani Engineering","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/hani-engineering.webp"},{"name":"Helping Hearts","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/helping-hearts.webp"},{"name":"Hi Waffles","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/hi-waffles.webp"},{"name":"Hindu Global School","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/hindu-global-school.webp"},{"name":"India Metals","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/india-metals.webp"},{"name":"Industrial Solutions","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/industrial-solutions.webp"},{"name":"Jharkhand State Cricket Association","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/jharkhand-state-cricket-association.webp"},{"name":"JMJ Builders","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/jmj-builders.webp"},{"name":"Kovara","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/kovara.webp"},{"name":"Kurinji Engineering","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/kurinji-engineering.webp"},{"name":"Linkra Wires","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/linkra-wires.webp"},{"name":"Mahe Megalo Strikers","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/mahe-megalo-strikers.webp"},{"name":"Mani Electronics","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/mani-electrenies.webp"},{"name":"Modern Motors","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/modernmotors.webp"},{"name":"Mohanam Restaurant","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/mohanam-restaurant.webp"},{"name":"Namma Doctor","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/namma-doctor.webp"},{"name":"NK Homes","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/nk-homes.webp"},{"name":"PC Tech","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/pc-tech.webp"},{"name":"Pranavam Agencies","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/pranavam-agencies.webp"},{"name":"PSP Homes","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/psp-homes.webp"},{"name":"Raj Electronics","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/raj-electronics.webp"},{"name":"Relax Fun Zone","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/relax-fun-zone.webp"},{"name":"RJN Facility Service","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/rjn-facility-service.webp"},{"name":"RR Associates","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/rr-associates.webp"},{"name":"RR Electricals & Electronics","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/rr-electicals-electronics.webp"},{"name":"SBS Insurance","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/sbs-insurance.webp"},{"name":"Single's Network","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/singles-network.webp"},{"name":"SK Projects","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/sk-projects.webp"},{"name":"SN Iyangar Bakery","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/sn-iyangar-bakery.webp"},{"name":"Splash Events","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/splash-events.webp"},{"name":"Style Mantra","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/style-mantra.webp"},{"name":"Sunglow","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/sunglow.webp"},{"name":"Surya Batteries","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/surya-batteries.webp"},{"name":"TATA AIA Life Insurance","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/tata-aia-life-insurance.webp"},{"name":"TATA Electronics","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/tata-electronics.webp"},{"name":"Thapasya","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/thapasya.webp"},{"name":"TN Sports University","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/tn-sports-university.webp"},{"name":"Udayam Nursery & Primary School","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/udayam-nursery-primary-school.webp"},{"name":"Uniform Unicorn","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/uniform-unicorn.webp"},{"name":"Unique Lasers & Fabricators","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/unique-lasers-fabricators.webp"},{"name":"V2 Saloon","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/v2-saloon.webp"},{"name":"V2 Vogue","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/v2-vogue.webp"},{"name":"Vinayaka Vidhya Bhavan","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/vinayaka-vidhya-bhavan.webp"},{"name":"VMK Construction","image":"https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/clients/vmk-construction.webp"}]),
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
        testimonials: JSON.stringify([
          { name: 'Maheswaran Somasundaram', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/reviews/client-maheswaran.webp' },
          { name: 'R Ravikumar', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/reviews/client-ravikumar.webp' },
          { name: 'Prabhu Balaraman', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/reviews/client-prabhu.webp' },
        ]),
      },
    },
  ],

  products: [
    {
      sectionKey: 'products_hero',
      title: 'Products Hero Video Section',
      fields: {
        eyebrow: 'CUSTOM APPAREL COLLECTION',
        heading: 'Custom Apparel Manufacturing for Every Business',
        description:
          'Explore custom T-shirts, corporate uniforms, hoodies and branded apparel for businesses, institutions, events and teams. Personalize your apparel with professional printing and embroidery.',
        ctaLabel: 'Explore Our Apparel',
        ctaLink: '#our-products',
        videoUrl: '/assets/videos/products-hero-bg.mp4',
      },
    },
    {
      sectionKey: 'product_grid',
      title: 'Our Apparel Collection Grid',
      fields: {
        eyebrow: 'OUR APPAREL COLLECTION',
        heading: 'Explore Custom Apparel for Every Need',
        description:
          'Discover branded apparel and custom clothing for corporate teams, institutions, promotional campaigns and sports.',
        corporateImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/collection-corporate-polo.webp',
        blankImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/collection-blank.webp',
        promotionalImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/collection-promotional.webp',
        schoolImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/collection-school.webp',
        sportswearImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/home/collection-sports.webp',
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
        heading: 'Looking for a Reliable Custom Apparel Manufacturer?',
        description: 'Get customized clothing for your organization, event or team with professional branding and bulk apparel solutions from TeesZone.',
        ctaLabel: 'Request a Bulk Apparel Quote',
        ctaLink: '/contact?mode=quote',
        image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/products/products-cta-tshirts.webp',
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
        heroImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/gallery-hero-desktop.webp',
        mobileHeroImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/gallery-hero-mobile.webp',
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
          { title: 'Custom Garment Colours', description: 'Select garment colours to complement your organisation’s brand identity.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/products/corporate-polo/aerosoft-wave-fabric.webp' },
          { title: 'Logo Printing', description: 'Custom logo printing to showcase your brand across apparel.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/manufacturing-screen-printing.webp' },
          { title: 'Embroidery', description: 'Detailed embroidered branding for a refined and professional finish.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/manufacturing-stitching.webp' },
          { title: 'Front & Back Branding', description: 'Customised branding placements on the front and back of garments.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/manufacturing-dtp-printing.webp' },
          { title: 'Customised Garment Designs', description: 'Apparel designs tailored to your requirements and preferences.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/manufacturing-dtp-printing.webp' },
          { title: 'Fabric & GSM Selection', description: 'Choose suitable fabric options and GSM specifications based on product requirements.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/products/corporate-polo/aerosoft-wave-fabric.webp' },
          { title: 'Size & Colour Combinations', description: 'Coordinate garment sizes and colours to accommodate different team requirements.', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/manufacturing-stitching.webp' },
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
        heroImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/contact/contact-hero-desktop.webp',
        mobileHeroImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/contact/contact-hero-mobile.webp',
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
        overview: 'Customised AeroSoft corporate polo T-shirts crafted from breathable 100% micro polyester with precision logo embroidery, screen printing, and consistent bulk sizing.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/corporate-polo-enquiry',
        secondaryCtaLabel: 'Request Fabric Sample',
        secondaryCtaLink: '/contact?product=Corporate%20Polo%20T-shirts&mode=sample',
        heroMetrics: JSON.stringify([
          { label: 'Fabric', value: '100% Micro Poly', icon: 'layers' },
          { label: 'MOQ', value: '30 Pieces', icon: 'package' },
          { label: 'Dispatch', value: '7–14 Days', icon: 'clock' },
          { label: 'Production', value: 'Tiruppur Direct', icon: 'factory' },
        ]),
        heroImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/products/corporate-polo/aerosoft-hero-bg.webp',
        mobileHeroImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/products/corporate-polo/aerosoft-hero-bg.webp',
      },
    },
    {
      sectionKey: 'client_showcase',
      title: 'Client Uniform Showcase',
      fields: {
        eyebrow: 'CORPORATE UNIFORM SHOWCASE',
        heading: 'Custom Branded Polos Delivered Across India',
        description: 'Explore real corporate polo executions featuring chest embroidery, sleeve crests, custom tipping, and tailored fits.',
      },
    },
    {
      sectionKey: 'fabric_showcase',
      title: 'AeroSoft Fabric Features Showcase',
      fields: {
        eyebrow: 'AEROSOFT PERFORMANCE FABRIC',
        heading: 'Engineered for All-Day Corporate Comfort',
        description: 'Moisture-wicking, anti-wrinkle, colourfast micro-polyester knit tailored for Indian workplaces.',
        heroImage: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/products/corporate-polo/aerosoft-wave-fabric.webp',
      },
    },
    {
      sectionKey: 'specifications_infographic',
      title: 'Product Specifications & Custom Logo',
      fields: {
        eyebrow: 'CUSTOM BRANDING & SPECS',
        heading: 'Precision Embroidery & Print Placements',
        description: 'High-density chest embroidery, sleeve crests, back branding, and custom collar tipping.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/corporate-polo-enquiry',
      },
    },
    {
      sectionKey: 'specifications_chevron',
      title: 'Corporate Polo Specifications & Size Chart',
      fields: {
        heading: 'Technical Garment Specifications',
        description: 'Standardised sizing from XS to 5XL with repeatable colour matching for future hires.',
        ctaLabel: 'View Size Chart',
      },
    },
    {
      sectionKey: 'workplace_ecosystem',
      title: 'Workplace Ecosystem Diagram',
      fields: {
        eyebrow: 'INDUSTRY ECOSYSTEM',
        heading: 'Designed for Every Department & Role',
        description: 'From executive leadership and IT teams to field engineers and hospitality staff.',
      },
    },
    {
      sectionKey: 'colour_palette',
      title: 'AeroSoft 20-Colour Palette',
      fields: {
        eyebrow: 'COLOUR OPTIONS',
        heading: '20 Signature AeroSoft Shades',
        description: 'Ready-to-brand corporate colourways with custom Pantone dyeing available for bulk orders.',
        ctaLabel: 'Request Shade Card',
      },
    },
    {
      sectionKey: 'applications',
      title: 'Corporate Polo Applications & FAQs',
      fields: {
        eyebrow: 'INDUSTRY APPLICATIONS',
        heading: 'Built for Every Corporate Environment',
        description: 'Tailored polo uniforms for IT offices, manufacturing plants, logistics teams, and corporate events.',
        ctaLabel: 'Request Corporate Quote',
        ctaLink: '/corporate-polo-enquiry',
        faqs: JSON.stringify([
          { question: 'What is the minimum order quantity for AeroSoft Polos?', answer: 'Our standard MOQ starts from 30 pieces per design/colour.' },
          { question: 'Can we add embroidered company logos?', answer: 'Yes, we offer high-density embroidery as well as screen and DTF printing.' },
        ]),
      },
    },
    {
      sectionKey: 'bottom_cta',
      title: 'Bottom Quote CTA',
      fields: {
        heading: 'Ready to Order Corporate Polo T-Shirts?',
        description: 'Submit your requirements to receive free 3D digital mockups, physical fabric swatches, and direct Tiruppur factory pricing within 24 hours.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/corporate-polo-enquiry',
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
        overview: 'Ready-to-print, unbranded bulk garments in combed cotton, single jersey, piqué, and heavyweight fleece for resellers, print shops, and private labels.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/black-apparel-enquiry',
        secondaryCtaLabel: 'Explore Blank Collection',
        secondaryCtaLink: '#blank-collection',
        heroMetrics: JSON.stringify([
          { label: 'Fabrics', value: '180–340 GSM', icon: 'layers' },
          { label: 'MOQ', value: 'Bulk Wholesale', icon: 'package' },
          { label: 'Dispatch', value: 'Ready Stock', icon: 'clock' },
          { label: 'Finish', value: 'Bio-Washed', icon: 'sparkles' },
        ]),
        heroImage: '/images/hero-blank-apparel-desktop.jpg',
        mobileHeroImage: '/images/hero-blank-apparel-mobile.jpg',
      },
    },
    {
      sectionKey: 'client_showcase',
      title: 'Blank Apparel Showcase',
      fields: {
        eyebrow: 'WHOLESALE APPAREL SHOWCASE',
        heading: 'Print-Ready Silhouettes for Brands & Resellers',
        description: 'Inspect our blank round-neck tees, polo shirts, oversized fits, and hoodies built for screen, DTF, and embroidery.',
      },
    },
    {
      sectionKey: 'wholesale_showcase',
      title: 'Wholesale Collection Showcase',
      fields: {
        eyebrow: 'BLANK COLLECTIONS',
        heading: 'Ready-to-Brand Blank Garments',
        description: 'Our blank apparel collections offer different fabric options, GSM specifications, colours and sizes.',
        ctaLabel: 'Request Wholesale Quote',
        ctaLink: '/black-apparel-enquiry',
        cards: JSON.stringify([
          { id: 'round-neck', title: 'Blank Round Neck T-Shirts', subtitle: 'Combed cotton & single jersey essentials ready for custom printing.' },
          { id: 'polo', title: 'Blank Polo T-Shirts', subtitle: 'Structured piqué & blend polos built for branding and uniforms.' },
          { id: 'hoodies', title: 'Premium Blank Hoodies', subtitle: 'Heavyweight fleece & loopknit silhouettes for retail and merch.' },
        ]),
      },
    },
    {
      sectionKey: 'specifications',
      title: 'Wholesale Specifications & FAQs',
      fields: {
        heading: 'Wholesale Specifications & Answers',
        description: 'Details on GSM weights, pre-shrunk finishing, colourfastness, and bulk packing.',
        ctaLabel: 'Get Wholesale Pricing',
        faqs: JSON.stringify([
          { question: 'Are blank T-shirts pre-shrunk and bio-washed?', answer: 'Yes, our combed cotton blanks undergo bio-wash and compacting to minimise shrinkage.' },
          { question: 'Do you support private-label neck tags?', answer: 'Yes, custom woven labels and neck prints can be arranged for qualifying bulk orders.' },
        ]),
      },
    },
    {
      sectionKey: 'bottom_cta',
      title: 'Bottom Quote CTA',
      fields: {
        heading: 'Ready to Order Blank Apparel Wholesale?',
        description: 'Submit your requirements to receive wholesale rate cards, swatch details, and dispatch timelines within 24 hours.',
        ctaLabel: 'Request Wholesale Quote',
        ctaLink: '/black-apparel-enquiry',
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
        overview: 'Durable, breathable institutional apparel with crest embroidery, multi-house colourways, and archived specifications for effortless repeat academic-year orders.',
        ctaLabel: 'Explore School Uniforms',
        ctaLink: '/school-uniforms',
        secondaryCtaLabel: 'Send Institutional Enquiry',
        secondaryCtaLink: '/school-uniform-enquiry',
        heroMetrics: JSON.stringify([
          { label: 'Fabrics', value: 'Cotton & Interlock', icon: 'layers' },
          { label: 'Sizing', value: 'KG to Adult', icon: 'package' },
          { label: 'Repeat Orders', value: 'Specs Archived', icon: 'calendar' },
          { label: 'Branding', value: 'Crest Embroidery', icon: 'sparkles' },
        ]),
        heroImage: '/images/hero-school-students-desktop.jpg',
        mobileHeroImage: '/images/hero-school-students-mobile.jpg',
      },
    },
    {
      sectionKey: 'client_showcase',
      title: 'Institutional Uniform Showcase',
      fields: {
        eyebrow: 'INSTITUTIONAL SHOWCASE',
        heading: 'Trusted by Schools, Colleges & Academies',
        description: 'Explore custom house T-shirts, institutional polos, and campus uniform programmes.',
      },
    },
    {
      sectionKey: 'specifications_carousel',
      title: 'Branding & Customisation Techniques',
      fields: {
        badge: 'CUSTOMISATION & BRANDING',
        heading: 'Institutional Branding Options',
        subtitle: 'Crest embroidery, house colour blocking, and durable printing built for daily school wear.',
        techniques: JSON.stringify([
          { title: 'Crest Embroidery', description: 'High-stitch-count school crests that stay crisp after repeated washes.' },
          { title: 'House Colour Blocking', description: 'Coordinated multi-house colours for sports days and inter-house events.' },
          { title: 'Screen & DTF Print', description: 'Vibrant event and club prints with soft hand-feel.' },
        ]),
      },
    },
    {
      sectionKey: 'category_details',
      title: 'Institutional Specifications',
      fields: {
        heading: 'School & Institutional Specifications',
        ctaLabel: 'Request Institutional Quote',
        specs: JSON.stringify([
          { label: 'Fabric Options', value: 'Cotton-Poly Interlock, Piqué Knit, Combed Cotton' },
          { label: 'Size Range', value: 'Pre-Primary (20–30) through Senior/Adult (XS–3XL)' },
          { label: 'Wash Durability', value: 'Colourfast reactive dyeing & reinforced seams' },
        ]),
      },
    },
    {
      sectionKey: 'faqs',
      title: 'School Apparel FAQs',
      fields: {
        badge: 'INSTITUTIONAL FAQS',
        heading: 'Frequently Asked Questions',
        image: '/assets/images/faq-3d-illustration.webp',
        items: JSON.stringify([
          { question: 'Can we reorder exact house uniforms next academic year?', answer: 'Yes, we archive fabric, shade, and crest specs for consistent repeat orders.' },
          { question: 'Do you supply sample sizes for student measurement?', answer: 'Yes, size-set samples can be coordinated prior to bulk production.' },
        ]),
      },
    },
    {
      sectionKey: 'bottom_cta',
      title: 'Bottom Quote CTA',
      fields: {
        heading: 'Ready to Plan Your School Uniform Order?',
        description: 'Share your student strength and uniform categories for a tailored institutional quotation.',
        ctaLabel: 'Request Institutional Quote',
        ctaLink: '/school-uniform-enquiry',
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
        overview: 'High-impact promotional T-shirts manufactured to campaign budgets and event deadlines with screen, DTF, and heat-transfer branding.',
        ctaLabel: 'Request Event Quote',
        ctaLink: '/promotional-tshirt-enquiry',
        secondaryCtaLabel: 'Contact Event Desk',
        secondaryCtaLink: '/contact?category=promotional-events&mode=inquiry',
        heroMetrics: JSON.stringify([
          { label: 'Fabrics', value: 'Jersey & Poly-Cotton', icon: 'layers' },
          { label: 'MOQ', value: 'Flexible Bulk', icon: 'package' },
          { label: 'Timelines', value: 'Event Aligned', icon: 'calendar' },
          { label: 'Branding', value: 'Screen & DTF', icon: 'sparkles' },
        ]),
        heroImage: '/images/hero-promotional-desktop.jpg',
        mobileHeroImage: '/images/hero-promotional-mobile.jpg',
      },
    },
    {
      sectionKey: 'client_showcase',
      title: 'Event Apparel Showcase',
      fields: {
        eyebrow: 'CAMPAIGN & EVENT SHOWCASE',
        heading: 'Apparel for Conferences, Marathons & Activations',
        description: 'Explore custom promotional T-shirts produced for corporate offsites, trade shows, and live events.',
      },
    },
    {
      sectionKey: 'specifications_carousel',
      title: 'Event Printing & Branding Options',
      fields: {
        badge: 'PRINTING & BRANDING',
        heading: 'Campaign-Ready Branding Methods',
        subtitle: 'Choose screen printing, DTF, or heat-transfer branding aligned to your artwork and budget.',
        techniques: JSON.stringify([
          { title: 'Screen Printing', description: 'Cost-effective, crisp multi-colour prints for bulk event runs.' },
          { title: 'DTF Printing', description: 'Full-colour gradients and photographic campaign graphics.' },
          { title: 'Custom Event Packaging', description: 'Size-sorted polybag packing for fast event-day distribution.' },
        ]),
      },
    },
    {
      sectionKey: 'category_details',
      title: 'Promotional Apparel Specifications',
      fields: {
        heading: 'Promotional T-Shirt Specifications',
        ctaLabel: 'Request Event Quote',
        specs: JSON.stringify([
          { label: 'Fabric Options', value: 'Single Jersey Cotton, Poly-Cotton, Dry-Fit' },
          { label: 'GSM Options', value: '140–200 GSM aligned to campaign budget' },
          { label: 'Branding Areas', value: 'Front chest, full back, sleeves & collar' },
        ]),
      },
    },
    {
      sectionKey: 'faqs',
      title: 'Promotional T-Shirts FAQs',
      fields: {
        badge: 'EVENT APPAREL FAQS',
        heading: 'Frequently Asked Questions',
        image: '/assets/images/faq-3d-illustration.webp',
        items: JSON.stringify([
          { question: 'Can you meet tight conference or marathon dates?', answer: 'Share your event date in the enquiry form and we will confirm production slots immediately.' },
          { question: 'Can we print sponsor logos on the back and sleeves?', answer: 'Yes, multi-placement front, back, and sleeve branding is supported.' },
        ]),
      },
    },
    {
      sectionKey: 'bottom_cta',
      title: 'Bottom Quote CTA',
      fields: {
        heading: 'Ready to Order Promotional & Event T-Shirts?',
        description: 'Share your event date, quantity, and artwork for fast mockups and direct factory pricing.',
        ctaLabel: 'Request Event Quote',
        ctaLink: '/promotional-tshirt-enquiry',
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
        overview: 'Breathable dry-fit team jerseys, training kits, and athletic apparel with full-colour dye sublimation, team crests, and individual player names and numbers.',
        ctaLabel: 'Request Sportswear Quote',
        ctaLink: '/sportswear-enquiry',
        secondaryCtaLabel: 'Contact Sports Desk',
        secondaryCtaLink: '/contact?category=sports-academics&mode=inquiry',
        heroMetrics: JSON.stringify([
          { label: 'Fabrics', value: 'Dry-Fit & Mesh', icon: 'layers' },
          { label: 'Branding', value: 'Sublimation', icon: 'sparkles' },
          { label: 'Personalisation', value: 'Names & Numbers', icon: 'package' },
          { label: 'Production', value: 'Team Kits', icon: 'factory' },
        ]),
        heroImage: '/images/hero-sportswear-desktop.jpg',
        mobileHeroImage: '/images/hero-sportswear-mobile.jpg',
      },
    },
    {
      sectionKey: 'client_showcase',
      title: 'Team Jersey & Sportswear Showcase',
      fields: {
        eyebrow: 'TEAM & ACADEMY SHOWCASE',
        heading: 'Performance Kits for Clubs, Corporates & Academies',
        description: 'Explore custom sublimated jerseys, tournament kits, and athletic wear.',
      },
    },
    {
      sectionKey: 'specifications_carousel',
      title: 'Sportswear Sublimation & Branding',
      fields: {
        badge: 'PERFORMANCE BRANDING',
        heading: 'Sublimation & Athletic Customisation',
        subtitle: 'Zero-fade dye sublimation, breathable micro-mesh panels, and custom player numbering.',
        techniques: JSON.stringify([
          { title: 'All-Over Sublimation', description: 'Edge-to-edge team patterns infused directly into the performance yarn.' },
          { title: 'Player Names & Numbers', description: 'Individual roster personalisation across every jersey size.' },
          { title: 'Club Crests & Sponsor Logos', description: 'High-definition crests and vinyl/sublimated sponsor marks.' },
        ]),
      },
    },
    {
      sectionKey: 'category_details',
      title: 'Sportswear Specifications',
      fields: {
        heading: 'Sportswear & Jersey Specifications',
        ctaLabel: 'Request Sportswear Quote',
        specs: JSON.stringify([
          { label: 'Performance Fabrics', value: 'Dry-Fit Polyester, Micro-Mesh, Honeycomb Knit' },
          { label: 'Fit & Cuts', value: 'Athletic fit, raglan sleeves, V-neck & Mandarin collar' },
          { label: 'Kit Components', value: 'Jerseys, shorts, track pants & training jackets' },
        ]),
      },
    },
    {
      sectionKey: 'faqs',
      title: 'Sportswear FAQs',
      fields: {
        badge: 'SPORTSWEAR FAQS',
        heading: 'Frequently Asked Questions',
        image: '/assets/images/faq-3d-illustration.webp',
        items: JSON.stringify([
          { question: 'Can each jersey have a different player name and number?', answer: 'Yes, individual player names and numbers can be included in sublimated team orders.' },
          { question: 'Do sublimated prints peel or crack?', answer: 'No, dye sublimation bonds directly into the fabric fibres so it never peels or cracks.' },
        ]),
      },
    },
    {
      sectionKey: 'bottom_cta',
      title: 'Bottom Quote CTA',
      fields: {
        heading: 'Ready to Order Custom Sportswear & Team Kits?',
        description: 'Send your team roster, colours, and kit requirements for free 3D jersey mockups.',
        ctaLabel: 'Request Sportswear Quote',
        ctaLink: '/sportswear-enquiry',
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
