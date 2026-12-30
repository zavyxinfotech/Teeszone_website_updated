export function trackEvent(eventName: string, params?: Record<string, string | number>): void {
  const analyticsId = import.meta.env.VITE_ANALYTICS_ID;
  if (!analyticsId) return;

  if (typeof window !== 'undefined' && 'gtag' in window) {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.('event', eventName, params);
  }
}
