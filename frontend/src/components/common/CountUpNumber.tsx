import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface CountUpNumberProps {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  once?: boolean;
  className?: string;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  end,
  prefix = '',
  suffix = '',
  duration = 1600,
  once = true,
  className,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();
  const [value, setValue] = useState<number>(() => (shouldReduceMotion ? end : 0));
  const startedRef = useRef(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setValue(end);
      return;
    }
    if (!isInView) {
      if (!once) {
        startedRef.current = false;
        setValue(0);
      }
      return;
    }
    if (startedRef.current) return;
    startedRef.current = true;

    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(Math.floor(eased * end));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setValue(end);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, end, duration, shouldReduceMotion]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
};
