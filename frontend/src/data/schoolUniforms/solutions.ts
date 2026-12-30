export interface SolutionItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName: 'shirt' | 'trophy' | 'sparkles' | 'palette';
  desktopObjectPosition?: string;
  mobileObjectPosition?: string;
}

export const solutionsData: SolutionItem[] = [
  {
    id: 'customised-school-uniforms',
    title: 'Customised School Uniforms',
    description:
      "Comfortable, well-designed uniforms customised to reflect your institution's identity.",
    image: '/images/solution-school-uniforms.jpg',
    imageAlt:
      'Two school students wearing customised light-blue, white, and orange-trimmed polo uniforms with navy shorts and pleated skirt on campus',
    iconName: 'shirt',
    desktopObjectPosition: 'center 22%',
    mobileObjectPosition: 'center 18%',
  },
  {
    id: 'sports-house-uniforms',
    title: 'Sports & House Uniforms',
    description:
      'Customised sportswear and house uniforms designed for student activities, sports and team identity.',
    image: '/images/solution-sports-house.jpg',
    imageAlt:
      'Students wearing Ruby, Sapphire, Topaz, and Emerald house sports polo uniforms and tracksuits on campus',
    iconName: 'trophy',
    desktopObjectPosition: 'center 20%',
    mobileObjectPosition: 'center 18%',
  },
  {
    id: 'school-event-tshirts',
    title: 'School Event T-Shirts',
    description:
      'Customised T-shirts for annual days, school celebrations, special events and activities.',
    image: '/images/solution-event-tshirts.jpg',
    imageAlt:
      'Students wearing customised school event T-shirts for Annual Day, Sports Fest, Cultural Fest, Science Expo, and School Marathon',
    iconName: 'sparkles',
    desktopObjectPosition: 'center 20%',
    mobileObjectPosition: 'center 18%',
  },
  {
    id: 'custom-designs-branding',
    title: 'Custom Designs & Branding',
    description:
      'Personalised apparel designs, colour combinations, logos and branding based on your requirements.',
    image: '/images/solution-custom-branding.jpg',
    imageAlt:
      'Apparel designers reviewing custom navy and yellow school uniform polo designs and crest embroidery in studio',
    iconName: 'palette',
    desktopObjectPosition: 'center 25%',
    mobileObjectPosition: 'center 20%',
  },
];
