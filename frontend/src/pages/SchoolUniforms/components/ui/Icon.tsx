import {
  Award,
  Building2,
  ClipboardList,
  Factory,
  FileText,
  GraduationCap,
  Layers,
  MessageSquare,
  Palette,
  PenTool,
  ShieldCheck,
  Shirt,
  Sparkles,
  Tag,
  Trophy,
  Truck,
  type LucideProps,
} from 'lucide-react';

export type AppIconName =
  | 'award'
  | 'building'
  | 'clipboardList'
  | 'factory'
  | 'fileText'
  | 'graduationCap'
  | 'layers'
  | 'messageSquare'
  | 'palette'
  | 'penTool'
  | 'shieldCheck'
  | 'shirt'
  | 'sparkles'
  | 'tag'
  | 'trophy'
  | 'truck';

const iconMap: Record<AppIconName, React.ComponentType<LucideProps>> = {
  award: Award,
  building: Building2,
  clipboardList: ClipboardList,
  factory: Factory,
  fileText: FileText,
  graduationCap: GraduationCap,
  layers: Layers,
  messageSquare: MessageSquare,
  palette: Palette,
  penTool: PenTool,
  shieldCheck: ShieldCheck,
  shirt: Shirt,
  sparkles: Sparkles,
  tag: Tag,
  trophy: Trophy,
  truck: Truck,
};

interface IconProps extends LucideProps {
  name: AppIconName;
}

export function Icon({ name, ...props }: IconProps) {
  const IconComponent = iconMap[name];
  return <IconComponent aria-hidden="true" {...props} />;
}
