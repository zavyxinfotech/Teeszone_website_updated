import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePageSEO } from '@/hooks/usePageSEO';
import { useCmsContent } from '@/hooks/useCmsContent';
import { trackEvent } from '@/utils/analytics';
import { categoryDetails, CategoryDetail } from '@/data/categoryDetails';
import { ProductCategory } from '@/data/products';
import { QuoteCTA } from '@/components/sections/QuoteCTA';
import { ClientUniformShowcase } from './components/ClientUniformShowcase';
import { AeroSoftPoloSections } from './components/AeroSoftPoloSections';
import { BlankApparelSections } from './components/BlankApparelSections';
import { SpecCardCarousel3D } from './components/SpecCardCarousel3D';
import {
  EventFloatingDepthShowcase,
  SportswearRotating3DShowcase,
} from './components/Distinct3DShowcases';
import { CategoryDetails3DSection } from './components/CategoryDetails3DSection';
import { ScrollReveal } from '@/components/common/animations';
import {
  Sparkles,
  ChevronDown,
  Layers,
  Package,
  Clock,
  Calendar,
  Factory,
  ArrowRight,
} from 'lucide-react';

interface CategoryPageProps {
  forcedSlug?: ProductCategory;
  onOpenQuote?: () => void;
}

const renderH1 = (text: string) => {
  if (text.startsWith('AeroSoft Polo T-Shirts ')) {
    const rest = text.slice('AeroSoft Polo T-Shirts '.length);
    return (
      <>
        AeroSoft Polo T-Shirts <br className="hidden sm:inline" />
        <span className="text-burgundy-700">{rest}</span>
      </>
    );
  }
  if (text.startsWith('Premium AeroSoft Polo T-Shirts ')) {
    const rest = text.slice('Premium AeroSoft Polo T-Shirts '.length);
    return (
      <>
        Premium AeroSoft Polo T-Shirts <br className="hidden sm:inline" />
        <span className="text-burgundy-700">{rest}</span>
      </>
    );
  }
  if (text.includes('&')) {
    const parts = text.split('&');
    return (
      <>
        {parts[0].trim()} &amp; <br className="hidden sm:inline" />
        <span className="text-burgundy-700">{parts.slice(1).join('&').trim()}</span>
      </>
    );
  }
  const words = text.split(' ');
  if (words.length > 3) {
    const mid = Math.ceil(words.length / 2);
    return (
      <>
        {words.slice(0, mid).join(' ')} <br className="hidden sm:inline" />
        <span className="text-burgundy-700">{words.slice(mid).join(' ')}</span>
      </>
    );
  }
  return text;
};

export const CategoryPage: React.FC<CategoryPageProps> = ({ forcedSlug, onOpenQuote }) => {
  const params = useParams<{ slug?: string; category?: string }>();
  const navigate = useNavigate();

  // Determine active slug from prop, route params, or default to 'corporate'
  const rawSlug = forcedSlug || params.slug || params.category || 'corporate';
  const normalizedSlug =
    rawSlug === 'corporate-polo' ||
    rawSlug === 'corporate-polos' ||
    rawSlug === 'polos' ||
    rawSlug === 'aerosoft-polo-tshirts'
      ? 'corporate'
      : rawSlug === 'blank-apparel' || rawSlug === 'blank-apparel-wholesale'
        ? 'blank'
        : rawSlug === 'promotional' || rawSlug === 'promo' || rawSlug === 'events'
          ? 'promotional-events'
          : rawSlug === 'sports' || rawSlug === 'academics' || rawSlug === 'sportswear'
            ? 'sports-academics'
            : rawSlug;
  const slug = (normalizedSlug in categoryDetails ? normalizedSlug : 'corporate') as ProductCategory;
  const baseCategory: CategoryDetail = categoryDetails[slug];

  const cmsKeyMap: Record<ProductCategory, string> = {
    corporate: 'corporate-polo',
    blank: 'blank',
    school: 'school',
    'promotional-events': 'promotional',
    'sports-academics': 'sportswear',
  };
  const cmsPageKey = cmsKeyMap[slug];
  const { getSection, getSectionList, isSectionEnabled } = useCmsContent();
  const cmsHero = getSection<Record<string, unknown>>(cmsPageKey, 'hero');
  const cmsHeroMetrics = getSectionList<{ label: string; value: string; icon?: string }>(
    cmsPageKey,
    'hero',
    'heroMetrics',
    []
  );
  const cmsShowcase = getSection<Record<string, string>>(cmsPageKey, 'client_showcase');
  const cmsSpecCarousel = getSection<Record<string, unknown>>(cmsPageKey, 'specifications_carousel');
  const cmsSpecTechniques = getSectionList<{ name?: string; title?: string; description: string }>(
    cmsPageKey,
    'specifications_carousel',
    'techniques',
    []
  );
  const cmsCatDetails = getSection<Record<string, unknown>>(cmsPageKey, 'category_details');
  const cmsSpecsList = getSectionList<{ label: string; value: string }>(
    cmsPageKey,
    'category_details',
    'specs',
    []
  );
  const cmsFaqsSec = getSection<Record<string, unknown>>(cmsPageKey, 'faqs');
  const cmsFaqItems = getSectionList<{ question: string; answer: string }>(
    cmsPageKey,
    'faqs',
    'items',
    []
  );
  const cmsBottomCta = getSection<Record<string, string>>(cmsPageKey, 'bottom_cta');

  const str = (v: unknown, fallback = ''): string => (typeof v === 'string' && v.trim() ? v : fallback);

  const category: CategoryDetail = {
    ...baseCategory,
    badge: str(cmsHero.eyebrow, baseCategory.badge),
    h1: str(cmsHero.heading, baseCategory.h1),
    tagline: str(cmsHero.description, baseCategory.tagline),
    overview: str(cmsHero.overview, baseCategory.overview),
    primaryCtaText: str(cmsHero.ctaLabel, baseCategory.primaryCtaText),
    secondaryCtaText: str(cmsHero.secondaryCtaLabel, baseCategory.secondaryCtaText),
    heroImage: str(cmsHero.heroImage, baseCategory.heroImage),
    heroMetrics:
      cmsHeroMetrics.length > 0
        ? cmsHeroMetrics.map((m) => ({
            label: m.label,
            value: m.value,
            icon: (m.icon || 'sparkles') as CategoryDetail['heroMetrics'][number]['icon'],
          }))
        : baseCategory.heroMetrics,
    detailsBadge: str(cmsSpecCarousel.badge, baseCategory.detailsBadge),
    detailsHeading: str(cmsSpecCarousel.heading, baseCategory.detailsHeading),
    detailsSubtitle: str(cmsSpecCarousel.subtitle, baseCategory.detailsSubtitle),
    brandingTechniques:
      cmsSpecTechniques.length > 0
        ? cmsSpecTechniques.map((t) => ({ name: t.name || t.title || '', description: t.description }))
        : baseCategory.brandingTechniques,
    specsHeading: str(cmsCatDetails.heading, baseCategory.specsHeading),
    specsCtaText: str(cmsCatDetails.ctaLabel, baseCategory.specsCtaText),
    specs: cmsSpecsList.length > 0 ? cmsSpecsList : baseCategory.specs,
    faqBadge: str(cmsFaqsSec.badge, baseCategory.faqBadge),
    faqHeading: str(cmsFaqsSec.heading, baseCategory.faqHeading),
    faqs: cmsFaqItems.length > 0 ? cmsFaqItems : baseCategory.faqs,
  };
  const cmsHeroImage = str(cmsHero.heroImage);
  const cmsMobileHeroImage = str(cmsHero.mobileHeroImage);
  const cmsFaqImage = str(cmsFaqsSec.image, '/assets/images/faq-3d-illustration.webp');

  const categorySeoMap: Record<ProductCategory, { title: string; description: string }> = {
    corporate: {
      title: 'AeroSoft Polo T-Shirts Manufacturer | Custom Corporate Polo Uniforms – TeesZone',
      description:
        'Explore custom AeroSoft Polo T-Shirts from TeesZone. Choose 100% micro polyester corporate polo uniforms with embroidery, printing, multiple colours, fit options and bulk manufacturing.',
    },
    blank: {
      title: 'Blank T-Shirts Wholesale & Plain Apparel Manufacturer | TeesZone',
      description:
        'Shop wholesale blank T-shirts, oversized tees, polos and hoodies from TeesZone. Explore fabric options, GSM, colours, sizes and bulk apparel enquiries.',
    },
    school: {
      title: 'School & Institutional Apparel Manufacturer | TeesZone',
      description:
        'Custom school uniforms, house T-shirts and institutional apparel with crest branding and repeat-order support. Send an institutional enquiry.',
    },
    'promotional-events': {
      title: 'Promotional & Event T-Shirts Supplier | TeesZone',
      description:
        'Custom promotional and event T-shirts for corporate events, marathons and brand activations with availability-dependent delivery. Request a quotation.',
    },
    'sports-academics': {
      title: 'Custom Sportswear & Team Jerseys Manufacturer | TeesZone',
      description:
        'Performance dry-fit sportswear, team jerseys and athletic kits for clubs, schools and colleges. Send a bulk sportswear enquiry.',
    },
  };

  const pageCanonicalPath =
    slug === 'corporate' ? '/products/aerosoft-polo-tshirts' : `/category/${slug}`;

  usePageSEO({
    pageKey: cmsPageKey,
    title: categorySeoMap[slug].title,
    description: categorySeoMap[slug].description,
    canonicalPath: pageCanonicalPath,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.teeszone.in/' },
          { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.teeszone.in/products' },
          {
            '@type': 'ListItem',
            position: 3,
            name: category.title,
            item: `https://www.teeszone.in${pageCanonicalPath}`,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: category.title,
        description: categorySeoMap[slug].description,
        ...(slug === 'corporate'
          ? {
              material: '100% Micro Polyester',
              category: 'Corporate Polo T-Shirts',
            }
          : {}),
        brand: {
          '@type': 'Brand',
          name: 'TeesZone',
        },
      },
    ],
  });

  useEffect(() => {
    trackEvent('product_category_view', { category: slug });
  }, [slug]);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const secondaryContactPath =
    slug === 'corporate'
      ? '/contact?product=Corporate%20Polo%20T-shirts&mode=sample'
      : slug === 'blank'
        ? '#blank-collection'
        : `/contact?category=${category.slug}&mode=inquiry`;

  const handleSecondaryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (secondaryContactPath.startsWith('#')) {
      e.preventDefault();
      const targetEl = document.getElementById(secondaryContactPath.slice(1));
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleQuoteClick = () => {
    trackEvent('quote_cta_click', { cta_location: `category_${slug}` });
    if (onOpenQuote) {
      onOpenQuote();
    } else if (slug === 'corporate') {
      navigate('/corporate-polo-enquiry');
    } else if (slug === 'blank') {
      navigate('/black-apparel-enquiry');
    } else if (slug === 'promotional-events') {
      navigate('/promotional-tshirt-enquiry');
    } else if (slug === 'sports-academics') {
      navigate('/sportswear-enquiry');
    } else if (slug === 'school') {
      navigate('/school-uniform-enquiry');
    } else {
      navigate(`/contact?category=${category.slug}&mode=quote`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9]">
      {/* 1. HERO WITH LUXURY SATIN BACKDROP */}
      <section className="relative w-full min-h-[100svh] flex flex-col justify-start sm:justify-center pt-[68px] pb-[54vw] sm:pt-24 sm:pb-14 lg:pt-24 lg:pb-14 overflow-hidden bg-[#FAF6F4] select-none">
        {/* Full-width Category Hero Background */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
          {cmsHeroImage ? (
            <picture className="block w-full h-full">
              {cmsMobileHeroImage && (
                <source media="(max-width: 639px)" srcSet={cmsMobileHeroImage} />
              )}
              <img
                loading="eager"
                decoding="async"
                fetchPriority="high"
                src={cmsHeroImage}
                width={1672}
                height={941}
                alt={`${category.title} Hero Background`}
                className="w-full h-full object-cover pointer-events-none select-none object-right sm:object-[80%_center] lg:object-right"
              />
            </picture>
          ) : (
            <picture className="block w-full h-full">
              <source
                media="(max-width: 639px)"
                type="image/avif"
                srcSet={`${category.heroBgBase}-mobile-480.avif 480w, ${category.heroBgBase}-mobile-768.avif 768w`}
                sizes="100vw"
              />
              <source
                media="(max-width: 639px)"
                type="image/webp"
                srcSet={`${category.heroBgBase}-mobile-480.webp 480w, ${category.heroBgBase}-mobile-768.webp 768w`}
                sizes="100vw"
              />
              <source
                media="(max-width: 639px)"
                type="image/jpeg"
                srcSet={`${category.heroBgBase}-mobile-480.jpg 480w, ${category.heroBgBase}-mobile-768.jpg 768w`}
                sizes="100vw"
              />
              <source
                media="(min-width: 640px)"
                type="image/avif"
                srcSet={`${category.heroBgBase}-desktop-768.avif 768w, ${category.heroBgBase}-desktop-1024.avif 1024w`}
                sizes="100vw"
              />
              <source
                media="(min-width: 640px)"
                type="image/webp"
                srcSet={`${category.heroBgBase}-desktop-768.webp 768w, ${category.heroBgBase}-desktop-1024.webp 1024w`}
                sizes="100vw"
              />
              <img
                loading="eager"
                decoding="async"
                fetchPriority="high"
                src={category.heroBg}
                width={1024}
                height={528}
                alt={`${category.title} Hero Background`}
                className="w-full h-full object-cover pointer-events-none select-none object-bottom sm:object-[80%_top] lg:object-[85%_top]"
              />
            </picture>
          )}
          {/* Subtle ambient light gradient for optimal text contrast on left (desktop) */}
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#FAF6F4]/90 via-[#FAF6F4]/55 sm:via-[#FAF6F4]/30 to-transparent lg:w-[54%] pointer-events-none" />
        </div>

        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-6 lg:gap-8 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-2 sm:space-y-4 text-left">
              {/* H1 Headline with Two-Tone Burgundy Accent */}
              <h1
                className={
                  slug === 'corporate'
                    ? 'text-[22px] sm:text-3xl lg:text-[38px] xl:text-[42px] font-heading font-extrabold text-charcoal-900 leading-[1.14] tracking-tight'
                    : 'text-[22px] sm:text-3xl lg:text-[40px] xl:text-[46px] font-heading font-extrabold text-charcoal-900 leading-[1.12] tracking-tight'
                }
              >
                {renderH1(category.h1)}
              </h1>

              {/* Subtitle / Overview */}
              <p
                className={
                  slug === 'corporate'
                    ? 'text-[13px] sm:text-base lg:text-[16px] text-charcoal-700 leading-snug sm:leading-relaxed max-w-xl font-normal'
                    : 'text-[13px] sm:text-base lg:text-[17px] text-charcoal-700 leading-snug sm:leading-relaxed max-w-xl font-normal'
                }
              >
                {category.mobileOverview ? (
                  <>
                    <span className="sm:hidden">{category.mobileOverview}</span>
                    <span className="hidden sm:inline">{category.overview}</span>
                  </>
                ) : (
                  category.overview
                )}
              </p>

              {/* Metrics on Desktop: Category-specific 4-Column Layout */}
              <div className="hidden sm:grid grid-cols-4 gap-3 lg:gap-4 pt-2 pb-1 max-w-xl border-t border-burgundy-100/60">
                {category.heroMetrics.map((metric, idx) => {
                  const IconComp =
                    metric.icon === 'layers'
                      ? Layers
                      : metric.icon === 'package'
                        ? Package
                        : metric.icon === 'clock'
                          ? Clock
                          : metric.icon === 'calendar'
                            ? Calendar
                            : metric.icon === 'factory'
                              ? Factory
                              : Sparkles;
                  return (
                    <div key={idx} className="space-y-1">
                      <IconComp className="w-6 h-6 text-burgundy-700 stroke-[1.8] mb-1.5" />
                      <span className="text-xs lg:text-sm text-charcoal-500 font-medium block">
                        {metric.label}
                      </span>
                      <span className="text-sm lg:text-base font-heading font-bold text-charcoal-900 block leading-snug">
                        {metric.value}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons (Desktop view) */}
              <div className="hidden sm:flex flex-wrap items-center gap-4 pt-2">
                {slug === 'school' ? (
                  <Link
                    to="/school-uniforms"
                    onClick={() =>
                      trackEvent('quote_cta_click', { cta_location: 'category_school_landing_cta' })
                    }
                    className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 sm:py-4 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-semibold text-sm sm:text-base shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <span>{category.primaryCtaText}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                ) : (
                  <button
                    onClick={handleQuoteClick}
                    className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 sm:py-4 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-semibold text-sm sm:text-base shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <span>{category.primaryCtaText}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                )}

                {slug !== 'school' && (
                  <Link
                    to={secondaryContactPath}
                    onClick={handleSecondaryClick}
                    className="inline-flex items-center justify-center px-7 py-3.5 sm:py-4 rounded-full bg-white/90 hover:bg-white text-burgundy-700 border border-burgundy-700/50 hover:border-burgundy-700 font-heading font-semibold text-sm sm:text-base shadow-2xs hover:shadow-soft transition-all duration-300 cursor-pointer"
                  >
                    {category.secondaryCtaText}
                  </Link>
                )}
              </div>
            </div>

            {/* T-shirt hero cutout removed across all product details pages */}

            {/* Mobile View: Compact 2-Column Metrics & Action Buttons */}
            <div className="sm:hidden col-span-1 space-y-2 pt-0.5">
              {/* Compact 2x2 Metrics Grid */}
              <div className="grid grid-cols-2 gap-x-2.5 gap-y-1.5 py-1.5 border-y border-burgundy-100/60">
                {category.heroMetrics.map((metric, idx) => {
                  const IconComp =
                    metric.icon === 'layers'
                      ? Layers
                      : metric.icon === 'package'
                        ? Package
                        : metric.icon === 'clock'
                          ? Clock
                          : metric.icon === 'calendar'
                            ? Calendar
                            : metric.icon === 'factory'
                              ? Factory
                              : Sparkles;
                  return (
                    <div key={idx} className="flex items-start gap-1.5 min-w-0">
                      <IconComp className="w-3.5 h-3.5 text-burgundy-700 shrink-0 stroke-[1.8] mt-0.5" />
                      <div className="min-w-0 leading-tight">
                        <span className="text-[10px] text-charcoal-500 font-medium block">
                          {metric.label}
                        </span>
                        <strong className="text-[11px] text-charcoal-900 font-bold block">
                          {metric.value}
                        </strong>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons (Side-by-Side on Mobile for Compact Fit; Single CTA for School) */}
              <div className={slug === 'school' ? 'grid grid-cols-1 pt-0.5' : 'grid grid-cols-2 gap-2 pt-0.5'}>
                {slug === 'school' ? (
                  <Link
                    to="/school-uniforms"
                    onClick={() =>
                      trackEvent('quote_cta_click', { cta_location: 'category_school_landing_cta' })
                    }
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-semibold text-[11px] leading-tight shadow-soft transition-all cursor-pointer text-center"
                  >
                    <span>{category.primaryCtaText}</span>
                    <ArrowRight className="w-3 h-3 shrink-0" />
                  </Link>
                ) : (
                  <button
                    onClick={handleQuoteClick}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white font-heading font-semibold text-[11px] leading-tight shadow-soft transition-all cursor-pointer text-center"
                  >
                    <span>{category.primaryCtaText}</span>
                    <ArrowRight className="w-3 h-3 shrink-0" />
                  </button>
                )}

                {slug !== 'school' && (
                  <Link
                    to={secondaryContactPath}
                    onClick={handleSecondaryClick}
                    className="w-full inline-flex items-center justify-center px-3 py-2 rounded-full bg-white text-burgundy-700 border border-burgundy-700/50 font-heading font-semibold text-[11px] leading-tight shadow-2xs transition-all cursor-pointer text-center"
                  >
                    {category.secondaryCtaText}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Organic Wavy Border Design */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none" aria-hidden="true">
          <svg
            viewBox="0 0 1440 85"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative block w-full h-7 sm:h-11 lg:h-14"
            preserveAspectRatio="none"
          >
            {/* Subtle Burgundy Accent Wave Ribbon */}
            <path
              d="M0,35 C280,5 560,70 880,30 C1180,-5 1340,50 1440,35 L1440,85 L0,85 Z"
              fill="#80011F"
              fillOpacity="0.08"
            />
            {/* Main Organic Wave seamlessly blending into the #FFFDF9 Showcase below */}
            <path
              d="M0,45 C320,15 600,70 920,40 C1200,10 1360,55 1440,45 L1440,85 L0,85 Z"
              fill="#FFFDF9"
            />
          </svg>
        </div>
      </section>

      {/* 2. CLIENT UNIFORM SHOWCASE (All 6 Product Categories) */}
      {isSectionEnabled(cmsPageKey, 'client_showcase') &&
        (slug === 'corporate' ||
          slug === 'school' ||
          slug === 'promotional-events' ||
          slug === 'sports-academics' ||
          slug === 'blank') && (
          <ClientUniformShowcase
            category={slug}
            badgeOverride={cmsShowcase.eyebrow}
            headingOverride={cmsShowcase.heading}
            subtitleOverride={cmsShowcase.description}
          />
        )}

      {slug === 'corporate' ? (
        <AeroSoftPoloSections onQuoteClick={handleQuoteClick} />
      ) : slug === 'blank' ? (
        <BlankApparelSections onQuoteClick={handleQuoteClick} />
      ) : (
        <>
          {/* 4. 3D SPECIFICATIONS CAROUSEL */}
          {isSectionEnabled(cmsPageKey, 'specifications_carousel') && (
            <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#FAF7F2] via-[#FDF9F6] to-[#FAF7F2] border-t border-burgundy-100/60 overflow-x-clip">
              <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                {slug === 'sports-academics' ? (
                  <SportswearRotating3DShowcase
                    badge={category.detailsBadge}
                    heading={category.detailsHeading}
                    subtitle={category.detailsSubtitle}
                    techniques={category.brandingTechniques}
                  />
                ) : slug === 'promotional-events' ? (
                  <EventFloatingDepthShowcase
                    badge={category.detailsBadge}
                    heading={category.detailsHeading}
                    subtitle={category.detailsSubtitle}
                    techniques={category.brandingTechniques}
                  />
                ) : (
                  <SpecCardCarousel3D
                    slug={slug}
                    badge={category.detailsBadge}
                    heading={category.detailsHeading}
                    subtitle={category.detailsSubtitle}
                    techniques={category.brandingTechniques}
                  />
                )}
              </div>
            </section>
          )}

          {/* 5. CINEMATIC 3D CATEGORY DETAILS */}
          {isSectionEnabled(cmsPageKey, 'category_details') && (
            <section className="w-full bg-gradient-to-b from-[#FAF7F2] via-[#FDF9F6] to-[#FAF7F2] border-y border-burgundy-100/60">
              <CategoryDetails3DSection
                slug={slug}
                heading={category.specsHeading}
                specs={category.specs}
                ctaText={category.specsCtaText}
                onCtaClick={handleQuoteClick}
              />
            </section>
          )}

          {/* 6. FREQUENTLY ASKED QUESTIONS */}
          {isSectionEnabled(cmsPageKey, 'faqs') && (
            <section className="py-14 sm:py-18 bg-[#FAF7F2] lg:border-t lg:border-burgundy-100/60">
              <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-center">
                  {/* Left: 3D FAQ Illustration */}
                  <ScrollReveal direction="scale" duration={0.65} className="lg:col-span-5 flex justify-center items-center">
                    <img loading="lazy" decoding="async" src={cmsFaqImage}
                      alt="Frequently Asked Questions Illustration"
                      className="w-full max-w-[420px] sm:max-w-[480px] lg:max-w-full h-auto object-contain drop-shadow-md select-none transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </ScrollReveal>

                  {/* Right: FAQ Content & Accordion */}
                  <ScrollReveal direction="up" distance={20} delay={0.1} className="lg:col-span-7 space-y-6">
                    <div>
                      <span className="text-xs font-heading font-bold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-3.5 py-1 rounded-full inline-block">
                        {category.faqBadge}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-heading font-bold text-charcoal-900 mt-2">
                        {category.faqHeading}
                      </h2>
                    </div>

                    <div className="space-y-3.5">
                      {category.faqs.map((faq, idx) => {
                        const isOpen = openFaqIndex === idx;
                        return (
                          <div
                            key={idx}
                            className="bg-white rounded-2xl border border-burgundy-100/80 hover:border-burgundy-300/80 overflow-hidden shadow-2xs transition-colors"
                          >
                            <button
                              type="button"
                              onClick={() => toggleFaq(idx)}
                              className="w-full flex items-center justify-between p-5 text-left font-heading font-bold text-sm sm:text-base text-charcoal-900 hover:text-burgundy-700 transition-colors cursor-pointer"
                            >
                              <span>{faq.question}</span>
                              <ChevronDown
                                className={`w-5 h-5 text-burgundy-700 transition-transform duration-200 shrink-0 ml-4 ${isOpen ? 'rotate-180' : ''
                                  }`}
                              />
                            </button>
                            {isOpen && (
                              <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-charcoal-600 leading-relaxed border-t border-burgundy-50">
                                {faq.answer}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* 7. BOTTOM QUOTE CTA */}
      {isSectionEnabled(cmsPageKey, 'bottom_cta') && (
        <QuoteCTA
          title={cmsBottomCta.heading || `Ready to Order ${category.title}?`}
          subtitle={
            cmsBottomCta.description ||
            'Submit your requirements to receive free 3D digital mockups, physical fabric swatches, and direct Tiruppur factory pricing within 24 hours.'
          }
          onOpenQuote={handleQuoteClick}
        />
      )}
    </div>
  );
};

export default CategoryPage;

