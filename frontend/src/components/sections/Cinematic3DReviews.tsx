import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, useVelocity, useSpring } from 'framer-motion';
import { ChevronLeft, ChevronRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { useCmsContent } from '@/hooks/useCmsContent';

export interface GoogleReviewItem {
  id: string;
  name: string;
  role: string;
  initial?: string;
  avatarBg?: string;
  avatarImage?: string;
  rating: number;
  text: string;
  badge?: string;
  googleReviewUrl: string;
}

// Verified Genuine Google Reviews for TeesZone with Real Customer Profile Images
const REVIEWS: GoogleReviewItem[] = [
  {
    id: 'review-maheswaran',
    name: 'maheswaran somasundaram',
    role: 'Local Guide • 14 reviews • 2 weeks ago',
    avatarImage: '/assets/images/reviews/client-maheswaran.png',
    initial: 'M',
    avatarBg: 'bg-[#4285F4]',
    rating: 5.0,
    text: 'Great Quality fit and affordable Price. Very good team. Supported all the way through from start to finish. Thank you',
    badge: 'Verified Client',
    googleReviewUrl:
      'https://www.google.com/search?q=teeszone+clothing+private+limited+google+reviews#lrd=0x3ba96bfd956d91c3:0xf353ec9ccd766328,1,,,,',
  },
  {
    id: 'review-ravikumar',
    name: 'R Ravikumar',
    role: '8 reviews • 2 weeks ago',
    avatarImage: '/assets/images/reviews/client-ravikumar.png',
    initial: 'R',
    avatarBg: 'bg-[#EA4335]',
    rating: 5.0,
    text: 'Excellent Quality & Outstanding Service! We recently purchased T-shirts for our team from Tstone, and we are extremely happy with their service. The material quality was excellent, the pricing was very competitive, and most importantly, their commitment to timely delivery was outstanding! They delivered our entire order within just two days, providing exceptional support and ensuring complete customer satisfaction. A big Thank You to Team Tstone for your professionalism, quality products, and excellent service! Congratulations, and wishing you continued success and growth!',
    badge: 'Verified Team Order',
    googleReviewUrl:
      'https://www.google.com/search?q=teeszone+clothing+private+limited+google+reviews#lrd=0x3ba96bfd956d91c3:0xf353ec9ccd766328,1,,,,',
  },
  {
    id: 'review-prabhu',
    name: 'Prabhu Balaraman',
    role: 'Local Guide • 15 reviews • 2 months ago',
    avatarImage: '/assets/images/reviews/client-prabhu.png',
    initial: 'P',
    avatarBg: 'bg-[#0F9D58]',
    rating: 5.0,
    text: 'I am writing to express our sincere appreciation for the outstanding apparel you supplied for our recent event. The feedback from participants has been overwhelmingly positive. Many specifically praised the quality of the fabric, noting that it was comfortable, durable, and well-suited for the activities during the event. Several attendees mentioned that the material felt premium and appreciated the attention to detail in the stitching and finish, and Logo printing was perfect. Your commitment to quality has not only enhanced the overall experience for our participants but also reflected very well on our event brand.',
    badge: 'Verified Event Client',
    googleReviewUrl:
      'https://www.google.com/search?q=teeszone+clothing+private+limited+google+reviews#lrd=0x3ba96bfd956d91c3:0xf353ec9ccd766328,1,,,,',
  },
  {
    id: 'review-parthasarathi',
    name: 'Parthasarathi Majumdar',
    role: 'Local Guide • 19 reviews • a month ago',
    avatarImage: '/assets/images/reviews/client-parthasarathi.png',
    initial: 'P',
    avatarBg: 'bg-[#FBBC05]',
    rating: 5.0,
    text: 'Just want to tell everyone, product quality, delivery timeline simply awesome.. Mr Shakti and viji maam along with Archana maam are so helpful in every step that I got my package on time... Shakti sir is truly genuine person who try to help us as much as he can and we will love to collaborate with them.',
    badge: 'Verified Client',
    googleReviewUrl:
      'https://www.google.com/search?q=teeszone+clothing+private+limited+google+reviews#lrd=0x3ba96bfd956d91c3:0xf353ec9ccd766328,1,,,,',
  },
  {
    id: 'review-gurunathan',
    name: 'Gurunathan J',
    role: 'Local Guide • 101 reviews • 5 months ago',
    avatarImage: '/assets/images/reviews/client-gurunathan.png',
    initial: 'G',
    avatarBg: 'bg-[#4285F4]',
    rating: 5.0,
    text: 'We had ordered around 35 Tshirts for out cricket team and iam very I\'m happy with the product that I got from Teeszone . We wanted a good customised T shirt that did the basics ( fabric , color and stretch ) and the Teeszone recommended the one that ticked all the boxes. Speaking with the service team helped me get exactly what we were looking for. Mr Sakthivel ( Teeszone ) was kind enough to provide another T shirt at no extra cost . The fabric is excellent , Teeszone had included the sponsers logo and name precisely where they wanted. Team Players Happy and Sponsers happy.',
    badge: 'Verified Sports Team',
    googleReviewUrl:
      'https://www.google.com/search?q=teeszone+clothing+private+limited+google+reviews#lrd=0x3ba96bfd956d91c3:0xf353ec9ccd766328,1,,,,',
  },
  {
    id: 'review-pravin',
    name: 'Pravin Jaganathan',
    role: '5 reviews • 7 months ago',
    avatarImage: '/assets/images/reviews/client-pravin.png',
    initial: 'P',
    avatarBg: 'bg-[#9C27B0]',
    rating: 5.0,
    text: 'Print came out really good, stitching is clean, and the material feels super light & breathable. Really happy with it! Can\'t wait to wear it for our next match Great work, thanks a lot!',
    badge: 'Verified Buyer',
    googleReviewUrl:
      'https://www.google.com/search?q=teeszone+clothing+private+limited+google+reviews#lrd=0x3ba96bfd956d91c3:0xf353ec9ccd766328,1,,,,',
  },
];

// Official Google G Logo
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

// Real Google Review Amber Gold Stars
const GoogleStars = () => (
  <div className="flex items-center gap-0.5 text-[#FBBC04]">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export const Cinematic3DReviews: React.FC = () => {
  const { reviews: cmsReviews } = useCmsContent();
  const activeReviews: GoogleReviewItem[] =
    cmsReviews.length > 0
      ? cmsReviews.map((r, i) => ({
          id: `cms-review-${r.id}`,
          name: r.client_name,
          role: r.organization || 'Verified Client',
          avatarImage: r.avatar_url || REVIEWS[i % REVIEWS.length]?.avatarImage,
          initial: r.client_name.charAt(0).toUpperCase(),
          avatarBg: REVIEWS[i % REVIEWS.length]?.avatarBg || 'bg-[#4285F4]',
          rating: r.rating || 5,
          text: r.review_text,
          badge: 'Verified Client',
          googleReviewUrl: REVIEWS[0].googleReviewUrl,
        }))
      : REVIEWS;

  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartY = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const total = activeReviews.length;
  const shouldReduceMotion = useReducedMotion();

  // Bulletproof continuous auto-slider: advances every 3 seconds reliably
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 3000);
    return () => clearInterval(timer);
  }, [total]);

  // Scroll Tracking for Cinematic 3D Section Animation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const scrollVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 28, stiffness: 180 });
  const smoothScrollProgress = useSpring(scrollYProgress, { damping: 30, stiffness: 160 });

  // Dynamic 3D tilt & diagonal slide reacting to user's scrolling
  const dynamicTiltX = useTransform(smoothVelocity, [-1.2, 1.2], [-10, 10]);
  const dynamicTiltY = useTransform(smoothVelocity, [-1.2, 1.2], [6, -6]);
  const dynamicScrollY = useTransform(smoothScrollProgress, [0, 1], [-35, 35]);
  const dynamicScrollX = useTransform(smoothScrollProgress, [0, 1], [15, -15]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  // Mobile Touch Gestures (supports both horizontal & vertical swiping)
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current !== null && touchStartX.current !== null) {
      const diffY = touchStartY.current - e.changedTouches[0].clientY;
      const diffX = touchStartX.current - e.changedTouches[0].clientX;

      if (diffY > 30 || diffX > 30) {
        handleNext();
      } else if (diffY < -30 || diffX < -30) {
        handlePrev();
      }
    }
    touchStartY.current = null;
    touchStartX.current = null;
  };

  // Slots relative to current index:
  // -2: far previous, -1: near top, 0: center active, 1: near bottom, 2: far next, -99: hidden
  const getSlot = (index: number) => {
    const diff = (index - currentIndex + total) % total;
    if (diff === 0) return 0;
    if (diff === 1) return 1;
    if (diff === 2) return 2;
    if (diff === total - 1) return -1;
    if (diff === total - 2) return -2;
    return -99;
  };

  return (
    <>
      {/* ========================================================
          MOBILE VIEW (< 768px): Seamless Left-to-Right Auto-Scroll Track
          - Continuous CSS transform animation, zero stutter/pauses
          - No verification badges, no loader/progress dots
          ======================================================== */}
      <div
        className="md:hidden -mx-4 w-[calc(100%+2rem)] overflow-hidden py-2 select-none"
        role="region"
        aria-label="Google Customer Reviews Carousel"
      >
        <div className="animate-reviews-marquee-ltr items-stretch">
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              className="flex items-stretch shrink-0"
              aria-hidden={copyIdx === 1 ? 'true' : undefined}
            >
              {activeReviews.map((review) => (
                <div
                  key={`${copyIdx}-${review.id}`}
                  className="shrink-0 pr-3.5"
                >
                  <a
                    href={review.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={copyIdx === 1 ? -1 : undefined}
                    className="w-[260px] min-[375px]:w-[280px] h-full flex flex-col justify-between rounded-2xl bg-white text-gray-900 border border-gray-200/90 shadow-[0_12px_28px_rgba(0,0,0,0.22)] p-4 text-left"
                    aria-label={
                      copyIdx === 1
                        ? undefined
                        : `Customer review by ${review.name} on Google`
                    }
                  >
                    <div>
                      {/* Card Header: Avatar, Name, Role, Google G Logo */}
                      <div className="flex items-start justify-between gap-2.5 mb-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {review.avatarImage ? (
                            <img
                              src={review.avatarImage}
                              alt={copyIdx === 1 ? '' : review.name}
                              className="w-9 h-9 rounded-full object-cover border border-gray-200 shadow-xs shrink-0"
                              loading="eager"
                              decoding="async"
                            />
                          ) : (
                            <div
                              className={`w-9 h-9 rounded-full ${review.avatarBg} text-white font-heading font-black text-sm flex items-center justify-center shadow-xs shrink-0`}
                            >
                              {review.initial}
                            </div>
                          )}

                          <div className="min-w-0">
                            <h3 className="text-sm font-heading font-bold text-gray-900 leading-tight truncate">
                              {review.name}
                            </h3>
                            <p className="text-xs text-gray-500 font-medium leading-tight mt-0.5 truncate">
                              {review.role}
                            </p>
                          </div>
                        </div>

                        <div
                          className="p-1.5 rounded-full bg-gray-50 border border-gray-100 shadow-2xs shrink-0 flex items-center justify-center"
                          title="Google Review"
                        >
                          <GoogleIcon className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      {/* Stars & Rating (No Verification Badges) */}
                      <div className="flex items-center gap-1.5 mb-2.5">
                        <GoogleStars />
                        <span className="text-xs font-bold text-gray-800">
                          {review.rating.toFixed(1)}
                        </span>
                      </div>

                      {/* Testimonial Quote */}
                      <blockquote className="text-xs min-[375px]:text-sm text-gray-700 font-normal leading-relaxed m-0 p-0">
                        <p className="line-clamp-4">&ldquo;{review.text}&rdquo;</p>
                      </blockquote>
                    </div>

                    {/* Clean Footer with Google Link Only (No Loader/Dots) */}
                    <div className="flex items-center justify-end mt-3 pt-2.5 border-t border-gray-100 text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#1a73e8]">
                        <span>Read on Google</span>
                        <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================
          TABLET & DESKTOP VIEW (>= 768px): Preserved 3D Angled Slider
          ======================================================== */}
      <div
        ref={containerRef}
        className="hidden md:flex relative w-full max-w-[480px] sm:max-w-[510px] xl:max-w-[550px] flex-col items-center select-none py-1"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        role="region"
        aria-label="Google Customer Reviews 3D Slider"
      >
      {/* 3D Angled Perspective Stage - Fluid height & responsive cards */}
      <div
        className="relative w-full h-[280px] xs:h-[310px] sm:h-[350px] md:h-[380px] xl:h-[410px] flex items-center justify-center overflow-visible"
        style={{
          perspective: shouldReduceMotion ? 'none' : '1100px',
          perspectiveOrigin: '50% 50%',
        }}
      >
        <motion.div
          style={{
            transformStyle: shouldReduceMotion ? 'flat' : 'preserve-3d',
            rotateZ: shouldReduceMotion ? 0 : -11, // Oblique diagonal tilt
            rotateX: shouldReduceMotion ? 0 : 18,  // 3D perspective tilt
            rotateY: shouldReduceMotion ? 0 : 6,   // Subtle 3D yaw
            x: shouldReduceMotion ? 0 : dynamicScrollX,
            y: shouldReduceMotion ? 0 : dynamicScrollY,
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          {activeReviews.map((review, index) => {
            const slot = getSlot(index);
            const isActive = slot === 0;
            const isNearTop = slot === -1;
            const isNearBottom = slot === 1;
            const isFarTop = slot === -2;
            const isFarBottom = slot === 2;
            const isHidden = slot === -99;

            // Slider Coordinate & Scale offsets along the tilted diagonal axis
            let x = 0;
            let y = 0;
            let z = 0;
            let scale = 1;
            let opacity = 0.35;
            let zIndex = 10;
            let filterBlur = 'blur(4px)';

            if (isActive) {
              // CENTER CARD: Elevated, sharp, 0 blur, full readability
              x = 0;
              y = 0;
              z = shouldReduceMotion ? 0 : 40;
              scale = 1;
              opacity = 1;
              zIndex = 35;
              filterBlur = 'blur(0px)';
            } else if (isNearTop) {
              // TOP CARD: Shifted up-right along track
              x = 18;
              y = -105;
              z = shouldReduceMotion ? 0 : -30;
              scale = 0.82;
              opacity = 0.65;
              zIndex = 20;
              filterBlur = 'blur(2px)';
            } else if (isNearBottom) {
              // BOTTOM CARD: Shifted down-left along track
              x = -18;
              y = 105;
              z = shouldReduceMotion ? 0 : -30;
              scale = 0.82;
              opacity = 0.65;
              zIndex = 20;
              filterBlur = 'blur(2px)';
            } else if (isFarTop) {
              // FAR TOP CARD
              x = 32;
              y = -180;
              z = shouldReduceMotion ? 0 : -70;
              scale = 0.68;
              opacity = 0.25;
              zIndex = 10;
              filterBlur = 'blur(4.5px)';
            } else if (isFarBottom) {
              // FAR BOTTOM CARD
              x = -32;
              y = 180;
              z = shouldReduceMotion ? 0 : -70;
              scale = 0.68;
              opacity = 0.25;
              zIndex = 10;
              filterBlur = 'blur(4.5px)';
            } else {
              // HIDDEN (OFF-STAGE) CARD
              x = 40;
              y = -220;
              z = shouldReduceMotion ? 0 : -100;
              scale = 0.5;
              opacity = 0;
              zIndex = 0;
              filterBlur = 'blur(6px)';
            }

            return (
              <motion.div
                key={review.id}
                className={`absolute w-full max-w-[255px] xs:max-w-[285px] sm:max-w-[360px] md:max-w-[420px] xl:max-w-[470px] px-1 sm:px-0 cursor-pointer ${
                  isHidden ? 'pointer-events-none' : ''
                }`}
                animate={{
                  x,
                  y,
                  z,
                  scale,
                  opacity,
                  zIndex,
                  filter: shouldReduceMotion ? 'none' : filterBlur,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0.3 : 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => {
                  if (isHidden) return;
                  if (!isActive) {
                    setCurrentIndex(index);
                  } else {
                    window.open(review.googleReviewUrl, '_blank', 'noopener,noreferrer');
                  }
                }}
                role="group"
                aria-label={`Customer review by ${review.name}`}
              >
                {/* Real Google Review Card with Expanded Padding & Crisp Contrast */}
                <motion.div
                  style={{
                    rotateX: isActive ? dynamicTiltX : 0,
                    rotateY: isActive ? dynamicTiltY : 0,
                  }}
                  className={`relative rounded-xl sm:rounded-2xl transition-all duration-300 overflow-hidden bg-white text-gray-900 ${
                    isActive
                      ? 'border border-gray-200/90 shadow-[0_18px_40px_rgba(0,0,0,0.30)] p-4 sm:p-5 ring-1 ring-black/5'
                      : 'border border-gray-100 shadow-[0_8px_20px_rgba(0,0,0,0.18)] p-3 sm:p-3.5 hover:border-gray-300'
                  }`}
                >
                  {/* Card Header: Avatar, Name, Designation, Google G Logo */}
                  <div className="flex items-start justify-between gap-2.5 mb-2 sm:mb-2.5">
                    <div className="flex items-center gap-2.5">
                      {review.avatarImage ? (
                        <img
                          src={review.avatarImage}
                          alt={review.name}
                          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-gray-200 shadow-xs shrink-0"
                          loading="lazy"
                        />
                      ) : (
                        <div
                          className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full ${review.avatarBg} text-white font-heading font-black text-xs sm:text-sm flex items-center justify-center shadow-xs shrink-0`}
                        >
                          {review.initial}
                        </div>
                      )}

                      <div>
                        <h3 className="text-xs sm:text-sm md:text-[15px] font-heading font-bold text-gray-900 leading-tight">
                          {review.name}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-gray-500 font-medium leading-tight mt-0.5">
                          {review.role}
                        </p>
                      </div>
                    </div>

                    <div
                      className="p-1.5 rounded-full bg-gray-50 border border-gray-100 shadow-2xs shrink-0 flex items-center justify-center"
                      title="Verified Google Review"
                    >
                      <GoogleIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>

                  {/* Stars, Rating, and Verified Client Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2 sm:mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <GoogleStars />
                      <span className="text-[11px] sm:text-xs font-bold text-gray-800">
                        {review.rating.toFixed(1)}
                      </span>
                    </div>

                    {review.badge && (isActive || isNearTop || isNearBottom) && (
                      <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-[#137333] bg-[#E6F4EA] border border-[#CEEAD6] px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-2.5 h-2.5 text-[#137333] shrink-0" />
                        {review.badge}
                      </span>
                    )}
                  </div>

                  {/* Testimonial Quote */}
                  <blockquote className="text-xs sm:text-[13.5px] md:text-sm text-gray-700 font-normal leading-relaxed m-0 p-0">
                    <p className={isActive ? 'line-clamp-4' : 'line-clamp-2'}>
                      "{review.text}"
                    </p>
                  </blockquote>

                  {/* Active Card Footer: Integrated Slider Controls & Google Link */}
                  {isActive && (
                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-gray-100 text-xs">
                      {/* Integrated Minimalist Slider Navigation ( < > ) */}
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePrev();
                          }}
                          className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                          aria-label="Previous review slide"
                        >
                          <ChevronLeft className="w-3 h-3" />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleNext();
                          }}
                          className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-all cursor-pointer active:scale-90"
                          aria-label="Next review slide"
                        >
                          <ChevronRight className="w-3 h-3" />
                        </button>

                        {/* Slider Progress Dots */}
                        <div className="flex items-center gap-1 ml-1" aria-hidden="true">
                          {activeReviews.map((_, dotIdx) => (
                            <button
                              key={dotIdx}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentIndex(dotIdx);
                              }}
                              className={`h-1 rounded-full transition-all duration-300 ${
                                dotIdx === currentIndex
                                  ? 'w-3 bg-[#1a73e8]'
                                  : 'w-1 bg-gray-200 hover:bg-gray-400'
                              }`}
                              aria-label={`Slide to review ${dotIdx + 1}`}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Official Google Blue Link */}
                      <a
                        href={review.googleReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1a73e8] hover:text-[#174ea6] hover:underline transition-colors shrink-0"
                        aria-label={`Read ${review.name}'s verified review on Google`}
                      >
                        <span>Read on Google</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
    </>
  );
};

export default Cinematic3DReviews;