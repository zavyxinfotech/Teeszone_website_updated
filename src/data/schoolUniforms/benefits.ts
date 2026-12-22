export interface BenefitItem {
  id: string;
  text: string;
  iconName: 'tag' | 'layers' | 'building' | 'penTool' | 'graduationCap';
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
    id: 'customised-solutions',
    text: 'Customised apparel solutions.',
    iconName: 'tag',
  },
  {
    id: 'fabric-colour-options',
    text: 'Multiple fabric and colour options.',
    iconName: 'layers',
  },
  {
    id: 'manufacturing-coordination',
    text: 'Professional manufacturing and supply coordination.',
    iconName: 'building',
  },
  {
    id: 'branding-design-support',
    text: 'Custom branding and design support.',
    iconName: 'penTool',
  },
  {
    id: 'different-requirements',
    text: 'Solutions for different school apparel requirements.',
    iconName: 'graduationCap',
  },
];
