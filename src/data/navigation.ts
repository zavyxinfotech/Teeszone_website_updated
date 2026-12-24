export interface NavItem {
  label: string;
  path: string;
}

export const navigationLinks: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export const productNavCategories: NavItem[] = [
  { label: 'Corporate Polo T-Shirts', path: '/products/aerosoft-polo-tshirts' },
  { label: 'Custom Corporate Uniforms', path: '/category/corporate-uniforms' },
  { label: 'Blank Apparel Wholesale', path: '/category/blank' },
  { label: 'Promotional & Event T-Shirts', path: '/category/promotional-events' },
  { label: 'School / Institutional Apparel', path: '/category/school' },
  { label: 'Sportswear', path: '/category/sports-academics' },
];

export const companyContact = {
  phone: '+91 75500 67704',
  phoneDisplay: '+91 75500 67704',
  phoneSecondary: '+91 75500 67704',
  whatsapp: '917550067721',
  whatsappDisplay: '+91 75500 67721',
  email: 'info@teeszone.in',
  legalEntity: 'TEESZONE CLOTHING PRIVATE LIMITED',
  gstin: '33AAMCT4535C1ZI',
  officeTitle: 'TEESZONE CORPORATE OFFICE',
  address: '#2155, Fortune City, Global Market – Texvalley, NH 544 Bengaluru–Cochin National Highway, Chithode, Erode – 638 102, Tamil Nadu, India.',
  shortAddress: 'Texvalley, Erode, Tamil Nadu, India',
  hubDescription: "South India's premium wholesale textile market hub.",
  hours: 'Monday – Saturday, 9:00 AM – 7:00 PM IST',
  copyright: '© 2026 TeesZone Clothing Private Limited. All rights reserved.',
  socials: {
    instagram: 'https://www.instagram.com/teeszoneindia',
    facebook: 'https://www.facebook.com/teeszoneindia',
    youtube: 'https://youtube.com/@teeszoneindia',
    linkedin: 'https://www.linkedin.com/company/teeszone/',
  },
};
