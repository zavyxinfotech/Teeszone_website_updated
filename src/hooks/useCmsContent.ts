import { useEffect, useState } from 'react';

interface CmsSectionItem {
  page_key: string;
  section_key: string;
  title: string;
  content: Record<string, string>;
  is_enabled: boolean;
  sort_order: number;
}

interface BootstrapPayload {
  sections?: CmsSectionItem[];
  settings?: Record<string, string>;
}

let cachedBootstrap: BootstrapPayload | null = null;
let inflightPromise: Promise<BootstrapPayload | null> | null = null;

function loadBootstrap(): Promise<BootstrapPayload | null> {
  if (cachedBootstrap) return Promise.resolve(cachedBootstrap);
  if (inflightPromise) return inflightPromise;
  inflightPromise = fetch('/api/public/bootstrap.php')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data?.success) {
        cachedBootstrap = data;
        return data;
      }
      return null;
    })
    .catch(() => null);
  return inflightPromise;
}

export function useCmsContent() {
  const [data, setData] = useState<BootstrapPayload | null>(cachedBootstrap);

  useEffect(() => {
    let active = true;
    loadBootstrap().then((res) => {
      if (active && res) setData(res);
    });
    return () => {
      active = false;
    };
  }, []);

  const getSection = (pageKey: string, sectionKey: string): Record<string, string> => {
    const found = data?.sections?.find(
      (s) => s.page_key === pageKey && s.section_key === sectionKey
    );
    return found?.content || {};
  };

  const isSectionEnabled = (pageKey: string, sectionKey: string): boolean => {
    const found = data?.sections?.find(
      (s) => s.page_key === pageKey && s.section_key === sectionKey
    );
    return found ? found.is_enabled : true;
  };

  return {
    sections: data?.sections || [],
    settings: data?.settings || {},
    getSection,
    isSectionEnabled,
  };
}
