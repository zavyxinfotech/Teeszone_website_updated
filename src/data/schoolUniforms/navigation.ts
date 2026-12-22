export interface NavLinkItem {
  label: string;
  href: string;
  type: 'scroll' | 'link';
}

export const headerNavLinks: NavLinkItem[] = [];

export const footerQuickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: 'https://www.teeszone.in/', external: true },
  { label: 'Products', href: 'https://www.teeszone.in/', external: true },
  { label: 'Gallery', href: 'https://www.teeszone.in/', external: true },
  { label: 'Contact Us', href: '#enquiry-form' },
] as const;

export const footerSchoolUniformLinks = [
  { label: 'Corporate Polo T-shirts', href: 'https://www.teeszone.in/category/corporate', external: true },
  { label: 'Custom Corporate Uniforms', href: 'https://www.teeszone.in/', external: true },
  { label: 'Blank Apparel Wholesale', href: 'https://www.teeszone.in/', external: true },
  { label: 'Promotional & Event T-shirts', href: '#solutions', external: false },
  { label: 'School / Institutional Apparel', href: '#solutions', external: false },
  { label: 'Sportswear', href: '#solutions', external: false },
] as const;
