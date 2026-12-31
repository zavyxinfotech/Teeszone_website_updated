import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const showcaseImages = import.meta.glob('../../../assets/showcase/**/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const resolveShowcaseImage = (subpath: string): string =>
  showcaseImages[`../../../assets/showcase/${subpath}`] ?? `/assets/images/products/showcase/${subpath}`;

export interface ShowcaseDetail {
  id: string;
  title: string;
  image: string;
}

export interface ShowcaseSlide {
  id: string;
  brand: string;
  subtitle: string;
  modelImage: string;
  details: ShowcaseDetail[];
}

export const CORPORATE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'ais',
    brand: 'AIS Advanced Industrial Solutions',
    subtitle: 'Custom Engineered Industrial & Executive Polo',
    modelImage: resolveShowcaseImage('corporate/ais-model.webp'),
    details: [
      {
        id: 'chest',
        title: 'Chest Embroidery & Badges',
        image: resolveShowcaseImage('corporate/ais-c1.webp'),
      },
      {
        id: 'sleeve',
        title: 'Sleeve Brand Crest',
        image: resolveShowcaseImage('corporate/ais-c2.webp'),
      },
      {
        id: 'back',
        title: 'Back Placement & Partners',
        image: resolveShowcaseImage('corporate/ais-c3.webp'),
      },
      {
        id: 'collar',
        title: 'Collar & Tipping Detail',
        image: resolveShowcaseImage('corporate/ais-c4.webp'),
      },
    ],
  },
  {
    id: 'versuni',
    brand: 'Versuni & Accenture',
    subtitle: 'Dual-Branded Executive Mint Combed Polo',
    modelImage: resolveShowcaseImage('corporate/versuni-model.webp'),
    details: [
      {
        id: 'chest',
        title: 'Chest Dual Embroidery',
        image: resolveShowcaseImage('corporate/versuni-c1.webp'),
      },
      {
        id: 'sleeve',
        title: 'Sleeve Rib Tipping',
        image: resolveShowcaseImage('corporate/versuni-c2.webp'),
      },
      {
        id: 'back',
        title: 'Back Brand Monogram',
        image: resolveShowcaseImage('corporate/versuni-c3.webp'),
      },
      {
        id: 'collar',
        title: 'Structured Collar Placket',
        image: resolveShowcaseImage('corporate/versuni-c4.webp'),
      },
    ],
  },
  {
    id: 'ampo',
    brand: 'AMPO Poyam Valves',
    subtitle: 'Premium Heather Grey Corporate Pique Polo',
    modelImage: resolveShowcaseImage('corporate/ampo-model.webp'),
    details: [
      {
        id: 'chest',
        title: 'Chest Contrast Embroidery',
        image: resolveShowcaseImage('corporate/ampo-c1.webp'),
      },
      {
        id: 'sleeve',
        title: 'Sleeve Monogram Crest',
        image: resolveShowcaseImage('corporate/ampo-c2.webp'),
      },
      {
        id: 'fabric',
        title: 'Mercerized Pique Knit',
        image: resolveShowcaseImage('corporate/ampo-c3.webp'),
      },
      {
        id: 'collar',
        title: 'Reinforced Collar Placket',
        image: resolveShowcaseImage('corporate/ampo-c4.webp'),
      },
    ],
  },
  {
    id: 'address',
    brand: 'Address Developers',
    subtitle: 'Signature Grey Melange Polo with Teal Trim',
    modelImage: resolveShowcaseImage('corporate/address-model.webp'),
    details: [
      {
        id: 'chest',
        title: 'Chest Precision Embroidery',
        image: resolveShowcaseImage('corporate/address-c1.webp'),
      },
      {
        id: 'sleeve',
        title: 'Sleeve Contrast Cuff',
        image: resolveShowcaseImage('corporate/address-c2.webp'),
      },
      {
        id: 'back',
        title: 'Back Collar Accent Piping',
        image: resolveShowcaseImage('corporate/address-c3.webp'),
      },
      {
        id: 'collar',
        title: 'Placket & Collar Structure',
        image: resolveShowcaseImage('corporate/address-c4.webp'),
      },
    ],
  },
];

export const SCHOOL_SLIDES: ShowcaseSlide[] = [
  {
    id: 'dpen',
    brand: 'DPEN Sports Science',
    subtitle: 'Collegiate Sports & Departmental Pique Polo',
    modelImage: resolveShowcaseImage('school/dpen-model.webp'),
    details: [
      {
        id: 'chest',
        title: 'School Crest Embroidery',
        image: resolveShowcaseImage('school/dpen-c1.webp'),
      },
      {
        id: 'back',
        title: 'Back Department Print',
        image: resolveShowcaseImage('school/dpen-c2.webp'),
      },
      {
        id: 'fabric',
        title: 'High-Durability Pique Fabric',
        image: resolveShowcaseImage('school/dpen-c3.webp'),
      },
      {
        id: 'collar',
        title: 'Reinforced Collar Placket',
        image: resolveShowcaseImage('school/dpen-c4.webp'),
      },
    ],
  },
  {
    id: 'vinayaka',
    brand: 'Vinayaka Vidhya Bhavan',
    subtitle: 'Junior Campus House Polo & School Uniform Set',
    modelImage: resolveShowcaseImage('school/vinayaka-model.webp'),
    details: [
      {
        id: 'chest',
        title: 'School Emblem Chest Print',
        image: resolveShowcaseImage('school/vinayaka-c1.webp'),
      },
      {
        id: 'back',
        title: 'Back Institution Branding',
        image: resolveShowcaseImage('school/vinayaka-c2.webp'),
      },
      {
        id: 'collar',
        title: 'Contrast Tipped Collar',
        image: resolveShowcaseImage('school/vinayaka-c3.webp'),
      },
      {
        id: 'sleeve',
        title: 'Navy Ribbed Sleeve Cuff',
        image: resolveShowcaseImage('school/vinayaka-c4.webp'),
      },
    ],
  },
  {
    id: 'lawrence',
    brand: 'The Lawrence School Lovedale',
    subtitle: 'Custom Campus Event Hoodies & School Uniforms',
    modelImage: resolveShowcaseImage('school/lawrence-model.webp'),
    details: [
      {
        id: 'chest',
        title: 'TEDx Chest Embroidery',
        image: resolveShowcaseImage('school/lawrence-c1.webp'),
      },
      {
        id: 'back',
        title: 'Committee Head Back Print',
        image: resolveShowcaseImage('school/lawrence-c2.webp'),
      },
      {
        id: 'collar',
        title: 'Double-Lined Hood & Drawstrings',
        image: resolveShowcaseImage('school/lawrence-c3.webp'),
      },
      {
        id: 'pocket',
        title: 'Kangaroo Pocket Reinforcement',
        image: resolveShowcaseImage('school/lawrence-c4.webp'),
      },
    ],
  },
  {
    id: 'rk',
    brand: 'RK Academy',
    subtitle: 'Academic JEE/NEET Foundation Campus Uniform Polo',
    modelImage: resolveShowcaseImage('school/rk-model.webp'),
    details: [
      {
        id: 'collar',
        title: 'Dual Striped Collar & Placket',
        image: resolveShowcaseImage('school/rk-c1.webp'),
      },
      {
        id: 'chest',
        title: 'Academy Crest Chest Monogram',
        image: resolveShowcaseImage('school/rk-c2.webp'),
      },
      {
        id: 'back',
        title: 'Back Academic Division Print',
        image: resolveShowcaseImage('school/rk-c3.webp'),
      },
      {
        id: 'sleeve',
        title: 'Striped Rib Sleeve Cuff',
        image: resolveShowcaseImage('school/rk-c4.webp'),
      },
    ],
  },
];

export const PROMOTIONAL_SLIDES: ShowcaseSlide[] = [
  {
    id: 'ilaiyaraaja',
    brand: 'Ilaiyaraaja 50 Live Concert',
    subtitle: 'Official Concert Merchandise & Multi-Sponsor Event Tee',
    modelImage: resolveShowcaseImage('promotional/ilaiyaraaja-model.webp'),
    details: [
      {
        id: 'chest',
        title: 'Concert Graphic Typography',
        image: resolveShowcaseImage('promotional/ilaiyaraaja-c1.webp'),
      },
      {
        id: 'back',
        title: 'Multi-Sponsor Official Grid',
        image: resolveShowcaseImage('promotional/ilaiyaraaja-c2.webp'),
      },
      {
        id: 'collar',
        title: 'Crewneck Collar & Satin Label',
        image: resolveShowcaseImage('promotional/ilaiyaraaja-c3.webp'),
      },
      {
        id: 'fabric',
        title: 'Breathable Dry-Fit Knit',
        image: resolveShowcaseImage('promotional/ilaiyaraaja-c4.webp'),
      },
    ],
  },
  {
    id: 'prk',
    brand: 'PRK Constructions Sports League',
    subtitle: 'Full-Sublimation Speed Graphic Team Jersey',
    modelImage: resolveShowcaseImage('promotional/prk-model.webp'),
    details: [
      {
        id: 'chest',
        title: 'Chest Sponsor Graphics',
        image: resolveShowcaseImage('promotional/prk-c1.webp'),
      },
      {
        id: 'back',
        title: 'Player Name & Custom Number',
        image: resolveShowcaseImage('promotional/prk-c2.webp'),
      },
      {
        id: 'sleeve',
        title: 'Navy Sleeve Ribbing',
        image: resolveShowcaseImage('promotional/prk-c3.webp'),
      },
      {
        id: 'fabric',
        title: 'Moisture-Wicking Sublimation Knit',
        image: resolveShowcaseImage('promotional/prk-c4.webp'),
      },
    ],
  },
  {
    id: 'shsports',
    brand: 'SH Sports Nets & Academy',
    subtitle: 'Custom Academy Training Polo & Track Apparel',
    modelImage: resolveShowcaseImage('promotional/shsports-model.webp'),
    details: [
      {
        id: 'collar',
        title: 'Button Placket & Structured Collar',
        image: resolveShowcaseImage('promotional/shsports-c1.webp'),
      },
      {
        id: 'chest',
        title: 'Academy Crest Monogram',
        image: resolveShowcaseImage('promotional/shsports-c2.webp'),
      },
      {
        id: 'sleeve',
        title: 'Raglan Sleeve Cuff Detail',
        image: resolveShowcaseImage('promotional/shsports-c3.webp'),
      },
      {
        id: 'fabric',
        title: 'Ventilated Interlock Mesh',
        image: resolveShowcaseImage('promotional/shsports-c4.webp'),
      },
    ],
  },
  {
    id: 'saiyoga',
    brand: 'Shree Sai Yoga Shala',
    subtitle: 'Custom Wellness Event Tee & Track Set',
    modelImage: resolveShowcaseImage('promotional/saiyoga-model.webp'),
    details: [
      {
        id: 'collar',
        title: 'Stretch Ribbed Crewneck',
        image: resolveShowcaseImage('promotional/saiyoga-c1.webp'),
      },
      {
        id: 'chest',
        title: 'Wellness Emblem Monogram',
        image: resolveShowcaseImage('promotional/saiyoga-c2.webp'),
      },
      {
        id: 'sleeve',
        title: 'Hemmed Sleeve Finish',
        image: resolveShowcaseImage('promotional/saiyoga-c3.webp'),
      },
      {
        id: 'fabric',
        title: 'Bio-Wash Combed Cotton',
        image: resolveShowcaseImage('promotional/saiyoga-c4.webp'),
      },
    ],
  },
];

export const SPORTS_SLIDES: ShowcaseSlide[] = [
  {
    id: 'adult-sports',
    brand: 'Apex Pro Athletic Teamwear',
    subtitle: 'Custom Gradient Speed Graphic Performance Jersey & Track Pants',
    modelImage: resolveShowcaseImage('sports/adult-model.webp'),
    details: [
      {
        id: 'collar',
        title: 'Crewneck Ribbed Collar',
        image: resolveShowcaseImage('sports/adult-c1.webp'),
      },
      {
        id: 'sleeve',
        title: 'Navy Tipped Sleeve Rib',
        image: resolveShowcaseImage('sports/adult-c2.webp'),
      },
      {
        id: 'graphic',
        title: 'Speed Streaks Gradient Print',
        image: resolveShowcaseImage('sports/adult-c3.webp'),
      },
      {
        id: 'fabric',
        title: 'Breathable Interlock Mesh',
        image: resolveShowcaseImage('sports/adult-c4.webp'),
      },
    ],
  },
  {
    id: 'junior-sports',
    brand: 'Junior Academy Activewear',
    subtitle: 'Full-Sublimation Multi-Color Soundwave Jersey & Shorts Set',
    modelImage: resolveShowcaseImage('sports/junior-model.webp'),
    details: [
      {
        id: 'collar',
        title: 'Contrast Tipped Crewneck',
        image: resolveShowcaseImage('sports/junior-c1.webp'),
      },
      {
        id: 'sleeve',
        title: 'Raglan Colorblock Sleeves',
        image: resolveShowcaseImage('sports/junior-c2.webp'),
      },
      {
        id: 'graphic',
        title: 'Dynamic Soundwave Dot Graphic',
        image: resolveShowcaseImage('sports/junior-c3.webp'),
      },
      {
        id: 'fabric',
        title: 'Performance Waffle Knit Fabric',
        image: resolveShowcaseImage('sports/junior-c4.webp'),
      },
    ],
  },
  {
    id: 'pro-training',
    brand: 'Pro Athletic Speedwear',
    subtitle: 'High-Velocity Engineered Sublimation Knit & Compression Trackwear',
    modelImage: resolveShowcaseImage('sports/adult-model.webp'),
    details: [
      {
        id: 'graphic',
        title: 'Speed Streaks Gradient Print',
        image: resolveShowcaseImage('sports/adult-c3.webp'),
      },
      {
        id: 'fabric',
        title: 'Breathable Interlock Mesh',
        image: resolveShowcaseImage('sports/adult-c4.webp'),
      },
      {
        id: 'collar',
        title: 'Crewneck Ribbed Collar',
        image: resolveShowcaseImage('sports/adult-c1.webp'),
      },
      {
        id: 'sleeve',
        title: 'Navy Tipped Sleeve Rib',
        image: resolveShowcaseImage('sports/adult-c2.webp'),
      },
    ],
  },
  {
    id: 'club-active',
    brand: 'Club League Performance Kit',
    subtitle: 'Youth & Adult Sublimation Team Graphics with Anti-Microbial Finish',
    modelImage: resolveShowcaseImage('sports/junior-model.webp'),
    details: [
      {
        id: 'graphic',
        title: 'Dynamic Soundwave Dot Graphic',
        image: resolveShowcaseImage('sports/junior-c3.webp'),
      },
      {
        id: 'collar',
        title: 'Contrast Tipped Crewneck',
        image: resolveShowcaseImage('sports/junior-c1.webp'),
      },
      {
        id: 'sleeve',
        title: 'Raglan Colorblock Sleeves',
        image: resolveShowcaseImage('sports/junior-c2.webp'),
      },
      {
        id: 'fabric',
        title: 'Performance Waffle Knit Fabric',
        image: resolveShowcaseImage('sports/junior-c4.webp'),
      },
    ],
  },
];

export const BLANK_SLIDES: ShowcaseSlide[] = [
  {
    id: 'blank-hoodie',
    brand: 'Heavyweight Fleece Blank Hoodie',
    subtitle: 'Premium 340-400 GSM Unbranded Cotton Fleece Pullover for Private Labels',
    modelImage: resolveShowcaseImage('blank/hoodie-model.webp'),
    details: [
      {
        id: 'hood',
        title: 'Double-Layered Hood with Drawstrings',
        image: resolveShowcaseImage('blank/hoodie-c1.webp'),
      },
      {
        id: 'cuff',
        title: 'Heavyweight 2x2 Ribbed Cuffs',
        image: resolveShowcaseImage('blank/hoodie-c2.webp'),
      },
      {
        id: 'pocket',
        title: 'Reinforced Kangaroo Pocket',
        image: resolveShowcaseImage('blank/hoodie-c3.webp'),
      },
      {
        id: 'fleece',
        title: 'Brushed Inner Fleece Softness',
        image: resolveShowcaseImage('blank/hoodie-c4.webp'),
      },
    ],
  },
  {
    id: 'blank-polo',
    brand: 'Classic Combed Pique Blank Polo',
    subtitle: 'High-Density 220-260 GSM Honeycomb Cotton Knit Ready for Embroidery',
    modelImage: resolveShowcaseImage('blank/polo-model.webp'),
    details: [
      {
        id: 'collar',
        title: 'Structured Ribbed Knit Collar',
        image: resolveShowcaseImage('blank/polo-c1.webp'),
      },
      {
        id: 'sleeve',
        title: 'Snug Tubular Sleeve Ribbing',
        image: resolveShowcaseImage('blank/polo-c2.webp'),
      },
      {
        id: 'fabric',
        title: 'Mercerized Pique Honeycomb Texture',
        image: resolveShowcaseImage('blank/polo-c3.webp'),
      },
      {
        id: 'waist',
        title: 'Double-Stitched Hem Finish',
        image: resolveShowcaseImage('blank/polo-c4.webp'),
      },
    ],
  },
  {
    id: 'blank-oversized',
    brand: 'Streetwear Oversized Blank Tee',
    subtitle: '240 GSM Heavy Cotton Drop-Shoulder Boxy Silhouette for D2C Brands',
    modelImage: resolveShowcaseImage('blank/oversized-model.webp'),
    details: [
      {
        id: 'neck',
        title: 'High-Neck Lycra Ribbed Collar',
        image: resolveShowcaseImage('blank/oversized-c1.webp'),
      },
      {
        id: 'shoulder',
        title: 'Relaxed Drop-Shoulder Seam',
        image: resolveShowcaseImage('blank/oversized-c2.webp'),
      },
      {
        id: 'sleeve',
        title: 'Elbow-Length Boxy Sleeve',
        image: resolveShowcaseImage('blank/oversized-c3.webp'),
      },
      {
        id: 'cotton',
        title: '100% Combed Compact Cotton',
        image: resolveShowcaseImage('blank/oversized-c4.webp'),
      },
    ],
  },
  {
    id: 'blank-crewneck',
    brand: 'Super Combed Blank Crewneck Tee',
    subtitle: '180-200 GSM Bio-Washed Everyday Essential Blank for Screen & DTF Printing',
    modelImage: resolveShowcaseImage('blank/crewneck-model.webp'),
    details: [
      {
        id: 'rib',
        title: 'Reinforced 1x1 Spandex Neck Rib',
        image: resolveShowcaseImage('blank/crewneck-c1.webp'),
      },
      {
        id: 'cuff',
        title: 'Twin-Needle Sleeve Stitching',
        image: resolveShowcaseImage('blank/crewneck-c2.webp'),
      },
      {
        id: 'knit',
        title: 'Ultra-Smooth Bio-Wash Finish',
        image: resolveShowcaseImage('blank/crewneck-c3.webp'),
      },
      {
        id: 'back',
        title: 'Tear-Away Satin Neck Label Area',
        image: resolveShowcaseImage('blank/crewneck-c4.webp'),
      },
    ],
  },
];

interface ClientUniformShowcaseProps {
  slides?: ShowcaseSlide[];
  badgeOverride?: string;
  headingOverride?: string;
  subtitleOverride?: string;
  category?:
    | 'corporate'
    | 'school'
    | 'promotional-events'
    | 'sports-academics'
    | 'blank'
    | string;
}

export const ClientUniformShowcase: React.FC<ClientUniformShowcaseProps> = ({
  slides: propSlides,
  badgeOverride,
  headingOverride,
  subtitleOverride,
  category = 'corporate',
}) => {
  const isCorporateUniforms = category === 'corporate-uniforms';
  const isSchool = category === 'school';
  const isPromotional =
    category === 'promotional-events' ||
    category === 'promotional' ||
    category === 'promo' ||
    category === 'events';
  const isSports =
    category === 'sports-academics' ||
    category === 'sports' ||
    category === 'academics';
  const isBlank = category === 'blank';

  const slides =
    propSlides ||
    (isBlank
      ? BLANK_SLIDES
      : isSports
        ? SPORTS_SLIDES
        : isPromotional
          ? PROMOTIONAL_SLIDES
          : isSchool
            ? SCHOOL_SLIDES
            : CORPORATE_SLIDES);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Reset index when category or slides change
  useEffect(() => {
    setCurrentIndex(0);
    setProgress(0);
  }, [category, propSlides]);

  const totalSlides = slides.length;
  const currentSlide = slides[currentIndex];

  // 4 positions from left to right:
  // Position 1 (Far Left / 4th from right, Smallest): (currentIndex + 3) % totalSlides
  // Position 2 (Mid-left / 3rd from right, Medium-small): (currentIndex + 2) % totalSlides
  // Position 3 (Mid-right / 2nd from right, Medium-large): (currentIndex + 1) % totalSlides
  // Position 4 (Far Right / 1st from right, Largest/Active): currentIndex
  // When Next is clicked:
  // - Pos 3 (Right 2nd) moves to Pos 4 (Right 1st) and becomes the largest!
  // - Pos 4 (Right 1st) wraps around to Pos 1 (Far Left) and takes the smallest size!
  const pos1Idx = (currentIndex + 3) % totalSlides;
  const pos2Idx = (currentIndex + 2) % totalSlides;
  const pos3Idx = (currentIndex + 1) % totalSlides;
  const pos4Idx = currentIndex;

  const slideDuration = 3200; // 3.2s continuous auto-scroll

  const handleNext = useCallback(() => {
    setProgress(0);
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    setProgress(0);
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // IntersectionObserver to auto-scroll when user views this section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Continuous auto-scroll animation loop (runs continuously one by one)
  useEffect(() => {
    if (!isInView || totalSlides <= 1) return;

    const intervalTime = 30;
    const step = (intervalTime / slideDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setCurrentIndex((curr) => (curr + 1) % totalSlides);
          return 0;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isInView, totalSlides, slideDuration]);

  // Touch swipe handling for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 40) {
      handleNext();
    } else if (distance < -40) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const defaultBadgeText = isBlank
    ? 'BLANK APPAREL WHOLESALE SHOWCASE'
    : isSports
      ? 'SPORTSWEAR & TEAMWEAR SHOWCASE'
      : isPromotional
        ? 'PROMOTIONAL & EVENT SHOWCASE'
        : isSchool
          ? 'SCHOOL & INSTITUTIONAL SHOWCASE'
          : isCorporateUniforms
            ? 'CUSTOM CORPORATE UNIFORM SHOWCASE'
            : 'CORPORATE POLO T-SHIRT SHOWCASE';
  const badgeText = badgeOverride?.trim() || defaultBadgeText;

  const defaultHeadingText = isBlank ? (
    <>
      Blank Apparel Wholesale, Ready for{' '}
      <span className="font-heading font-black italic text-[#82132C]">Your Brand</span>
    </>
  ) : isSports ? (
    <>
      Custom Sportswear, Built for{' '}
      <span className="font-heading font-black italic text-[#82132C]">Your Team</span>
    </>
  ) : isPromotional ? (
    <>
      Event Apparel, Made for{' '}
      <span className="font-heading font-black italic text-[#82132C]">Your Campaign</span>
    </>
  ) : isSchool ? (
    <>
      Institutional Apparel, Made for{' '}
      <span className="font-heading font-black italic text-[#82132C]">Your Campus</span>
    </>
  ) : isCorporateUniforms ? (
    <>
      Branded Corporate Uniforms{' '}
      <span className="font-heading font-black italic text-[#82132C]">Made for Your Business</span>
    </>
  ) : (
    <>
      Corporate Polo T-Shirts,{' '}
      <span className="font-heading font-black italic text-[#82132C]">Made for Your Brand</span>
    </>
  );

  const headingText = headingOverride?.trim() ? headingOverride.trim() : defaultHeadingText;

  const defaultSubtitleText = isBlank
    ? 'Explore unbranded wholesale T-shirts, polos and hoodies prepared for custom screen printing, DTF and private-label branding.'
    : isSports
      ? 'Explore team jerseys and athletic apparel featuring breathable performance fabrics, custom crests and player customization.'
      : isPromotional
        ? 'Explore promotional and event T-shirts customized with screen printing, DTF and sponsor branding for campaigns and events.'
        : isSchool
          ? 'Explore school polo uniforms and house T-shirts featuring institutional crest embroidery, house colours and repeat-order consistency.'
          : isCorporateUniforms
            ? 'Explore coordinated employee uniforms and workwear featuring logo placement, printing and embroidery for workplace teams.'
            : 'Explore custom corporate polo T-shirts featuring collar tipping, placket details and personalized chest or sleeve branding.';
  const subtitleText = subtitleOverride?.trim() || defaultSubtitleText;

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-auto lg:h-[86vh] lg:max-h-[820px] lg:min-h-[640px] flex flex-col justify-between py-4 lg:py-5 bg-[#FFFDF9] select-none overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label={badgeText}
    >
      <style>{`
        @keyframes colloidalPop {
          0% {
            opacity: 0;
            transform: scale(0.88) translateY(10px);
            border-radius: 20px;
          }
          60% {
            opacity: 0.95;
            transform: scale(1.03) translateY(-2px);
            border-radius: 36px;
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
            border-radius: 32px;
          }
        }
      `}</style>
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex flex-col justify-between h-full">
        {/* DESKTOP VIEW (Full Width, Clear Well-Spaced Models, Colloidal Cards, Clean Nav) */}
        <div className="hidden lg:flex items-center justify-between gap-6 xl:gap-10 h-full w-full">
          {/* Left / Main Showcase Area */}
          <div className="flex-1 flex flex-col justify-between h-full w-full py-2">
            {/* Header Content */}
            <div className="text-left space-y-2 z-30">
              <span className="text-xs sm:text-[13px] font-heading font-extrabold uppercase tracking-widest text-[#82132C] block">
                {badgeText}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-heading font-black tracking-tight text-charcoal-900 leading-[1.08]">
                {headingText}
              </h2>
              <p className="text-sm sm:text-base lg:text-[17px] text-charcoal-600 font-normal leading-relaxed max-w-3xl">
                {subtitleText}
              </p>
            </div>

            {/* Showcase Stage: Evenly Distributed Runway Spacing with Strict Decreasing Sizes */}
            <div
              className="relative my-auto flex items-end justify-center h-[420px] xl:h-[470px] w-full pb-1 select-none"
            >
              {/* Backward Navigation Button */}
              <button
                onClick={handlePrev}
                aria-label="Previous showcase slide"
                className="absolute -left-3 xl:-left-5 top-1/2 -translate-y-1/2 z-40 p-2 text-charcoal-500 hover:text-burgundy-700 bg-transparent border-none shadow-none flex items-center justify-center transition-all duration-200 hover:scale-125 cursor-pointer"
              >
                <ChevronLeft className="w-8 h-8 stroke-[2.2]" />
              </button>

              {/* Models Runway Row: Strict Decreasing Order of Size & Height from Right to Left with Smooth Motion Animations */}
              <div
                className={`w-full h-full flex items-end ${
                  totalSlides > 2 ? 'justify-between' : 'justify-end gap-16 xl:gap-24'
                } px-3 xl:px-6`}
              >
                {/* Position 1: Leftmost / 4th from right (SMALLEST in height and width) */}
                {totalSlides > 3 && (
                  <motion.div
                    key={`desktop-pos1-${slides[pos1Idx].id}`}
                    initial={{ opacity: 0.1, x: 20, scale: 0.94 }}
                    animate={{ opacity: 0.35, x: 0, scale: 1 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => {
                      setProgress(0);
                      setCurrentIndex(pos1Idx);
                    }}
                    className="flex flex-col items-center justify-end w-[15%] xl:w-[16%] max-w-[170px] xl:max-w-[195px] h-[215px] xl:h-[245px] mb-8 xl:mb-10 cursor-pointer group shrink-0"
                    style={{
                      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.06)) blur(0.5px) grayscale(15%)',
                    }}
                    title={`Switch to ${slides[pos1Idx].brand}`}
                  >
                    <img loading="lazy" decoding="async" src={slides[pos1Idx].modelImage}
                      alt={slides[pos1Idx].brand}
                      className="w-full h-full object-contain object-bottom select-none transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
                    />
                  </motion.div>
                )}

                {/* Position 2: Mid-left / 3rd from right (Visibly smaller than Position 3) */}
                {totalSlides > 2 && (
                  <motion.div
                    key={`desktop-pos2-${slides[pos2Idx].id}`}
                    initial={{ opacity: 0.3, x: 25, scale: 0.94 }}
                    animate={{ opacity: 0.55, x: 0, scale: 1 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => {
                      setProgress(0);
                      setCurrentIndex(pos2Idx);
                    }}
                    className="flex flex-col items-center justify-end w-[20%] xl:w-[21%] max-w-[220px] xl:max-w-[250px] h-[280px] xl:h-[315px] mb-5 xl:mb-7 cursor-pointer group shrink-0"
                    style={{
                      filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.08)) blur(0.2px) grayscale(8%)',
                    }}
                    title={`Switch to ${slides[pos2Idx].brand}`}
                  >
                    <img loading="lazy" decoding="async" src={slides[pos2Idx].modelImage}
                      alt={slides[pos2Idx].brand}
                      className="w-full h-full object-contain object-bottom select-none transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
                    />
                  </motion.div>
                )}

                {/* Position 3: Mid-right / 2nd from right (Visibly smaller than Position 4, but bigger than Position 2) */}
                {totalSlides > 1 && (
                  <motion.div
                    key={`desktop-pos3-${slides[pos3Idx].id}`}
                    initial={{ opacity: 0.5, x: 30, scale: 0.95 }}
                    animate={{ opacity: 0.78, x: 0, scale: 1 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => {
                      setProgress(0);
                      setCurrentIndex(pos3Idx);
                    }}
                    className="flex flex-col items-center justify-end w-[25%] xl:w-[26%] max-w-[280px] xl:max-w-[315px] h-[350px] xl:h-[390px] mb-2 xl:mb-3 cursor-pointer group shrink-0"
                    style={{
                      filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.12))',
                    }}
                    title={`Switch to ${slides[pos3Idx].brand}`}
                  >
                    <img loading="lazy" decoding="async" src={slides[pos3Idx].modelImage}
                      alt={slides[pos3Idx].brand}
                      className="w-full h-full object-contain object-bottom select-none transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
                    />
                  </motion.div>
                )}

                {/* Position 4: Right 1st / Active (BIGGEST in height and width with smooth motion transition) */}
                <motion.div
                  key={`desktop-pos4-${slides[pos4Idx].id}`}
                  initial={{ opacity: 0.75, x: 35, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center justify-end w-[31%] xl:w-[32%] max-w-[340px] xl:max-w-[385px] h-[415px] xl:h-[465px] mb-0 z-30 shrink-0"
                >
                  <img loading="lazy" decoding="async"
                    src={slides[pos4Idx].modelImage}
                    alt={`${slides[pos4Idx].brand} showcase`}
                    className="w-full h-full object-contain object-bottom drop-shadow-[0_16px_30px_rgba(0,0,0,0.18)] select-none pointer-events-none"
                  />
                </motion.div>
              </div>

              {/* Forward Navigation Button */}
              <button
                onClick={handleNext}
                aria-label="Next showcase slide"
                className="absolute -right-3 xl:-right-5 top-1/2 -translate-y-1/2 z-40 p-2 text-charcoal-500 hover:text-burgundy-700 bg-transparent border-none shadow-none flex items-center justify-center transition-all duration-200 hover:scale-125 cursor-pointer"
              >
                <ChevronRight className="w-8 h-8 stroke-[2.2]" />
              </button>
            </div>

            {/* Bottom Loader Option: Positioned Clearly Inside Desktop Screen Height */}
            <div className="flex items-center gap-2.5 pt-1.5 pb-1 z-30">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setProgress(0);
                    setCurrentIndex(idx);
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                  className="relative h-[3px] rounded-full overflow-hidden transition-all duration-300 cursor-pointer"
                  style={{ width: currentIndex === idx ? '56px' : '26px' }}
                >
                  <div className="absolute inset-0 bg-charcoal-200/90 rounded-full" />
                  {currentIndex === idx && (
                    <div
                      className="absolute inset-y-0 left-0 bg-[#82132C] rounded-full transition-all duration-75 ease-linear"
                      style={{ width: `${progress}%` }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: 4 Circular Colloidal Shaped Detail Cards with Re-triggering Entry Animation */}
          <div className="w-[185px] xl:w-[220px] shrink-0 flex flex-col justify-center gap-3 xl:gap-3.5 my-auto">
            {currentSlide.details.map((detail, idx) => (
              <div
                key={`${currentSlide.id}-${detail.id}-${idx}`}
                className="group relative w-full overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_24px_rgba(130,19,44,0.18)] transition-all duration-500 hover:scale-[1.03] aspect-[16/10] bg-transparent"
                style={{
                  borderRadius: '32px',
                  animation: `colloidalPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${idx * 60}ms both`,
                }}
              >
                <img loading="lazy" decoding="async" src={detail.image}
                  alt={detail.title}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  style={{
                    borderRadius: '32px',
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE & TABLET VIEW (Responsive Staggered Shaded Models & 4 Colloidal Cards) */}
        <div className="lg:hidden flex flex-col space-y-4 text-left py-4 my-auto w-full">
          {/* Header Content */}
          <div className="space-y-1.5">
            <span className="text-xs font-heading font-extrabold uppercase tracking-widest text-[#82132C] block">
              {badgeText}
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-charcoal-900 leading-[1.12]">
              {headingText}
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-600 font-normal leading-relaxed max-w-lg">
              {subtitleText}
            </p>
          </div>

          {/* 4 Circular Colloidal Shaped Detail Cards on Mobile (Positioned ABOVE Model Images) */}
          <div className="grid grid-cols-4 gap-2 xs:gap-2.5 max-w-md mx-auto w-full pt-1 pb-1 px-1">
            {currentSlide.details.map((detail, idx) => (
              <div
                key={`${currentSlide.id}-mobile-${detail.id}-${idx}`}
                className="relative overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.10)] aspect-square bg-transparent"
                style={{
                  borderRadius: '24px',
                  animation: `colloidalPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${idx * 60}ms both`,
                }}
              >
                <img loading="lazy" decoding="async" src={detail.image}
                  alt={detail.title}
                  className="w-full h-full object-contain"
                  style={{ borderRadius: '24px' }}
                />
              </div>
            ))}
          </div>

          {/* Mobile Stage: Fixed-Height Runway Models Container */}
          <div
            className="relative py-1 flex items-end justify-center h-[280px] xs:h-[310px] sm:h-[330px] w-full px-1 overflow-hidden"
          >
            {/* Mobile Backward Button */}
            <button
              onClick={handlePrev}
              aria-label="Previous showcase slide"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-30 p-1.5 text-charcoal-500 hover:text-burgundy-700 bg-transparent border-none shadow-none flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
            </button>

            {/* Mobile Runway Models Container with Even Spacing and Smooth Motion Transition */}
            <div className="w-full max-w-sm sm:max-w-md mx-auto flex items-end justify-center gap-3 xs:gap-4 sm:gap-6 px-6">
              {/* Position 2 (tablet / wider screens sm:) */}
              {totalSlides > 2 && (
                <motion.div
                  key={`mobile-pos2-${slides[pos2Idx].id}`}
                  initial={{ opacity: 0.2, x: 15, scale: 0.94 }}
                  animate={{ opacity: 0.35, x: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => {
                    setProgress(0);
                    setCurrentIndex(pos2Idx);
                  }}
                  className="hidden sm:flex flex-col items-center justify-end w-[24%] max-w-[120px] h-[195px] mb-4 cursor-pointer"
                  style={{
                    filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.08)) blur(0.4px)',
                  }}
                  title={`Switch to ${slides[pos2Idx].brand}`}
                >
                  <img loading="lazy" decoding="async" src={slides[pos2Idx].modelImage}
                    alt={slides[pos2Idx].brand}
                    className="w-full h-full object-contain object-bottom select-none pointer-events-none"
                  />
                </motion.div>
              )}

              {/* Position 3 (Mobile 2nd from right, smaller than main model) */}
              {totalSlides > 1 && (
                <motion.div
                  key={`mobile-pos3-${slides[pos3Idx].id}`}
                  initial={{ opacity: 0.4, x: 20, scale: 0.95 }}
                  animate={{ opacity: 0.60, x: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => {
                    setProgress(0);
                    setCurrentIndex(pos3Idx);
                  }}
                  className="flex flex-col items-center justify-end w-[40%] sm:w-[32%] max-w-[155px] h-[225px] xs:h-[250px] mb-2 cursor-pointer"
                  style={{
                    filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.10))',
                  }}
                  title={`Switch to ${slides[pos3Idx].brand}`}
                >
                  <img loading="lazy" decoding="async" src={slides[pos3Idx].modelImage}
                    alt={slides[pos3Idx].brand}
                    className="w-full h-full object-contain object-bottom select-none pointer-events-none"
                  />
                </motion.div>
              )}

              {/* Position 4: Active Main Model (Largest on mobile with smooth animated entrance) */}
              <motion.div
                key={`mobile-pos4-${slides[pos4Idx].id}`}
                initial={{ opacity: 0.75, x: 25, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center justify-end w-[56%] sm:w-[44%] max-w-[215px] xs:max-w-[235px] h-[270px] xs:h-[300px] mb-0"
              >
                <img loading="lazy" decoding="async"
                  src={slides[pos4Idx].modelImage}
                  alt={`${slides[pos4Idx].brand} showcase`}
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_12px_22px_rgba(0,0,0,0.16)] select-none pointer-events-none"
                />
              </motion.div>
            </div>

            {/* Mobile Forward Button */}
            <button
              onClick={handleNext}
              aria-label="Next showcase slide"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-30 p-1.5 text-charcoal-500 hover:text-burgundy-700 bg-transparent border-none shadow-none flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
            >
              <ChevronRight className="w-6 h-6 stroke-[2.2]" />
            </button>
          </div>

          {/* Thin Line Loader for Mobile */}
          <div className="flex items-center justify-center gap-2 py-1">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setProgress(0);
                  setCurrentIndex(idx);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className="relative h-[3px] rounded-full overflow-hidden transition-all duration-300 cursor-pointer"
                style={{ width: currentIndex === idx ? '44px' : '20px' }}
              >
                <div className="absolute inset-0 bg-charcoal-200/90 rounded-full" />
                {currentIndex === idx && (
                  <div
                    className="absolute inset-y-0 left-0 bg-[#82132C] rounded-full transition-all duration-75 ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientUniformShowcase;
