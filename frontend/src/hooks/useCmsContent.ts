import { useEffect, useState } from 'react';

export interface CmsSectionItem {
  page_key: string;
  section_key: string;
  title: string;
  content: Record<string, unknown>;
  is_enabled: boolean;
  sort_order: number;
}

export interface CmsProductItem {
  id: number;
  slug: string;
  name: string;
  category_slug: string;
  category_label: string;
  tagline: string;
  description: string;
  image: string;
  images: string[];
  fabrics: string[];
  gsm_range: string;
  moq: string;
  brandingTechniques: string[];
  features: string[];
  best_for: string;
  sort_order: number;
}

export interface CmsProductCategory {
  id: number;
  slug: string;
  name: string;
  description: string;
  sort_order: number;
}

export interface CmsGalleryItem {
  id: number;
  category_slug: string;
  title: string;
  description: string;
  image_url: string;
  sort_order: number;
}

export interface CmsReviewItem {
  id: number;
  client_name: string;
  organization: string;
  rating: number;
  review_text: string;
  avatar_url?: string;
}

export interface BootstrapPayload {
  success?: boolean;
  isPreview?: boolean;
  sections?: CmsSectionItem[];
  products?: CmsProductItem[];
  productCategories?: CmsProductCategory[];
  galleryCategories?: { id: number; slug: string; name: string; sort_order: number }[];
  gallery?: CmsGalleryItem[];
  reviews?: CmsReviewItem[];
  settings?: Record<string, string>;
  forms?: Record<string, any>;
}

let cachedBootstrap: BootstrapPayload | null = null;
let cachedPreviewMode: boolean | null = null;
let inflightPromise: Promise<BootstrapPayload | null> | null = null;

function isPreviewModeRequested(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('cms_preview') === '1';
}

function loadBootstrap(forceRefresh = false): Promise<BootstrapPayload | null> {
  const preview = isPreviewModeRequested();
  if (!forceRefresh && cachedBootstrap && cachedPreviewMode === preview) {
    return Promise.resolve(cachedBootstrap);
  }
  if (!forceRefresh && inflightPromise && cachedPreviewMode === preview) {
    return inflightPromise;
  }

  cachedPreviewMode = preview;
  const url = preview ? '/api/public/bootstrap.php?preview=1' : '/api/public/bootstrap.php';

  inflightPromise = fetch(url, {
    credentials: preview ? 'include' : 'same-origin',
    cache: 'no-store',
  })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data?.success) {
        cachedBootstrap = data;
        return data;
      }
      return null;
    })
    .catch(() => null)
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}

export function clearCmsCache(): void {
  cachedBootstrap = null;
  cachedPreviewMode = null;
}

export function useCmsContent() {
  const [data, setData] = useState<BootstrapPayload | null>(cachedBootstrap);
  const [loaded, setLoaded] = useState<boolean>(Boolean(cachedBootstrap));

  useEffect(() => {
    let active = true;
    loadBootstrap().then((res) => {
      if (active) {
        if (res) setData(res);
        setLoaded(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const getSection = <T = Record<string, any>>(pageKey: string, sectionKey: string): T => {
    const found = data?.sections?.find(
      (s) => s.page_key === pageKey && s.section_key === sectionKey
    );
    return (found?.content || {}) as T;
  };

  const getSectionText = (
    pageKey: string,
    sectionKey: string,
    field: string,
    fallback: string
  ): string => {
    const sec = getSection<Record<string, unknown>>(pageKey, sectionKey);
    const val = sec[field];
    if (typeof val === 'string' && val.trim() !== '') {
      return val;
    }
    return fallback;
  };

  const getSectionList = <T = any>(
    pageKey: string,
    sectionKey: string,
    field: string,
    fallback: T[]
  ): T[] => {
    const sec = getSection<Record<string, unknown>>(pageKey, sectionKey);
    const val = sec[field];
    if (Array.isArray(val) && val.length > 0) {
      return val as T[];
    }
    if (typeof val === 'string' && val.trim().startsWith('[')) {
      try {
        const parsed = JSON.parse(val);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed as T[];
        }
      } catch {
        // fallback
      }
    }
    return fallback;
  };

  const isSectionEnabled = (pageKey: string, sectionKey: string): boolean => {
    const found = data?.sections?.find(
      (s) => s.page_key === pageKey && s.section_key === sectionKey
    );
    return found ? found.is_enabled : true;
  };

  const getSectionOrder = (pageKey: string, defaultOrder: string[]): string[] => {
    const pageSections = (data?.sections || []).filter((s) => s.page_key === pageKey);
    if (pageSections.length === 0) return defaultOrder;

    const orderMap = new Map<string, number>();
    pageSections.forEach((s) => {
      if (s.sort_order > 0) {
        orderMap.set(s.section_key, s.sort_order);
      }
    });

    if (orderMap.size === 0) return defaultOrder;

    // Keep unseeded sections in their default relative position instead of pushing them to the end
    const effectiveOrder = new Map<string, number>();
    let lastWeight = 0;
    defaultOrder.forEach((key, idx) => {
      const dbWeight = orderMap.get(key);
      if (dbWeight !== undefined) {
        effectiveOrder.set(key, dbWeight * 100);
        lastWeight = dbWeight * 100;
      } else {
        lastWeight = lastWeight > 0 ? lastWeight + 1 : (idx + 1) * 100;
        effectiveOrder.set(key, lastWeight);
      }
    });

    return [...defaultOrder].sort((a, b) => {
      return (effectiveOrder.get(a) ?? 0) - (effectiveOrder.get(b) ?? 0);
    });
  };

  const getSetting = (key: string, fallback = ''): string => {
    const val = data?.settings?.[key];
    return typeof val === 'string' && val.trim() !== '' ? val : fallback;
  };

  return {
    loaded,
    isPreview: Boolean(data?.isPreview),
    sections: data?.sections || [],
    products: data?.products || [],
    productCategories: data?.productCategories || [],
    galleryCategories: data?.galleryCategories || [],
    gallery: data?.gallery || [],
    reviews: data?.reviews || [],
    settings: data?.settings || {},
    forms: data?.forms || {},
    getSection,
    getSectionText,
    getSectionList,
    isSectionEnabled,
    getSectionOrder,
    getSetting,
    refreshCms: () => loadBootstrap(true).then((res) => { if (res) setData(res); }),
  };
}
