import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FAQ3DIllustrationProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export function FAQ3DIllustration({ sectionRef }: FAQ3DIllustrationProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const blueBubbleRef = useRef<HTMLDivElement>(null);
  const yellowBubbleRef = useRef<HTMLDivElement>(null);
  const booksRef = useRef<HTMLDivElement>(null);
  const sparklesRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const triggerEl = sectionRef.current ?? stageRef.current;
    if (!triggerEl || !stageRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 85%',
          end: 'bottom 20%',
          scrub: 1.15,
        },
      });

      tl.fromTo(
        stageRef.current,
        { rotateY: -14, rotateX: 7, y: 12 },
        { rotateY: 10, rotateX: -4, y: -8, ease: 'none' },
        0
      );

      if (blueBubbleRef.current) {
        tl.fromTo(
          blueBubbleRef.current,
          { rotateY: -20, rotateX: 6, y: 10 },
          { rotateY: 14, rotateX: -4, y: -10, ease: 'none' },
          0
        );
      }

      if (yellowBubbleRef.current) {
        tl.fromTo(
          yellowBubbleRef.current,
          { rotateY: 18, rotateX: -6, x: 10, y: 14 },
          { rotateY: -12, rotateX: 5, x: -6, y: -8, ease: 'none' },
          0.08
        );
      }

      if (booksRef.current) {
        tl.fromTo(
          booksRef.current,
          { rotateY: -10, y: 14 },
          { rotateY: 8, y: -6, ease: 'none' },
          0.04
        );
      }

      if (sparklesRef.current) {
        tl.fromTo(
          sparklesRef.current,
          { rotate: -10, scale: 0.9 },
          { rotate: 12, scale: 1.06, ease: 'none' },
          0
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [sectionRef]);

  return (
    <div
      className="relative mx-auto flex w-full max-w-[230px] items-center justify-center py-2 select-none sm:max-w-[270px] lg:max-w-[330px]"
      style={{ perspective: '1200px' }}
      aria-hidden="true"
    >
      {/* Soft warm cream circular ambient backdrop */}
      <div className="pointer-events-none absolute inset-4 rounded-full bg-[#FDF2F4]/90 blur-[2px]" />

      {/* 3D Preserve-3D Stage */}
      <div
        ref={stageRef}
        className="relative h-[220px] w-full sm:h-[260px] lg:h-[310px]"
        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      >
        {/* Top-left Golden Sparkle Ticks */}
        <svg
          ref={sparklesRef}
          viewBox="0 0 36 32"
          fill="none"
          className="pointer-events-none absolute left-3 top-2 z-30 h-7 w-8 sm:left-4 sm:top-3 lg:left-5 lg:top-4"
          style={{ transform: 'translateZ(48px)' }}
        >
          <path
            d="M 6 22 L 10 8 M 16 25 L 27 14 M 20 29 L 32 27"
            stroke="#C9A227"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        {/* Burgundy 3D Question-Mark Speech Bubble */}
        <div
          ref={blueBubbleRef}
          className="absolute left-[10%] top-[8%] z-10 w-[58%]"
          style={{ transform: 'translateZ(32px)', transformStyle: 'preserve-3d' }}
        >
          <svg
            viewBox="0 0 200 175"
            fill="none"
            className="h-auto w-full drop-shadow-[0_18px_28px_rgba(128,0,32,0.28)]"
          >
            <defs>
              <linearGradient id="faq-blue-bubble" x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor="#A41535" />
                <stop offset="50%" stopColor="#800020" />
                <stop offset="100%" stopColor="#59061A" />
              </linearGradient>
            </defs>
            {/* 3D depth rim */}
            <path
              d="M 24 72 C 24 34, 58 10, 104 10 C 150 10, 184 34, 184 72 C 184 110, 150 134, 104 134 C 88 134, 73 131, 60 125 L 36 150 L 42 117 C 30 105, 24 89, 24 72 Z"
              fill="#34010C"
              transform="translate(0, 7)"
            />
            {/* Main bubble */}
            <path
              d="M 24 72 C 24 34, 58 10, 104 10 C 150 10, 184 34, 184 72 C 184 110, 150 134, 104 134 C 88 134, 73 131, 60 125 L 36 150 L 42 117 C 30 105, 24 89, 24 72 Z"
              fill="url(#faq-blue-bubble)"
            />
            {/* Glossy top highlight */}
            <ellipse cx="98" cy="28" rx="46" ry="10" fill="#FFFFFF" opacity="0.2" />
            {/* White 3D Question Mark */}
            <path
              d="M 86 53 C 86 41, 95 35, 105 35 C 116 35, 123 41, 123 50 C 123 59, 115 62, 108 67 C 104 70, 103 73, 103 78"
              stroke="#FFFFFF"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="103" cy="98" r="7" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Golden 3D Conversation Bubble */}
        <div
          ref={yellowBubbleRef}
          className="absolute right-[6%] top-[34%] z-20 w-[44%]"
          style={{ transform: 'translateZ(56px)', transformStyle: 'preserve-3d' }}
        >
          <svg
            viewBox="0 0 160 140"
            fill="none"
            className="h-auto w-full drop-shadow-[0_16px_24px_rgba(201,162,39,0.28)]"
          >
            <defs>
              <linearGradient id="faq-yellow-bubble" x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor="#EDD172" />
                <stop offset="55%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#A68218" />
              </linearGradient>
            </defs>
            {/* 3D depth rim */}
            <path
              d="M 16 58 C 16 28, 44 10, 80 10 C 116 10, 144 28, 144 58 C 144 88, 116 106, 80 106 C 95 106, 110 102, 120 96 L 136 122 L 106 104 C 98 106, 89 106, 80 106 C 44 106, 16 88, 16 58 Z"
              fill="#856510"
              transform="translate(0, 6)"
            />
            {/* Main golden bubble */}
            <path
              d="M 16 58 C 16 28, 44 10, 80 10 C 116 10, 144 28, 144 58 C 144 73, 136 86, 124 95 L 136 122 L 105 103 C 97 105, 89 106, 80 106 C 44 106, 16 88, 16 58 Z"
              fill="url(#faq-yellow-bubble)"
            />
            <ellipse cx="78" cy="24" rx="34" ry="7" fill="#FFFFFF" opacity="0.28" />
            {/* Three white conversation dots */}
            <circle cx="54" cy="58" r="6.5" fill="#FFFFFF" />
            <circle cx="80" cy="58" r="6.5" fill="#FFFFFF" />
            <circle cx="106" cy="58" r="6.5" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Stacked Burgundy 3D Books with Golden Bookmark */}
        <div
          ref={booksRef}
          className="absolute bottom-[4%] left-[4%] z-20 w-[48%]"
          style={{ transform: 'translateZ(42px)', transformStyle: 'preserve-3d' }}
        >
          <svg
            viewBox="0 0 180 110"
            fill="none"
            className="h-auto w-full drop-shadow-[0_14px_20px_rgba(52,1,12,0.22)]"
          >
            {/* Bottom Book */}
            <path d="M 14 58 L 118 52 L 166 72 L 62 82 Z" fill="#59061A" />
            <path d="M 14 58 L 14 82 L 62 100 L 62 82 Z" fill="#800020" />
            <path d="M 62 82 L 166 72 L 166 90 L 62 100 Z" fill="#FFF7ED" />
            <path d="M 62 96 L 166 86 L 166 92 L 62 102 Z" fill="#4A0012" />
            {/* Golden Bookmark Ribbon */}
            <path d="M 118 76 L 132 75 L 132 105 L 125 99 L 118 106 Z" fill="#D4AF37" />

            {/* Top Book */}
            <path d="M 22 32 L 116 26 L 158 42 L 64 50 Z" fill="#A41535" />
            <path d="M 22 32 L 22 50 L 64 66 L 64 50 Z" fill="#800020" />
            <path d="M 64 50 L 158 42 L 158 58 L 64 66 Z" fill="#FFFFFF" />
            <path d="M 64 62 L 158 54 L 158 59 L 64 67 Z" fill="#6B021C" />
          </svg>
        </div>
      </div>
    </div>
  );
}
