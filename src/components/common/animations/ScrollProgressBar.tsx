import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export interface ScrollProgressBarProps {
  className?: string;
}

export const ScrollProgressBar: React.FC<ScrollProgressBarProps> = ({ className = '' }) => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#80011F] via-burgundy-500 to-burgundy-600 origin-left z-50 pointer-events-none ${className}`}
      style={{ scaleX }}
    />
  );
};
