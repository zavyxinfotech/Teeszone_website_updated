import React, { useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Award, Calendar, Flame, Megaphone, Shield, Trophy } from 'lucide-react';

interface BrandingTechniqueItem {
  name: string;
  description: string;
}

interface ShowcaseProps {
  badge: string;
  heading: string;
  subtitle: string;
  techniques: BrandingTechniqueItem[];
}

/* ============================================================================
   SECTION 1 (IMAGE 9): SPORTSWEAR & ATHLEISURE
   Style: 3D Rotating Perspective Showcase (rotateY + translateZ + center prominence)
   ============================================================================ */
const SPORTS_ICONS = [Flame, Trophy, Shield] as const;

const SportsRotatingCard: React.FC<{
  item: BrandingTechniqueItem;
  index: number;
  shouldReduceMotion: boolean;
}> = ({ item, index, shouldReduceMotion }) => {
  const Icon = SPORTS_ICONS[index % SPORTS_ICONS.length];
  const isCenter = index === 1;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 220, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const initialRotateY = index === 0 ? -24 : index === 2 ? 24 : 0;
  const initialZ = index === 1 ? -90 : -50;
  const shapeClass =
    index === 0
      ? 'rounded-[28px] rounded-tr-[56px]'
      : index === 1
        ? 'rounded-[34px]'
        : 'rounded-[28px] rounded-tl-[56px]';

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, rotateY: initialRotateY, z: initialZ, y: 28, scale: 0.94 }
      }
      whileInView={{
        opacity: 1,
        rotateY: 0,
        z: isCenter ? 18 : 0,
        y: isCenter ? -10 : 0,
        scale: isCenter ? 1.03 : 1,
      }}
      viewport={{ once: false, amount: 0.22 }}
      transition={{ duration: 0.68, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
      className={isCenter ? 'lg:z-20' : 'lg:z-10'}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
        style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`group relative overflow-hidden ${shapeClass} p-6 sm:p-7 border transition-colors duration-300 ${
          isCenter
            ? 'bg-gradient-to-br from-[#FFFDF9] via-white to-[#FDF2F4] border-[#800020]/30 shadow-[0_22px_46px_-14px_rgba(128,0,32,0.22)] hover:border-[#800020]'
            : 'bg-white/95 border-[#E8D8DC] shadow-[0_14px_30px_-12px_rgba(27,42,74,0.14)] hover:border-[#800020]/70 hover:shadow-[0_22px_42px_-12px_rgba(128,0,32,0.2)]'
        }`}
      >
        <div className="w-12 h-12 rounded-2xl bg-[#FDF2F4] text-[#800020] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
          <Icon className="w-6 h-6 stroke-[1.8]" />
        </div>
        <h3 className="font-heading font-bold text-lg text-[#1B2A4A] group-hover:text-[#800020] transition-colors">
          {item.name}
        </h3>
        <p className="text-sm text-[#475569] mt-2 leading-relaxed">{item.description}</p>
      </motion.div>
    </motion.div>
  );
};

export const SportswearRotating3DShowcase: React.FC<ShowcaseProps> = ({
  badge,
  heading,
  subtitle,
  techniques,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <div className="space-y-10" style={{ perspective: '1200px' }}>
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-3xl mx-auto space-y-2.5"
      >
        <span className="inline-block text-xs font-heading font-bold uppercase tracking-widest text-[#800020] bg-[#FDF2F4] px-3.5 py-1 rounded-full">
          {badge}
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#1B2A4A]">
          {heading}
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed">{subtitle}</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center">
        {techniques.map((item, idx) => (
          <SportsRotatingCard
            key={item.name}
            item={item}
            index={idx}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   SECTION 2 (IMAGE 8): EVENT & PROMOTIONAL APPAREL
   Style: Cinematic Floating Depth Cards (different from Rotating Perspective!)
   ============================================================================ */
const EVENT_ICONS = [Award, Megaphone, Calendar] as const;

export const EventFloatingDepthShowcase: React.FC<ShowcaseProps> = ({
  badge,
  heading,
  subtitle,
  techniques,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="space-y-10" style={{ perspective: '1300px' }}>
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-3xl mx-auto space-y-2.5"
      >
        <span className="inline-block text-xs font-heading font-bold uppercase tracking-widest text-[#800020] bg-[#FDF2F4] px-3.5 py-1 rounded-full">
          {badge}
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#1B2A4A]">
          {heading}
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed">{subtitle}</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
        {techniques.map((item, idx) => {
          const Icon = EVENT_ICONS[idx % EVENT_ICONS.length];
          const isHovered = hoveredIdx === idx;
          const otherHovered = hoveredIdx !== null && hoveredIdx !== idx;

          const initialPose =
            idx === 0
              ? { opacity: 0, x: -36, rotateZ: -3, z: -60 }
              : idx === 1
                ? { opacity: 0, y: 34, scale: 0.88, z: -80 }
                : { opacity: 0, x: 36, rotateZ: 3, z: -60 };

          const shapeClass =
            idx === 0
              ? 'rounded-tl-[44px] rounded-tr-2xl rounded-br-[36px] rounded-bl-2xl'
              : idx === 1
                ? 'rounded-3xl'
                : 'rounded-tr-[44px] rounded-tl-2xl rounded-bl-[36px] rounded-br-2xl';

          return (
            <motion.div
              key={item.name}
              initial={shouldReduceMotion ? { opacity: 1 } : initialPose}
              whileInView={{
                opacity: otherHovered ? 0.82 : 1,
                x: 0,
                y: isHovered ? -8 : 0,
                rotateZ: 0,
                scale: isHovered ? 1.035 : otherHovered ? 0.965 : 1,
                z: isHovered ? 35 : otherHovered ? -30 : 0,
              }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.58, delay: hoveredIdx === null ? idx * 0.13 : 0, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              style={{ transformStyle: 'preserve-3d' }}
              className={`group relative ${shapeClass} p-6 sm:p-7 bg-white border transition-all duration-300 flex flex-col justify-between ${
                isHovered
                  ? 'border-[#800020] shadow-[0_24px_48px_-14px_rgba(128,0,32,0.24)]'
                  : 'border-[#EBDDE0] shadow-[0_12px_28px_-12px_rgba(27,42,74,0.12)]'
              }`}
            >
              <div>
                <motion.div
                  animate={isHovered && !shouldReduceMotion ? { y: [-2, -5, -2] } : { y: 0 }}
                  transition={{ duration: 1.6, repeat: isHovered ? Infinity : 0, ease: 'easeInOut' }}
                  className="w-12 h-12 rounded-full bg-[#FAF6F4] border border-[#800020]/20 text-[#800020] flex items-center justify-center mb-4"
                >
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </motion.div>
                <h3 className="font-heading font-bold text-lg text-[#1B2A4A] group-hover:text-[#800020] transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
