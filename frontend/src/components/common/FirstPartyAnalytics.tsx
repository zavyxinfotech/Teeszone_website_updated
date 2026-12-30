import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

function getSessionToken(): string {
  try {
    const key = 'tz_analytics_sess';
    const existing = window.sessionStorage.getItem(key);
    if (existing) return existing;
    const token =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `tz-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(key, token);
    return token;
  } catch {
    return `tz-${Date.now()}`;
  }
}

function getDeviceCategory(): 'desktop' | 'tablet' | 'mobile' {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < 768) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

export const FirstPartyAnalytics: React.FC = () => {
  const { pathname } = useLocation();
  const sessionStartRef = useRef<number>(Date.now());

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    const sessionToken = getSessionToken();
    const durationSeconds = Math.max(0, Math.round((Date.now() - sessionStartRef.current) / 1000));

    fetch('/api/analytics/track.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventType: 'pageview',
        sessionToken,
        pagePath: pathname || '/',
        deviceCategory: getDeviceCategory(),
        durationSeconds,
      }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    const sendHeartbeat = () => {
      const sessionToken = getSessionToken();
      const durationSeconds = Math.max(0, Math.round((Date.now() - sessionStartRef.current) / 1000));
      fetch('/api/analytics/track.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventType: 'heartbeat',
          sessionToken,
          pagePath: pathname || '/',
          deviceCategory: getDeviceCategory(),
          durationSeconds,
        }),
        keepalive: true,
      }).catch(() => {});
    };

    const timer = window.setInterval(sendHeartbeat, 30000);
    const onVis = () => {
      if (document.visibilityState === 'hidden') sendHeartbeat();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [pathname]);

  return null;
};
