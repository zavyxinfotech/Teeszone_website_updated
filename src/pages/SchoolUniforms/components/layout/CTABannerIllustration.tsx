import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CTABannerIllustrationProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export function CTABannerIllustration({ sectionRef }: CTABannerIllustrationProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const triggerEl = sectionRef.current ?? stageRef.current;
    if (!triggerEl || !stageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { rotateY: -16, rotateX: 6, y: 14, opacity: 0.85 },
        {
          rotateY: 6,
          rotateX: -3,
          y: -6,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top 90%',
            end: 'bottom 20%',
            scrub: 1.1,
          },
        }
      );
    }, stageRef);

    return () => ctx.revert();
  }, [sectionRef]);

  return (
    <div
      className="relative mx-auto w-full max-w-[205px] select-none sm:max-w-[225px] lg:max-w-full"
      style={{ perspective: '1000px' }}
      aria-hidden="true"
    >
      <div
        ref={stageRef}
        className="animate-float-slow"
        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      >
        <svg
          viewBox="0 0 260 220"
          fill="none"
          className="h-auto w-full overflow-visible drop-shadow-[0_18px_28px_rgba(3,10,30,0.48)]"
        >
          <defs>
            <linearGradient id="cta-polo-body" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#FFF7ED" />
              <stop offset="100%" stopColor="#F5E5D7" />
            </linearGradient>
            <linearGradient id="cta-polo-collar" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#800020" />
              <stop offset="100%" stopColor="#4A0012" />
            </linearGradient>
            <linearGradient id="cta-tape-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F2D77D" />
              <stop offset="55%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#A68218" />
            </linearGradient>
          </defs>

          {/* Golden sparkle ticks top-left */}
          <path
            d="M 46 34 L 51 20 M 57 40 L 69 30 M 60 48 L 73 46"
            stroke="#D4AF37"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Ground ambient shadow */}
          <ellipse cx="132" cy="198" rx="98" ry="14" fill="#240008" opacity="0.55" />

          {/* Cream/White school uniform polo shirt */}
          <g>
            {/* Left Sleeve */}
            <path d="M 86 44 L 58 84 L 84 98 L 96 74 Z" fill="#FFFDF9" />
            <path d="M 58 84 L 84 98 L 80 103 L 54 89 Z" fill="#800020" />
            {/* Right Sleeve */}
            <path d="M 182 44 L 210 84 L 184 98 L 172 74 Z" fill="#FFF7ED" />
            <path d="M 210 84 L 184 98 L 188 103 L 214 89 Z" fill="#800020" />
            {/* Torso */}
            <path
              d="M 86 44 C 94 36, 112 32, 134 32 C 156 32, 174 36, 182 44 L 176 164 C 176 170, 158 174, 134 174 C 110 174, 92 170, 92 164 Z"
              fill="url(#cta-polo-body)"
            />
            {/* Collar */}
            <path d="M 112 32 L 134 56 L 156 32 C 148 28, 120 28, 112 32 Z" fill="#4A0012" />
            <path d="M 108 34 L 128 60 L 134 48 L 118 30 Z" fill="url(#cta-polo-collar)" />
            <path d="M 160 34 L 140 60 L 134 48 L 150 30 Z" fill="url(#cta-polo-collar)" />
            <rect x="130" y="52" width="8" height="28" rx="3" fill="#F8E8EB" />
            <circle cx="134" cy="62" r="2" fill="#800020" />
            <circle cx="134" cy="72" r="2" fill="#800020" />

            {/* Golden school shield crest */}
            <g transform="translate(148, 70)">
              <path
                d="M 0 0 L 18 0 L 18 12 C 18 18, 9 23, 9 23 C 9 23, 0 18, 0 12 Z"
                fill="#59061A"
              />
              <path
                d="M 2.5 2.5 L 15.5 2.5 L 15.5 11.5 C 15.5 16, 9 20, 9 20 C 9 20, 2.5 16, 2.5 11.5 Z"
                fill="#D4AF37"
              />
            </g>
          </g>

          {/* Stack of folded cream and burgundy apparel (bottom-left) */}
          <g>
            {/* Bottom folded cream */}
            <rect x="20" y="164" width="104" height="20" rx="8" fill="#FFF7ED" />
            <rect x="20" y="176" width="104" height="8" rx="4" fill="#6B021C" />
            {/* Middle folded white/burgundy */}
            <rect x="24" y="144" width="98" height="20" rx="8" fill="#FFFFFF" />
            <rect x="24" y="156" width="98" height="8" rx="4" fill="#800020" />
            {/* Top folded burgundy */}
            <rect x="28" y="124" width="92" height="20" rx="8" fill="#A41535" />
            <rect x="28" y="136" width="92" height="8" rx="4" fill="#59061A" />
          </g>

          {/* Coiled golden measuring tape (front-right) */}
          <g className="animate-float-tape">
            <path
              d="M 152 178 C 134 181, 124 186, 128 190 C 132 194, 158 193, 174 189 Z"
              fill="#C9A227"
            />
            <path
              d="M 152 162 L 152 178 C 152 185, 166 190, 183 190 C 200 190, 214 185, 214 178 L 214 162 Z"
              fill="url(#cta-tape-gold)"
            />
            <ellipse cx="183" cy="162" rx="31" ry="10" fill="#F2D77D" />
            <ellipse cx="183" cy="162" rx="18" ry="5.5" fill="#4A0012" opacity="0.88" />
            <path
              d="M 162 174 L 162 180 M 170 176 L 170 182 M 178 177 L 178 183 M 186 177 L 186 183 M 194 176 L 194 182 M 202 174 L 202 180"
              stroke="#4A0012"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
