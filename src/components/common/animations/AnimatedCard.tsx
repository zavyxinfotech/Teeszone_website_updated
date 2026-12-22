import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface AnimatedCardProps {
  children: React.ReactNode;
  delay?: number;
  once?: boolean;
  hoverLift?: boolean;
  className?: string;
  onClick?: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  children,
  delay = 0,
  once = false,
  hoverLift = true,
  className = '',
  onClick,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} onClick={onClick}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      whileHover={hoverLift ? { y: -4, transition: { duration: 0.25, ease: EASE_OUT_EXPO } } : undefined}
      onClick={onClick}
      className={`transition-shadow duration-300 ${hoverLift ? 'hover:shadow-[0_14px_32px_rgba(128,1,31,0.1)]' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
};
