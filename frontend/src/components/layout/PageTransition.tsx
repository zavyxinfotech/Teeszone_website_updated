import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { pageTransition } from '@/lib/animations';

interface PageTransitionProps {
  children: React.ReactNode;
}

const SCROLL_STORAGE_PREFIX = 'teeszone_scroll:';
const scrollPositions = new Map<string, number>();

function getSavedScroll(key: string): number | null {
  if (scrollPositions.has(key)) {
    return scrollPositions.get(key) ?? null;
  }
  try {
    const raw = sessionStorage.getItem(`${SCROLL_STORAGE_PREFIX}${key}`);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) {
        scrollPositions.set(key, parsed);
        return parsed;
      }
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return null;
}

function saveScroll(key: string, y: number): void {
  scrollPositions.set(key, y);
  try {
    sessionStorage.setItem(`${SCROLL_STORAGE_PREFIX}${key}`, String(y));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const { pathname, search, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const shouldReduceMotion = useReducedMotion();
  const activeKeyRef = useRef<string>(key);

  // Disable native browser scroll restoration so it does not fight SPA transitions
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Track scroll position for the active history entry
  useEffect(() => {
    activeKeyRef.current = key;
    let rafId = 0;

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        saveScroll(activeKeyRef.current, window.scrollY);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      saveScroll(key, window.scrollY);
      window.removeEventListener('scroll', onScroll);
    };
  }, [key]);

  // Restore scroll position on POP (browser back/forward) or scroll to top on PUSH/REPLACE
  useLayoutEffect(() => {
    // Always open Gallery at the Hero Section unless a specific anchor hash is requested
    if (pathname === '/gallery' && !hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    if (navigationType === 'POP') {
      const savedY = getSavedScroll(key);
      if (savedY === null) return;

      const applyScroll = () => {
        window.scrollTo({ top: savedY, left: 0, behavior: 'instant' as ScrollBehavior });
      };

      applyScroll();

      // Re-apply briefly if lazy-loaded content expands document height after initial paint
      let cancelled = false;
      const cancelOnUserInput = () => {
        cancelled = true;
      };
      window.addEventListener('wheel', cancelOnUserInput, { passive: true, once: true });
      window.addEventListener('touchstart', cancelOnUserInput, { passive: true, once: true });

      const resizeObserver = new ResizeObserver(() => {
        if (cancelled) return;
        if (document.documentElement.scrollHeight >= savedY + window.innerHeight * 0.5) {
          applyScroll();
        }
      });
      resizeObserver.observe(document.body);

      const timeoutId = window.setTimeout(() => {
        resizeObserver.disconnect();
        window.removeEventListener('wheel', cancelOnUserInput);
        window.removeEventListener('touchstart', cancelOnUserInput);
      }, 900);

      return () => {
        cancelled = true;
        window.clearTimeout(timeoutId);
        resizeObserver.disconnect();
        window.removeEventListener('wheel', cancelOnUserInput);
        window.removeEventListener('touchstart', cancelOnUserInput);
      };
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, search, hash, key, navigationType]);

  if (shouldReduceMotion) {
    return <div className="min-h-screen">{children}</div>;
  }

  return (
    <motion.div
      key={pathname}
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen"
    >
      {children}
    </motion.div>
  );
};
