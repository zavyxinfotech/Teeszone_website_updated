import type { AppIconName } from '@/pages/SchoolUniforms/components/ui/Icon';

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: AppIconName;
}

export const trustStripItems = [
  { id: 'custom-manufacturing', label: 'Custom Manufacturing', iconName: 'factory' as const },
  { id: 'quality-fabrics', label: 'Quality Fabrics', iconName: 'shieldCheck' as const },
  { id: 'custom-branding', label: 'Custom Branding', iconName: 'award' as const },
  { id: 'supply-coordination', label: 'Supply Coordination', iconName: 'truck' as const },
  { id: 'institutional-solutions', label: 'Institutional Apparel Solutions', iconName: 'graduationCap' as const },
];

export const whyTeesZoneBenefits: BenefitItem[] = [
  {
    id: 'comfort-first-design',
    title: 'Comfort-First Design',
    description: 'Breathable, lightweight T-shirts that keep students comfortable throughout the school day.',
    iconName: 'shirt',
  },
  {
    id: 'trusted-by-institutions',
    title: 'Trusted by Institutions',
    description: 'Built on long-term partnerships, reliability, and service excellence.',
    iconName: 'shieldCheck',
  },
  {
    id: 'quality-you-can-rely-on',
    title: 'Quality You Can Rely On',
    description: 'Carefully selected fabrics, precise stitching, and consistent finishes—every batch, every time.',
    iconName: 'award',
  },
  {
    id: 'color-fit-consistency',
    title: 'Color & Fit Consistency',
    description: 'Uniform sizing and long-lasting colors that maintain a neat, unified appearance.',
    iconName: 'palette',
  },
  {
    id: 'scalable-bulk-production',
    title: 'Scalable Bulk Production',
    description: 'Capable of fulfilling small to large orders efficiently without compromising quality.',
    iconName: 'layers',
  },
  {
    id: 'custom-branding-accuracy',
    title: 'Custom Branding Accuracy',
    description: 'Sharp logo prints and exact color matching that reflect your school’s identity with pride.',
    iconName: 'sparkles',
  },
  {
    id: 'committed-delivery-timelines',
    title: 'Committed Delivery Timelines',
    description: 'Production planned around academic calendars for dependable, on-time supply.',
    iconName: 'truck',
  },
];
