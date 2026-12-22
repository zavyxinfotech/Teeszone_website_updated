import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  History,
  Image as ImageIcon,
  Link2,
  Loader2,
  RotateCcw,
  Save,
  Send,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  fetchCmsRevisions,
  fetchCmsSections,
  reorderCmsSections,
  restoreCmsRevision,
  saveCmsSection,
  toggleCmsSection,
  uploadMediaAsset,
} from '@/services/adminV2Service';
import type { CmsRevisionRecord, CmsSectionRecord } from '@/types/adminDashboard';

interface WebsiteContentManagerProps {
  activePage: string;
  onSelectPage: (page: string) => void;
}

const CMS_PAGES = [
  { key: 'home', label: 'Homepage', previewPath: '/' },
  { key: 'about', label: 'About Us', previewPath: '/about' },
  { key: 'products', label: 'Products', previewPath: '/products' },
  { key: 'gallery', label: 'Gallery', previewPath: '/gallery' },
  { key: 'contact', label: 'Contact', previewPath: '/contact' },
  { key: 'school-uniforms', label: 'School Uniforms', previewPath: '/school-uniforms' },
  { key: 'corporate', label: 'Corporate Uniforms', previewPath: '/category/corporate-uniforms' },
  { key: 'corporate-polo', label: 'Corporate Polo T-Shirts', previewPath: '/category/corporate' },
  { key: 'sportswear', label: 'Sportswear', previewPath: '/category/sports-academics' },
  { key: 'promotional', label: 'Promotional & Event Merchandise', previewPath: '/category/promotional-events' },
  { key: 'blank', label: 'Blank Apparel Wholesale', previewPath: '/category/blank' },
  { key: 'why-choose', label: 'Why Choose TeesZone', previewPath: '/' },
  { key: 'how-it-works', label: 'How It Works', previewPath: '/' },
  { key: 'footer', label: 'Footer & Navigation', previewPath: '/' },
];

const DEFAULT_BLUEPRINTS: Record<string, { sectionKey: string; title: string; fields: Record<string, string> }[]> = {
  home: [
    {
      sectionKey: 'hero',
      title: 'Hero Banner & Main CTA',
      fields: {
        subheading: 'CORPORATE POLO & UNIFORM SPECIALIST',
        heading: 'Custom Corporate Polo T-Shirts & Uniforms, Made for Your Brand.',
        description:
          'TeesZone helps businesses and institutions create branded apparel with fabric options, custom colours, embroidery and printing, and bulk-order support. Share your requirement to receive a quotation tailored to your quantity and specification.',
        ctaLabel: 'Request a Corporate Uniform Quote',
        ctaLink: '/contact?mode=quote',
        heroImage: '/assets/images/hero-models-cutout.webp',
        seoTitle: 'Custom Corporate Polo T-Shirts & Uniforms | TeesZone',
        seoDescription:
          'Custom corporate polo T-shirts, uniforms and branded apparel for businesses and institutions. Explore fabric options and request a bulk quotation from TeesZone.',
      },
    },
    {
      sectionKey: 'about_preview',
      title: 'About Preview (Built on Quality)',
      fields: {
        heading: 'Built on Quality. Driven by Your Brand.',
        description:
          'TeesZone is a custom apparel manufacturing partner dedicated to helping businesses, institutions and brands bring their identity to life. From personalized T-shirts and corporate uniforms to industry-specific apparel, we combine thoughtful customization, quality-focused production and dependable B2B solutions to meet your requirements.',
        ctaLabel: 'Our Company Story',
        ctaLink: '/about',
        image: '/assets/images/about-office-framed.webp',
      },
    },
    {
      sectionKey: 'bottom_cta',
      title: 'Bottom Quote Banner',
      fields: {
        heading: "Let's Create Your Custom T-Shirts",
        description:
          'Partner with TeesZone for high-quality, stylish and affordable T-shirts, uniforms and custom apparel for your business, team or event.',
        ctaLabel: 'Get a Custom Quote',
        ctaLink: '/contact?mode=quote',
      },
    },
  ],
  about: [
    {
      sectionKey: 'hero',
      title: 'About Us Hero Slider',
      fields: {
        heading: 'Custom Apparel Manufacturing with Trust, Quality & Partnerships',
        description: 'Specialised in custom T-shirts, corporate uniforms, and branded apparel from Erode & Tiruppur.',
        ctaLabel: 'Know More About Us',
        ctaLink: 'https://www.teeszone.in/bni/',
        heroImage: '/assets/images/about/about-hero-team-quartet.webp',
      },
    },
    {
      sectionKey: 'vision_mission',
      title: 'Vision & Mission Cards',
      fields: {
        visionTitle: 'Our Vision',
        visionText: 'To be India’s most trusted custom apparel & institutional uniform partner.',
        missionTitle: 'Our Mission',
        missionText: 'Deliver consistent fabric quality, custom branding, and reliable timelines.',
      },
    },
    {
      sectionKey: 'stats',
      title: 'Company Statistics',
      fields: {
        clientsCount: '400+',
        clientsLabel: 'Clients',
        monthlyOutput: '100K+',
        monthlyOutputLabel: 'Monthly Production Output',
        washCycles: '100+',
        washCyclesLabel: 'Commercial Wash Cycles',
      },
    },
    {
      sectionKey: 'locations',
      title: 'Office & Branch Locations',
      fields: {
        hqName: 'Erode Tex Valley',
        hqAddress: '#2155, Fortune City, Global Market – Texvalley, Chithode, Erode – 638 102',
        hqImage: '/assets/images/about/global-market-erode.jpg',
      },
    },
  ],
  products: [
    {
      sectionKey: 'products_hero',
      title: 'Products Page Hero & CTA',
      fields: {
        heading: 'Explore Custom Apparel for Every Need',
        description: 'Discover branded apparel and custom clothing for corporate teams, institutions, promotional campaigns and sports.',
        ctaLabel: 'Request a Custom Quote',
        ctaLink: '/contact?mode=quote',
        heroImage: '/assets/images/products/card-bg-artwork.webp',
        seoTitle: 'Custom Apparel Products | Polo, Uniforms & Blank Tees | TeesZone',
        seoDescription: 'Explore TeesZone apparel solutions including corporate polos, uniforms, blank apparel, event T-shirts and sportswear.',
      },
    },
  ],
  gallery: [
    {
      sectionKey: 'gallery_hero',
      title: 'Gallery Hero & Facility Showcase',
      fields: {
        eyebrow: 'OUR PRODUCTION FACILITY',
        heading: 'Our Production Facility & Apparel Gallery',
        description: 'Explore our customised corporate polo T-shirts, corporate uniforms, branding techniques and bulk apparel projects.',
        heroImage: '/assets/images/gallery/gallery-hero-facility.webp',
      },
    },
  ],
  contact: [
    {
      sectionKey: 'contact_details',
      title: 'Contact Information & Factory Address',
      fields: {
        heading: 'Contact TeesZone',
        description: 'Reach out for custom T-shirts, corporate uniforms, and bulk manufacturing quotes.',
        phone: '+91 75500 67704',
        email: 'info@teeszone.in',
        address: '#2155, Fortune City, Global Market – Texvalley, Chithode, Erode – 638 102, Tamil Nadu, India.',
        hours: 'Monday – Saturday, 9:00 AM – 7:00 PM IST',
      },
    },
  ],
  'school-uniforms': [
    {
      sectionKey: 'hero',
      title: 'School Uniforms Hero',
      fields: {
        academicYear: 'SCHOOL UNIFORMS 2027–28',
        heading: 'Customised School Uniforms Built for Daily Comfort',
        description: 'Regular uniforms, sports & house T-shirts, and event apparel for schools.',
        ctaLabel: 'Request School Proposal',
        ctaLink: '/school-uniform-enquiry',
        heroImage: '/images/hero-school-students-desktop.jpg',
      },
    },
  ],
  corporate: [
    {
      sectionKey: 'hero',
      title: 'Corporate Uniforms Hero & CTA',
      fields: {
        heading: 'Custom Corporate Uniforms & Polo T-Shirts',
        description: 'Tailored workplace apparel with logo embroidery, screen, and DTF printing.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/corporate-uniform-enquiry',
        heroImage: '/images/hero-corporate-uniform-desktop.jpg',
      },
    },
  ],
  'corporate-polo': [
    {
      sectionKey: 'hero',
      title: 'Corporate Polo T-Shirts Hero',
      fields: {
        heading: 'AeroSoft Polo T-Shirts Manufacturer',
        description: '100% micro polyester corporate polo uniforms with embroidery and custom Pantone shades.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/corporate-polo-enquiry',
        heroImage: '/images/hero-corporate-polo-desktop.jpg',
      },
    },
  ],
  sportswear: [
    {
      sectionKey: 'hero',
      title: 'Sportswear & Team Jerseys Hero',
      fields: {
        heading: 'Custom Sportswear & Team Jerseys',
        description: 'Moisture-wicking dry-fit kits, sublimation jerseys, and academy track suits.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/sportswear-enquiry',
        heroImage: '/images/hero-sportswear-desktop.jpg',
      },
    },
  ],
  promotional: [
    {
      sectionKey: 'hero',
      title: 'Promotional & Event T-Shirts Hero',
      fields: {
        heading: 'Promotional & Event T-Shirts Supplier',
        description: 'Custom event T-shirts for marathons, corporate events, and brand activations.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/promotional-tshirt-enquiry',
        heroImage: '/images/hero-promotional-desktop.jpg',
      },
    },
  ],
  blank: [
    {
      sectionKey: 'hero',
      title: 'Blank Apparel Wholesale Hero',
      fields: {
        heading: 'Blank T-Shirts Wholesale & Plain Apparel',
        description: 'Bio-washed blank tees, oversized streetwear, polos, and hoodies directly from Tiruppur.',
        ctaLabel: 'Request a Quote',
        ctaLink: '/black-apparel-enquiry',
        heroImage: '/images/hero-blank-apparel-desktop.jpg',
      },
    },
  ],
  'why-choose': [
    {
      sectionKey: 'why_choose_main',
      title: 'Why Choose TeesZone Features',
      fields: {
        feature1Title: 'DEDICATED SUPPORT',
        feature1Desc: 'Round-the-clock responsive support and dedicated apparel guidance whenever needed.',
        feature2Title: 'STRATEGIC SOLUTIONS',
        feature2Desc: 'Tailored uniform programs and bulk apparel roadmaps aligned with your goals.',
        feature3Title: 'EXPERT TEAM',
        feature3Desc: 'Skilled textile artisans and print engineers focused on flawless craftsmanship.',
        feature4Title: 'BUSINESS GROWTH',
        feature4Desc: 'Scalable apparel manufacturing engineered to fuel expanding corporate brands.',
        feature5Title: 'WIDER REACH',
        feature5Desc: 'Reliable pan-India delivery network ensuring punctual on-site order arrival.',
        feature6Title: 'CREATIVE IDEAS',
        feature6Desc: 'Trendsetting concepts and premium fabrics that make your brand stand out.',
      },
    },
  ],
  'how-it-works': [
    {
      sectionKey: 'how_it_works_main',
      title: 'How It Works Steps',
      fields: {
        heading: 'From Your Idea to Your T-Shirts',
        step1Title: '1. Share Requirements',
        step1Desc: 'Submit quantity, fabric preference, and artwork.',
        step2Title: '2. Sample & Approval',
        step2Desc: 'Approve fabric swatch, sizing, and logo placement.',
        step3Title: '3. Production & Dispatch',
        step3Desc: 'Strict QC inspection and on-time Pan-India delivery.',
      },
    },
  ],
  footer: [
    {
      sectionKey: 'footer_main',
      title: 'Footer Company & Social Links',
      fields: {
        companyName: 'TEESZONE CLOTHING PRIVATE LIMITED',
        copyright: '© 2026 TeesZone Clothing Private Limited. All rights reserved.',
        instagram: 'https://www.instagram.com/teeszoneindia',
        facebook: 'https://www.facebook.com/teeszoneindia',
        youtube: 'https://youtube.com/@teeszoneindia',
        linkedin: 'https://www.linkedin.com/company/teeszone/',
      },
    },
  ],
};

function isImageFieldKey(key: string): boolean {
  const k = key.toLowerCase();
  return k.includes('image') || k.includes('img') || k.includes('banner') || k.includes('photo') || k.includes('avatar');
}

function prettifyFieldLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase());
}

function getFieldHelper(key: string): string {
  const k = key.toLowerCase();
  if (isImageFieldKey(k)) return 'Paste an image URL or upload a JPEG, PNG, or WebP file (max 6 MB).';
  if (k.includes('link') || k.includes('url')) return 'Destination path (e.g., /contact) or external URL (https://...).';
  if (k.includes('seo')) return 'Displayed in search engine results and browser tab metadata.';
  if (k.includes('cta')) return 'Text shown on the action button in this section.';
  if (k.includes('heading')) return 'Primary headline displayed prominently in this section.';
  return 'Displayed directly in this section on the live website.';
}

export const WebsiteContentManager: React.FC<WebsiteContentManagerProps> = ({
  activePage,
  onSelectPage,
}) => {
  const [sections, setSections] = useState<CmsSectionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedKey, setSelectedKey] = useState<string>('');
  const [formFields, setFormFields] = useState<Record<string, string>>({});
  const [savedSnapshot, setSavedSnapshot] = useState<string>('');
  const [sectionTitle, setSectionTitle] = useState('');
  const [isEnabled, setIsEnabled] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [imageMode, setImageMode] = useState<Record<string, 'url' | 'upload'>>({});
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [revisions, setRevisions] = useState<CmsRevisionRecord[]>([]);
  const [showRevisions, setShowRevisions] = useState(false);
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const isDirty = useMemo(() => {
    if (!savedSnapshot) return false;
    return JSON.stringify({ formFields, sectionTitle, isEnabled }) !== savedSnapshot;
  }, [formFields, sectionTitle, isEnabled, savedSnapshot]);

  const selectSection = (sec: CmsSectionRecord) => {
    setSelectedKey(sec.section_key);
    setSectionTitle(sec.title);
    setIsEnabled(sec.is_enabled);
    const source = sec.draft || sec.content || {};
    const flat: Record<string, string> = {};
    Object.entries(source).forEach(([k, v]) => {
      flat[k] = typeof v === 'string' ? v : JSON.stringify(v);
    });
    setFormFields(flat);
    setSavedSnapshot(JSON.stringify({ formFields: flat, sectionTitle: sec.title, isEnabled: sec.is_enabled }));
    setShowRevisions(false);
  };

  const loadPage = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      const res = await fetchCmsSections(activePage);
      const dbSections = res.sections;
      const blueprints = DEFAULT_BLUEPRINTS[activePage] || [];

      const merged: CmsSectionRecord[] = [...dbSections];
      blueprints.forEach((bp, idx) => {
        if (!merged.some((s) => s.section_key === bp.sectionKey)) {
          merged.push({
            id: -(idx + 1),
            page_key: activePage,
            section_key: bp.sectionKey,
            title: bp.title,
            content: bp.fields,
            draft: null,
            is_enabled: true,
            sort_order: idx + 1,
            published_at: null,
            updated_at: '',
          });
        }
      });

      setSections(merged);
      if (merged.length > 0) {
        const target = merged.find((s) => s.section_key === selectedKey) || merged[0];
        selectSection(target);
      } else {
        setSelectedKey('');
        setFormFields({});
        setSavedSnapshot('');
      }
    } catch {
      const blueprints = DEFAULT_BLUEPRINTS[activePage] || [];
      const fallback: CmsSectionRecord[] = blueprints.map((bp, idx) => ({
        id: -(idx + 1),
        page_key: activePage,
        section_key: bp.sectionKey,
        title: bp.title,
        content: bp.fields,
        draft: null,
        is_enabled: true,
        sort_order: idx + 1,
        published_at: null,
        updated_at: '',
      }));
      setSections(fallback);
      if (fallback.length > 0) selectSection(fallback[0]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePage]);

  const currentSection = sections.find((s) => s.section_key === selectedKey) || null;
  const pageMeta = CMS_PAGES.find((p) => p.key === activePage) || CMS_PAGES[0];

  const handleSafePageChange = (nextPage: string) => {
    if (isDirty && !window.confirm('You have unsaved changes. Discard them and switch pages?')) {
      return;
    }
    onSelectPage(nextPage);
  };

  const handleSafeSectionClick = (sec: CmsSectionRecord) => {
    if (sec.section_key === selectedKey) return;
    if (isDirty && !window.confirm('You have unsaved changes. Discard them and switch sections?')) {
      return;
    }
    selectSection(sec);
  };

  const handleCancelChanges = () => {
    if (!currentSection) return;
    selectSection(currentSection);
    setFeedback({ type: 'success', text: 'Reverted unsaved changes.' });
  };

  const handleImageUpload = async (fieldKey: string, file: File | undefined) => {
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
    if (!allowed.includes(file.type)) {
      setFeedback({ type: 'error', text: 'Unsupported image format. Please upload JPG, PNG, WebP, GIF, or SVG.' });
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setFeedback({ type: 'error', text: 'Image must be 6 MB or smaller.' });
      return;
    }

    setUploadingField(fieldKey);
    setFeedback(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', `cms-${activePage}`);
      formData.append('title', `${activePage}-${fieldKey}`);
      formData.append('altText', sectionTitle || fieldKey);
      const res = await uploadMediaAsset(formData);
      if (res.url) {
        setFormFields((prev) => ({ ...prev, [fieldKey]: res.url }));
        setFeedback({ type: 'success', text: 'Image uploaded. Click Save Changes or Publish to apply.' });
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Image upload failed.',
      });
    } finally {
      setUploadingField(null);
    }
  };

  const handleSave = async (action: 'save_draft' | 'publish') => {
    if (!currentSection) return;

    // Validate image URL fields
    for (const [k, v] of Object.entries(formFields)) {
      if (isImageFieldKey(k) && v.trim() !== '') {
        const trimmed = v.trim();
        const valid = trimmed.startsWith('/') || /^https?:\/\/.+/i.test(trimmed);
        if (!valid) {
          setFeedback({ type: 'error', text: `Please enter a valid URL or path for "${prettifyFieldLabel(k)}".` });
          return;
        }
      }
    }

    setSaving(true);
    setFeedback(null);
    try {
      const res = await saveCmsSection({
        action,
        pageKey: activePage,
        sectionKey: currentSection.section_key,
        title: sectionTitle || currentSection.title,
        content: formFields,
        isEnabled,
        sortOrder: currentSection.sort_order,
      });
      setFeedback({ type: 'success', text: res.message });
      setSavedSnapshot(JSON.stringify({ formFields, sectionTitle, isEnabled }));
      await loadPage();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save changes.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleMove = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    setSections(next);
    const dbIds = next.filter((s) => s.id > 0).map((s) => s.id);
    if (dbIds.length > 0) {
      await reorderCmsSections(dbIds);
    }
  };

  const handleLoadRevisions = async () => {
    if (!currentSection || currentSection.id <= 0) return;
    const res = await fetchCmsRevisions(currentSection.id);
    setRevisions(res.revisions);
    setShowRevisions((v) => !v);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-xl font-semibold text-[#0F172A]">Website Content Editor</h1>
          <p className="text-[13px] text-slate-500">
            Select a page and section to update live headings, copy, CTAs, and images.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Select website page to edit"
            value={activePage}
            onChange={(e) => handleSafePageChange(e.target.value)}
            className="w-full sm:w-64 rounded-xl border border-[#E8DCD0] bg-white px-3.5 py-2 text-[13px] font-medium text-[#0F172A] focus:border-[#800020] focus:outline-none"
          >
            {CMS_PAGES.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </select>
          <a
            href={pageMeta.previewPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E8DCD0] bg-white px-4 py-2 text-[13px] font-medium text-[#59061A] hover:bg-[#FDF9F3]"
          >
            <Eye className="h-4 w-4" />
            Preview Page
          </a>
        </div>
      </div>

      {feedback && (
        <div
          className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] ${
            feedback.type === 'error'
              ? 'border border-red-200 bg-red-50 text-red-800'
              : 'border border-emerald-200 bg-emerald-50 text-emerald-800'
          }`}
        >
          {feedback.type === 'error' ? <AlertCircle className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
          <span>{feedback.text}</span>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#800020]" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Panel: Page Sections */}
          <div className="space-y-2 rounded-2xl border border-[#E8DCD0] bg-white p-4 lg:col-span-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#800020]">
              {pageMeta.label} Sections
            </div>
            {sections.map((sec, idx) => (
              <div
                key={sec.section_key}
                onClick={() => handleSafeSectionClick(sec)}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-3 transition-colors ${
                  selectedKey === sec.section_key
                    ? 'border-[#800020] bg-[#FDF2F4]'
                    : 'border-[#F1E7DC] hover:bg-[#FFFDF9]'
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-medium text-[#0F172A]">{sec.title}</div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span>{sec.is_enabled ? 'Visible' : 'Hidden'}</span>
                    {sec.draft && <span className="font-medium text-amber-700">• Draft</span>}
                  </div>
                </div>
                <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => void handleMove(idx, -1)}
                    className="rounded p-1 text-slate-400 hover:bg-white hover:text-[#59061A]"
                    title="Move Up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleMove(idx, 1)}
                    className="rounded p-1 text-slate-400 hover:bg-white hover:text-[#59061A]"
                    title="Move Down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  {sec.id > 0 && (
                    <button
                      type="button"
                      onClick={async () => {
                        await toggleCmsSection(sec.id, !sec.is_enabled);
                        await loadPage();
                      }}
                      className="rounded p-1 text-slate-400 hover:bg-white hover:text-[#59061A]"
                      title={sec.is_enabled ? 'Hide Section' : 'Show Section'}
                    >
                      {sec.is_enabled ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right Panel: Content & Image Editor */}
          <div className="rounded-2xl border border-[#E8DCD0] bg-white p-5 lg:col-span-8">
            {currentSection ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1E7DC] pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-[16px] font-semibold text-[#0F172A]">{sectionTitle}</h2>
                      {isDirty && (
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
                          Unsaved changes
                        </span>
                      )}
                    </div>
                    <span className="text-[11.5px] text-slate-500">
                      Controls the &ldquo;{sectionTitle}&rdquo; block on {pageMeta.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {currentSection.id > 0 && (
                      <button
                        type="button"
                        onClick={() => void handleLoadRevisions()}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DCD0] px-3 py-1.5 text-[12px] text-[#59061A] hover:bg-[#FDF9F3]"
                      >
                        <History className="h-3.5 w-3.5" />
                        History
                      </button>
                    )}
                    <label className="flex items-center gap-2 text-[12.5px] text-[#0F172A]">
                      <input
                        type="checkbox"
                        checked={isEnabled}
                        onChange={(e) => setIsEnabled(e.target.checked)}
                      />
                      Visible on Website
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  {Object.entries(formFields).map(([key, val]) => {
                    if (isImageFieldKey(key)) {
                      const mode = imageMode[key] || 'url';
                      return (
                        <div key={key} className="rounded-xl bg-[#FCF7F1] p-4 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <label className="block text-xs font-medium text-[#0F172A]">
                                {prettifyFieldLabel(key)}
                              </label>
                              <p className="text-[11.5px] text-slate-500">{getFieldHelper(key)}</p>
                            </div>
                            <div className="flex rounded-lg bg-white p-0.5 text-[11.5px]">
                              <button
                                type="button"
                                onClick={() => setImageMode((m) => ({ ...m, [key]: 'url' }))}
                                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 ${
                                  mode === 'url' ? 'bg-[#800020] text-white' : 'text-slate-600'
                                }`}
                              >
                                <Link2 className="h-3 w-3" /> Image URL
                              </button>
                              <button
                                type="button"
                                onClick={() => setImageMode((m) => ({ ...m, [key]: 'upload' }))}
                                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 ${
                                  mode === 'upload' ? 'bg-[#800020] text-white' : 'text-slate-600'
                                }`}
                              >
                                <Upload className="h-3 w-3" /> File Upload
                              </button>
                            </div>
                          </div>

                          {val && (
                            <div className="flex items-center gap-3 rounded-xl bg-white p-2.5">
                              <img
                                src={val}
                                alt={prettifyFieldLabel(key)}
                                className="h-16 w-24 rounded-lg object-cover bg-[#FAF4EC]"
                              />
                              <div className="min-w-0 flex-1">
                                <span className="inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-medium text-emerald-700">
                                  Active Image
                                </span>
                                <p className="mt-1 truncate text-[11.5px] text-slate-500">{val}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => setFormFields((prev) => ({ ...prev, [key]: '' }))}
                                className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                                title="Remove image"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          )}

                          {mode === 'url' ? (
                            <input
                              type="text"
                              value={val}
                              onChange={(e) => setFormFields((prev) => ({ ...prev, [key]: e.target.value }))}
                              placeholder="https://... or /assets/images/..."
                              className="w-full rounded-xl border border-[#E8DCD0] bg-white px-3.5 py-2 text-[13px] focus:border-[#800020] focus:outline-none"
                            />
                          ) : (
                            <div className="flex items-center gap-3">
                              <input
                                ref={(el) => {
                                  fileInputRefs.current[key] = el;
                                }}
                                type="file"
                                accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
                                className="hidden"
                                onChange={(e) => void handleImageUpload(key, e.target.files?.[0])}
                              />
                              <button
                                type="button"
                                disabled={uploadingField === key}
                                onClick={() => fileInputRefs.current[key]?.click()}
                                className="inline-flex items-center gap-2 rounded-xl bg-[#800020] px-4 py-2 text-[12.5px] font-medium text-white hover:bg-[#59061A] disabled:opacity-60"
                              >
                                {uploadingField === key ? (
                                  <>
                                    <Loader2 className="h-4 w-4 animate-spin" /> Uploading...
                                  </>
                                ) : (
                                  <>
                                    <ImageIcon className="h-4 w-4" /> {val ? 'Replace Image' : 'Upload Image'}
                                  </>
                                )}
                              </button>
                              <span className="text-[11.5px] text-slate-500">
                                JPG, PNG, WebP, SVG (max 6 MB)
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    }

                    const isLong =
                      val.length > 90 ||
                      key.toLowerCase().includes('description') ||
                      key.toLowerCase().includes('text');
                    return (
                      <div key={key}>
                        <label className="mb-1 block text-xs font-medium text-[#0F172A]">
                          {prettifyFieldLabel(key)}
                        </label>
                        {isLong ? (
                          <textarea
                            rows={3}
                            value={val}
                            onChange={(e) => setFormFields({ ...formFields, [key]: e.target.value })}
                            className="w-full rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] px-3.5 py-2 text-[13.5px] focus:border-[#800020] focus:bg-white focus:outline-none"
                          />
                        ) : (
                          <input
                            type="text"
                            value={val}
                            onChange={(e) => setFormFields({ ...formFields, [key]: e.target.value })}
                            className="w-full rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] px-3.5 py-2 text-[13.5px] focus:border-[#800020] focus:bg-white focus:outline-none"
                          />
                        )}
                        <p className="mt-1 text-[11px] text-slate-400">{getFieldHelper(key)}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#F1E7DC] pt-4">
                  <button
                    type="button"
                    disabled={!isDirty || saving}
                    onClick={handleCancelChanges}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DCD0] bg-white px-4 py-2 text-[13px] font-medium text-slate-600 hover:bg-[#FDF9F3] disabled:opacity-40"
                  >
                    <X className="h-4 w-4" />
                    Cancel Changes
                  </button>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleSave('save_draft')}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#E8DCD0] bg-white px-4 py-2 text-[13px] font-medium text-[#0F172A] hover:bg-[#FDF9F3] disabled:opacity-50"
                    >
                      <Save className="h-4 w-4 text-[#800020]" />
                      Save Draft
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleSave('publish')}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#800020] px-5 py-2 text-[13px] font-medium text-white hover:bg-[#59061A] disabled:opacity-50"
                    >
                      <Send className="h-4 w-4" />
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </div>

                {showRevisions && (
                  <div className="mt-4 rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] p-4">
                    <div className="mb-2 text-xs font-semibold uppercase text-[#800020]">
                      Saved Versions
                    </div>
                    {revisions.length === 0 ? (
                      <p className="text-[12.5px] text-slate-500">No previous versions found.</p>
                    ) : (
                      <div className="space-y-2">
                        {revisions.map((rev) => (
                          <div
                            key={rev.id}
                            className="flex items-center justify-between rounded-lg border border-[#F1E7DC] bg-white px-3 py-2 text-[12px]"
                          >
                            <div>
                              <span className="font-medium capitalize text-[#0F172A]">{rev.action}</span>{' '}
                              by {rev.created_by_name || 'Admin'} • {rev.created_at}
                            </div>
                            <button
                              type="button"
                              onClick={async () => {
                                await restoreCmsRevision(rev.id);
                                setFeedback({ type: 'success', text: 'Previous version restored and published.' });
                                await loadPage();
                              }}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#E8DCD0] px-2.5 py-1 text-[#800020] hover:bg-[#FDF2F4]"
                            >
                              <RotateCcw className="h-3 w-3" /> Restore
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <p className="py-12 text-center text-[13px] text-slate-400">Select a section to edit.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
