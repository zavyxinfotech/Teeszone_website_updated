import { useCmsContent } from '@/hooks/useCmsContent';

export function MobileHeroImage() {
  const { getSectionText } = useCmsContent();
  const mobileImg = getSectionText('school-uniforms', 'hero', 'mobileHeroImage', '/images/hero-school-students.jpg');
  return (
    <div className="mt-6 w-full lg:hidden">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#FDF2F4] shadow-soft">
        <img
          src={mobileImg}
          alt="School students wearing customised white and navy school uniforms on campus"
          className="h-full w-full object-cover object-[50%_18%]"
          width={1200}
          height={675}
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#800020] via-[#C9A227] to-[#800020]"
        />
      </div>
    </div>
  );
}

interface HeroImageProps {
  desktopOnly?: boolean;
}

export function HeroImage({ desktopOnly = false }: HeroImageProps) {
  const { getSectionText } = useCmsContent();
  const desktopImg = getSectionText('school-uniforms', 'hero', 'heroImage', '/images/hero-school-students.jpg');
  const mobileImg = getSectionText('school-uniforms', 'hero', 'mobileHeroImage', '/images/hero-school-students.jpg');

  return (
    <>
      {/* Desktop Curved Image Composition (Right Half) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[53%] overflow-hidden lg:block xl:w-[54%]">
        <svg className="absolute h-0 w-0" aria-hidden="true">
          <defs>
            <clipPath id="hero-desktop-curve" clipPathUnits="objectBoundingBox">
              <path d="M 0.25 0 C 0.06 0.24, 0.02 0.48, 0.14 0.78 C 0.18 0.88, 0.23 0.95, 0.27 1 L 1 1 L 1 0 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Subtle blue & yellow curved accents hugging the image boundary */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 640"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          {/* Upper-left burgundy curved accent */}
          <path
            d="M 142 0 C 26 160, 4 320, 74 495"
            stroke="#800020"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.72"
          />
          {/* Lower-left subtle gold decorative curve */}
          <path
            d="M 52 465 C 76 520, 108 572, 152 624"
            stroke="#C9A227"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>

        <div
          className="animate-hero-image group pointer-events-auto relative h-full w-full"
          style={{ clipPath: 'url(#hero-desktop-curve)' }}
        >
          <img
            src={desktopImg}
            alt="School students wearing customised white and navy school uniforms on campus"
            className="h-full w-full object-cover object-[58%_16%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            width={1200}
            height={675}
            fetchPriority="high"
          />
        </div>
      </div>

      {/* Mobile & Tablet Curved Image Composition (when not rendered inline in HeroContent) */}
      {!desktopOnly && <MobileHeroImage />}
    </>
  );
}
