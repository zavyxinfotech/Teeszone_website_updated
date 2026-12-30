import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export interface ParallaxImageProps {
  src: string;
  alt: string;
  offset?: number;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
}

export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  offset = 32,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        style={shouldReduceMotion ? undefined : { y, scale: 1.08 }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
};
