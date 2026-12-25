import React, { useRef } from 'react';
import { Button } from '@/components/common/Button';
import { RevealAnimation } from '@/components/common/RevealAnimation';
import { CountUpNumber } from '@/components/common/CountUpNumber';
import { ExternalLink } from 'lucide-react';
import { Cinematic3DReviews } from './Cinematic3DReviews';
import { useCmsContent } from '@/hooks/useCmsContent';

interface QuoteCTAProps {
  title?: string;
  subtitle?: string;
  variant?: 'home' | 'about' | 'contact' | 'products';
  onOpenQuote?: () => void;
}

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/search?q=teeszone+clothing+private+limited+google+reviews&sca_esv=19979f682c69d8b4&sxsrf=AKL5yDjv2CRh-6O55mllzvFm6xvtFjeHbw%3A1794028012384&ei=7LHuasuLF4qehvcP46-Y0Ac&biw=1600&bih=773&uact=5&oq=teeszone+clothing+private+limited+google+reviews#lrd=0x3ba96bfd956d91c3:0xf353ec9ccd766328,1,,,,';

const GoogleIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </svg>
);

const StarRating = () => (
  <div className="flex items-center gap-0.5 text-[#FBBC04]">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export const QuoteCTA: React.FC<QuoteCTAProps> = ({ variant, onOpenQuote }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isHome = variant === 'home';
  const { getSectionText } = useCmsContent();
  const cmsPageKey = isHome ? 'home' : 'about';
  const cmsSectionKey = isHome ? 'reviews_cta' : 'bottom_cta';
  const cmsHeading = getSectionText(cmsPageKey, cmsSectionKey, 'heading', '');
  const cmsDesc = getSectionText(cmsPageKey, cmsSectionKey, 'description', '');

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-to-br from-[#73011c] via-[#4d0012] to-[#30000a] text-white overflow-hidden pt-10 pb-14 sm:py-12 md:py-14"
      aria-labelledby="customer-reviews-heading"
    >
      {/* Seamless Wave Transition: Pure white background cutting down with zero line or color mismatch */}
      <div
        className="absolute top-0 inset-x-0 overflow-hidden leading-none pointer-events-none z-10"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative block w-full h-5 sm:h-8 md:h-11"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 L1440,0 L1440,15 C1200,55 920,70 620,40 C320,10 120,40 0,25 Z"
            fill="#FAF6F4"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-2 sm:pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Side: Optimized Content */}
          <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
            <RevealAnimation direction="up">
              {/* Clean Eyebrow + Google Reviews Link */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-3">
                <div className="inline-flex items-center gap-2 sm:gap-2.5 text-xs sm:text-sm uppercase font-heading font-extrabold tracking-widest text-[#FFC1D0]">
                  <span className="w-5 sm:w-6 h-[1.5px] bg-[#FFC1D0] rounded-full inline-block" />
                  <span>CLIENT REVIEWS</span>
                  <span className="w-5 sm:w-6 h-[1.5px] bg-[#FFC1D0] rounded-full inline-block" />
                </div>

                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity group text-sm sm:text-base font-semibold text-white bg-transparent border-0 p-0"
                  title="View verified reviews for TeesZone Clothing Private Limited on Google"
                  aria-label="View verified Google Reviews for TeesZone"
                >
                  <span className="p-1 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                    <GoogleIcon className="w-3.5 h-3.5" />
                  </span>
                  <StarRating />
                  {isHome ? (
                    <span className="text-white/95 font-medium">Customer Reviews on Google</span>
                  ) : (
                    <>
                      <span className="text-[#FBBC04] font-bold">5.0</span>
                      <span className="text-white/95 font-medium">on Google</span>
                    </>
                  )}
                  <ExternalLink className="w-3.5 h-3.5 text-white/70 group-hover:text-white transition-colors" />
                </a>
              </div>

              {/* Main Heading: Increased size without increasing boldness */}
              <h2
                id="customer-reviews-heading"
                className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight text-white leading-tight"
              >
                {cmsHeading ? (
                  cmsHeading
                ) : isHome ? (
                  <>
                    Brands Trust Us. <br />
                    Their Experiences Speak.
                  </>
                ) : (
                  'Real Clients. Real Experiences.'
                )}
              </h2>

              {/* Concise Single-Point Semantic Description: Hidden on mobile as requested */}
              <p className="hidden md:block mt-4 sm:mt-5 text-base sm:text-lg md:text-xl text-burgundy-100 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                {cmsDesc
                  ? cmsDesc
                  : isHome
                    ? 'Every order represents a brand, a team and a vision. Discover how businesses, institutions and organizations choose TeesZone for customized apparel, quality-focused manufacturing and dependable service.'
                    : "From premium corporate uniforms to high-volume event merchandise, discover how 500+ businesses and teams bring their apparel vision to life with TeesZone's trusted quality, custom finishes, and reliable on-time delivery."}
              </p>
            </RevealAnimation>

            {/* Action Buttons: Compact Single Horizontal Row on Mobile, Preserved Desktop */}
            <RevealAnimation direction="up" delay={0.15}>
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-center lg:justify-start gap-2 sm:gap-3.5 pt-1 sm:pt-2 w-full max-w-full sm:max-w-none mx-auto lg:mx-0">
                <Button
                  variant="white"
                  size="md"
                  withArrow
                  onClick={onOpenQuote}
                  to={!onOpenQuote ? '/contact?mode=quote' : undefined}
                  className="border border-white sm:border-2 text-xs xs:text-[13px] sm:text-lg py-1.5 sm:py-3 px-3 xs:px-3.5 sm:px-8 gap-1 sm:gap-2 [&>svg]:w-3 [&>svg]:h-3 [&>svg]:shrink-0 sm:[&>svg]:w-4 sm:[&>svg]:h-4 whitespace-nowrap flex-initial leading-tight"
                >
                  {isHome ? 'Get a Custom Quote' : 'Get a Quote'}
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  to={isHome ? undefined : '/contact'}
                  href={isHome ? GOOGLE_REVIEWS_URL : undefined}
                  className="border border-white/80 sm:border-2 text-white hover:bg-white hover:text-burgundy-700 text-xs xs:text-[13px] sm:text-lg py-1.5 sm:py-3 px-3 xs:px-3.5 sm:px-8 gap-1 sm:gap-2 [&>svg]:w-3 [&>svg]:h-3 [&>svg]:shrink-0 sm:[&>svg]:w-4 sm:[&>svg]:h-4 whitespace-nowrap flex-initial leading-tight"
                  withArrow
                >
                  {isHome ? 'Read All Google Reviews' : 'Contact Us'}
                </Button>
              </div>

              {/* Trust Proof Micro-Strip for non-home pages */}
              {!isHome && (
                <div className="pt-4 flex flex-nowrap items-center justify-center lg:justify-start gap-2 sm:gap-3.5">
                  <div className="flex items-center -space-x-1.5 sm:-space-x-2 shrink-0">
                    {(() => {
                      const fallbackAvatars = [
                        { name: 'Maheswaran', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/reviews/client-maheswaran.webp' },
                        { name: 'Ravikumar', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/reviews/client-ravikumar.webp' },
                        { name: 'Prabhu', image: 'https://d1lymt5blgmc4h.cloudfront.net/uploads/gallery/reviews/client-prabhu.webp' },
                      ];
                      let avatars = fallbackAvatars;
                      const rawTestimonials = getSectionText('about', 'bottom_cta', 'testimonials', '');
                      if (rawTestimonials) {
                        try {
                          const parsed = JSON.parse(rawTestimonials);
                          if (Array.isArray(parsed) && parsed.length > 0) {
                            avatars = parsed
                              .filter((t: { image?: string }) => Boolean(t?.image))
                              .map((t: { name?: string; image?: string }, idx: number) => ({
                                name: t.name || fallbackAvatars[idx]?.name || 'Client',
                                image: t.image || fallbackAvatars[idx]?.image || '',
                              }));
                          }
                        } catch {
                          // fallback
                        }
                      }
                      return avatars.map((av, idx) => (
                        <img
                          key={`${av.name}-${idx}`}
                          src={av.image}
                          alt={av.name}
                          className="w-6 h-6 sm:w-9 sm:h-9 rounded-full object-cover border-2 border-[#73011c] shadow-sm"
                        />
                      ));
                    })()}
                    <div className="w-6 h-6 sm:w-9 sm:h-9 rounded-full bg-[#4285F4] border-2 border-[#73011c] flex items-center justify-center text-[9px] sm:text-xs font-heading font-black text-white shadow-sm shrink-0">
                      <CountUpNumber end={500} suffix="+" />
                    </div>
                  </div>
                  <div className="text-left min-w-0">
                    <span className="font-heading font-normal text-white text-[11px] min-[375px]:text-xs sm:text-base tracking-wide whitespace-nowrap block truncate sm:whitespace-normal">
                      <CountUpNumber end={500} suffix="+" /> Happy Brands &amp; Clients across Tamil Nadu &amp; India
                    </span>
                  </div>
                </div>
              )}
            </RevealAnimation>
          </div>

          {/* Right Side: Mobile Horizontal Auto-Scroll Marquee & Desktop 3D Angled Slider */}
          <div className="lg:col-span-6 flex justify-center items-center w-full relative mt-2 sm:mt-6 lg:mt-0 pt-0">
            <Cinematic3DReviews />
          </div>
        </div>
      </div>
    </section>
  );
};
