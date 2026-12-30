import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface ImageRevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'left' | 'right' | 'center';
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
  hoverZoom?: boolean;
  className?: string;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ImageReveal: React.FC<ImageRevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.75,
  once = false,
  amount = 0.15,
  hoverZoom = true,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialClip = (() => {
    switch (direction) {
      case 'left':
        return 'inset(0 100% 0 0)';
      case 'right':
        return 'inset(0 0 0 100%)';
      case 'center':
        return 'inset(8% 8% 8% 8%)';
      case 'up':
      default:
        return 'inset(12% 0 0 0)';
    }
  })();

  return (
    <motion.div
      initial={{ opacity: 0, clipPath: initialClip, scale: 1.04 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={`overflow-hidden ${hoverZoom ? 'group' : ''} ${className}`}
    >
      <div
        className={
          hoverZoom
            ? 'w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]'
            : 'w-full h-full'
        }
      >
        {children}
      </div>
    </motion.div>
  );
};
