const preloadedImages = new Set<string>();
const preloadedVideos = new Set<string>();
const prefetchedRoutes = new Set<string>();

const ABOUT_HERO_IMAGES = [
  '/assets/images/about/event-partnership-stage.webp',
  '/assets/images/about/bni-team-award.webp',
  '/assets/images/about/about-hero-team-quartet.webp',
  '/assets/images/about/bni-proud-member-logo.webp',
];

const PRODUCTS_HERO_VIDEO = '/assets/videos/products-hero-bg.mp4';

const ROUTE_IMPORTERS: Record<string, () => Promise<unknown>> = {
  '/': () => import('@/pages/Home/Home'),
  '/about': () => import('@/pages/About/About'),
  '/products': () => import('@/pages/Products/Products'),
  '/gallery': () => import('@/pages/Gallery/Gallery'),
  '/contact': () => import('@/pages/Contact/Contact'),
};

export function preloadImage(src: string): void {
  if (typeof window === 'undefined' || !src || preloadedImages.has(src)) return;
  preloadedImages.add(src);
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
}

export function preloadVideo(src: string): void {
  if (typeof window === 'undefined' || !src || preloadedVideos.has(src)) return;
  preloadedVideos.add(src);

  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'video';
  link.href = src;
  document.head.appendChild(link);
}

export function prefetchRouteResources(path: string): void {
  if (typeof window === 'undefined') return;

  const importer = ROUTE_IMPORTERS[path];
  if (importer && !prefetchedRoutes.has(path)) {
    prefetchedRoutes.add(path);
    importer().catch(() => {
      prefetchedRoutes.delete(path);
    });
  }

  if (path === '/about') {
    ABOUT_HERO_IMAGES.forEach(preloadImage);
  } else if (path === '/products') {
    preloadVideo(PRODUCTS_HERO_VIDEO);
  }
}

export function scheduleIdleMediaPrefetch(): () => void {
  if (typeof window === 'undefined') return () => {};

  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return () => {};

  const run = () => {
    prefetchRouteResources('/about');
    prefetchRouteResources('/products');
  };

  const ric = window.requestIdleCallback;
  if (typeof ric === 'function') {
    const id = ric(run, { timeout: 2500 });
    return () => window.cancelIdleCallback(id);
  }

  const timer = window.setTimeout(run, 1200);
  return () => window.clearTimeout(timer);
}
