import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ClipboardList } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FloatingEnquiryButton() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [isExpanded, setIsExpanded] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);
  const collapseTimerRef = useRef<number | null>(null);
  const cycleTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (collapseTimerRef.current !== null) {
      window.clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = null;
    }
    if (cycleTimerRef.current !== null) {
      window.clearInterval(cycleTimerRef.current);
      cycleTimerRef.current = null;
    }
  };

  const scheduleCollapse = (delayMs = 3200) => {
    if (collapseTimerRef.current !== null) {
      window.clearTimeout(collapseTimerRef.current);
    }
    collapseTimerRef.current = window.setTimeout(() => {
      setIsExpanded(false);
      collapseTimerRef.current = null;
    }, delayMs);
  };

  useEffect(() => {
    if (shouldReduceMotion) {
      setIsExpanded(false);
      return;
    }
    if (isInteracting) {
      clearTimers();
      return;
    }

    // Initial slide-open -> brief hold -> slide-closed
    setIsExpanded(true);
    scheduleCollapse(3200);

    // Periodically repeat slide-open -> hold -> slide-closed
    cycleTimerRef.current = window.setInterval(() => {
      setIsExpanded(true);
      scheduleCollapse(3200);
    }, 9500);

    return clearTimers;
  }, [isInteracting, shouldReduceMotion]);

  const handleReveal = () => {
    setIsInteracting(true);
    clearTimers();
    setIsExpanded(true);
  };

  const handleLeave = () => {
    setIsInteracting(false);
    scheduleCollapse(1600);
  };

  const handleClick = () => {
    handleReveal();
    navigate('/school-uniform-enquiry');
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onMouseEnter={handleReveal}
      onMouseLeave={handleLeave}
      onFocus={handleReveal}
      onBlur={handleLeave}
      onTouchStart={handleReveal}
      aria-label="Enquiry Now"
      className="fixed bottom-[88px] right-0 z-40 flex items-center rounded-l-full border border-r-0 border-[#E2C799]/60 bg-[#800020] py-2.5 pl-3.5 pr-3 text-[#FFFDF9] shadow-[0_6px_20px_rgba(89,6,26,0.32)] transition-all duration-300 ease-out hover:bg-[#6B021C] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C799] sm:bottom-[96px] cursor-pointer"
    >
      <ClipboardList className="h-4.5 w-4.5 shrink-0 stroke-[1.9] text-[#FBF2D8]" aria-hidden="true" />
      <span
        className={cn(
          'overflow-hidden whitespace-nowrap font-heading text-[12.5px] font-semibold tracking-wide transition-all duration-300 ease-out',
          isExpanded ? 'ml-2 max-w-[110px] opacity-100' : 'ml-0 max-w-0 opacity-0'
        )}
      >
        Enquiry Now
      </span>
    </button>
  );
}
