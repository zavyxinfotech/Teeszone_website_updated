import { useCallback } from 'react';

export function useScrollToSection() {
  return useCallback((targetId: string, focusSelector?: string) => {
    const cleanId = targetId.replace(/^#/, '');
    const element = document.getElementById(cleanId);
    if (!element) return;

    element.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (focusSelector) {
      window.setTimeout(() => {
        const focusEl = element.querySelector<HTMLElement>(focusSelector);
        focusEl?.focus({ preventScroll: true });
      }, 450);
    }
  }, []);
}
