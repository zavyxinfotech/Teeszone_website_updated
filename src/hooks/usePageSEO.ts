import { useEffect } from 'react';
import { useCmsContent } from './useCmsContent';

export interface PageSEOConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  pageKey?: string;
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

const CANONICAL_ORIGIN = 'https://www.teeszone.in';
const DEFAULT_OG_IMAGE = `${CANONICAL_ORIGIN}/assets/logo/teeszone-logo.webp`;

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string): void {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function inferPageKey(canonicalPath: string): string {
  const clean = canonicalPath.replace(/^\/+|\/+$/g, '');
  if (!clean) return 'home';
  if (clean === 'about') return 'about';
  if (clean === 'products') return 'products';
  if (clean === 'gallery') return 'gallery';
  if (clean === 'contact') return 'contact';
  if (clean === 'school-uniforms') return 'school-uniforms';
  if (clean === 'category/corporate' || clean === 'products/aerosoft-polo-tshirts') return 'corporate-polo';
  if (clean === 'category/corporate-uniforms') return 'corporate';
  if (clean === 'category/blank') return 'blank';
  if (clean === 'category/school') return 'school';
  if (clean === 'category/promotional-events') return 'promotional';
  if (clean === 'category/sports-academics') return 'sportswear';
  return clean.replace(/\//g, '-');
}

export function usePageSEO({
  title,
  description,
  canonicalPath,
  ogImage = DEFAULT_OG_IMAGE,
  pageKey,
  schema,
}: PageSEOConfig): void {
  const { getSection, getSetting } = useCmsContent();
  const resolvedPageKey = pageKey || inferPageKey(canonicalPath);
  const seoSection = getSection<Record<string, string>>('seo', resolvedPageKey);
  const heroSection = getSection<Record<string, string>>(resolvedPageKey, 'hero');

  const finalTitle =
    seoSection.seoTitle ||
    heroSection.seoTitle ||
    getSetting(`seo_${resolvedPageKey}_title`) ||
    title;
  const finalDescription =
    seoSection.seoDescription ||
    heroSection.seoDescription ||
    getSetting(`seo_${resolvedPageKey}_description`) ||
    description;
  const finalOgTitle = seoSection.ogTitle || finalTitle;
  const finalOgDescription = seoSection.ogDescription || finalDescription;
  const rawOgImage = seoSection.ogImage || getSetting('og_image_url') || ogImage;
  const finalOgImage = rawOgImage.startsWith('http')
    ? rawOgImage
    : `${CANONICAL_ORIGIN}${rawOgImage.startsWith('/') ? '' : '/'}${rawOgImage}`;

  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const defaultCanonicalUrl = normalizedPath === '/' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${normalizedPath}`;
  const finalCanonicalUrl = seoSection.canonicalUrl || defaultCanonicalUrl;

  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.title = finalTitle;
    setMetaTag('name', 'description', finalDescription);
    setCanonicalLink(finalCanonicalUrl);

    // Open Graph
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:site_name', 'TeesZone');
    setMetaTag('property', 'og:title', finalOgTitle);
    setMetaTag('property', 'og:description', finalOgDescription);
    setMetaTag('property', 'og:url', finalCanonicalUrl);
    setMetaTag('property', 'og:image', finalOgImage);

    // Twitter
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', finalOgTitle);
    setMetaTag('name', 'twitter:description', finalOgDescription);
    setMetaTag('name', 'twitter:image', finalOgImage);

    // Structured Data (JSON-LD)
    const scriptId = 'teeszone-page-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (schema) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = scriptId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(schema);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [finalTitle, finalDescription, finalOgTitle, finalOgDescription, finalOgImage, finalCanonicalUrl, schema]);
}
