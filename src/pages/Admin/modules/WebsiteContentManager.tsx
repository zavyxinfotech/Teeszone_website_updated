import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  FolderOpen,
  GripVertical,
  History,
  Image as ImageIcon,
  Link2,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Search,
  Send,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  fetchCmsRevisions,
  fetchCmsSections,
  fetchMediaAssets,
  reorderCmsSections,
  restoreCmsRevision,
  saveCmsSection,
  toggleCmsSection,
  uploadMediaAsset,
} from '@/services/adminV2Service';
import { CMS_PAGES, DEFAULT_BLUEPRINTS } from '@/data/cmsBlueprints';
import { ProductImagesManager } from './ProductImagesManager';
import type { CmsRevisionRecord, CmsSectionRecord, MediaAssetRecord } from '@/types/adminDashboard';

interface WebsiteContentManagerProps {
  activePage: string;
  onSelectPage: (page: string) => void;
}

function isImageFieldKey(key: string): boolean {
  const k = key.toLowerCase();
  return k.includes('image') || k.includes('img') || k.includes('banner') || k.includes('photo') || k.includes('avatar');
}

function isListField(val: string): boolean {
  const t = val.trim();
  if (!t.startsWith('[')) return false;
  try {
    return Array.isArray(JSON.parse(t));
  } catch {
    return false;
  }
}

function prettifyFieldLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase());
}

function getFieldHelper(key: string): string {
  const k = key.toLowerCase();
  if (isImageFieldKey(k)) return 'Paste a URL, pick from Media Library, or upload a JPEG, PNG, or WebP file (max 6 MB).';
  if (k.includes('link') || k.includes('url')) return 'Destination path (e.g., /contact) or external URL (https://...).';
  if (k.includes('seo') || k.includes('canonical')) return 'Used for search engine snippets and social link previews.';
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
  const [sectionSearch, setSectionSearch] = useState('');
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
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  // Media Library Picker Modal State
  const [pickerField, setPickerField] = useState<string | null>(null);
  const [mediaAssets, setMediaAssets] = useState<MediaAssetRecord[]>([]);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [mediaSearch, setMediaSearch] = useState('');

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

  const openMediaPicker = async (fieldKey: string) => {
    setPickerField(fieldKey);
    setMediaLoading(true);
    try {
      const res = await fetchMediaAssets();
      setMediaAssets(res.assets);
    } catch {
      setMediaAssets([]);
    } finally {
      setMediaLoading(false);
    }
  };

  const filteredSections = useMemo(() => {
    const q = sectionSearch.trim().toLowerCase();
    if (!q) return sections;
    return sections.filter(
      (s) => s.title.toLowerCase().includes(q) || s.section_key.toLowerCase().includes(q)
    );
  }, [sections, sectionSearch]);

  const filteredMedia = useMemo(() => {
    const q = mediaSearch.trim().toLowerCase();
    if (!q) return mediaAssets;
    return mediaAssets.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.folder.toLowerCase().includes(q) ||
        a.file_path.toLowerCase().includes(q)
    );
  }, [mediaAssets, mediaSearch]);

  const currentSection = sections.find((s) => s.section_key === selectedKey) || null;
  const pageMeta = CMS_PAGES.find((p) => p.key === activePage) || CMS_PAGES[0];

  const handleSafePageChange = (nextPage: string) => {
    if (isDirty && !window.confirm('You have unsaved changes. Discard them and switch pages?')) {
      return;
    }
    setSectionSearch('');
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
        setFeedback({ type: 'success', text: 'Image uploaded. Click Save Draft or Publish Changes to apply.' });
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

  const applyReorder = async (next: CmsSectionRecord[]) => {
    setSections(next);
    const dbIds = next.filter((s) => s.id > 0).map((s) => s.id);
    if (dbIds.length > 0) {
      await reorderCmsSections(dbIds);
    }
  };

  const handleMove = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    await applyReorder(next);
  };

  const handleDropSection = async (dropIdx: number) => {
    if (dragIndex === null || dragIndex === dropIdx) {
      setDragIndex(null);
      return;
    }
    const next = [...sections];
    const [moved] = next.splice(dragIndex, 1);
    next.splice(dropIdx, 0, moved);
    setDragIndex(null);
    await applyReorder(next);
  };

  const handleLoadRevisions = async () => {
    if (!currentSection || currentSection.id <= 0) return;
    const res = await fetchCmsRevisions(currentSection.id);
    setRevisions(res.revisions);
    setShowRevisions((v) => !v);
  };

  const renderListEditor = (fieldKey: string, jsonStr: string) => {
    let items: Record<string, string>[] = [];
    try {
      const parsed = JSON.parse(jsonStr);
      if (Array.isArray(parsed)) items = parsed;
    } catch {
      items = [];
    }

    const updateItems = (next: Record<string, string>[]) => {
      setFormFields((prev) => ({ ...prev, [fieldKey]: JSON.stringify(next) }));
    };

    const templateKeys =
      items.length > 0
        ? Object.keys(items[0])
        : fieldKey.toLowerCase().includes('faq')
          ? ['question', 'answer']
          : ['title', 'description'];

    return (
      <div key={fieldKey} className="rounded-xl border border-[#E8DCD0] bg-[#FCF7F1] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-xs font-semibold text-[#0F172A]">
              {prettifyFieldLabel(fieldKey)} ({items.length})
            </label>
            <p className="text-[11px] text-slate-500">Add, edit, reorder, or remove items in this list.</p>
          </div>
          <button
            type="button"
            onClick={() => {
              const blank: Record<string, string> = {};
              templateKeys.forEach((k) => {
                blank[k] = '';
              });
              updateItems([...items, blank]);
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-[#800020] px-3 py-1.5 text-[11.5px] font-medium text-white hover:bg-[#59061A]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Item
          </button>
        </div>

        <div className="space-y-2.5">
          {items.map((item, idx) => (
            <div key={idx} className="rounded-xl border border-[#E8DCD0] bg-white p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase text-[#800020]">Item #{idx + 1}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => {
                      const next = [...items];
                      [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                      updateItems(next);
                    }}
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 disabled:opacity-30"
                    title="Move Up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => {
                      const next = [...items];
                      [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
                      updateItems(next);
                    }}
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 disabled:opacity-30"
                    title="Move Down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateItems(items.filter((_, i) => i !== idx))}
                    className="rounded p-1 text-red-600 hover:bg-red-50"
                    title="Remove Item"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {Object.entries(item).map(([subKey, subVal]) => {
                  if (isImageFieldKey(subKey)) {
                    const inputId = `list-img-${fieldKey}-${idx}-${subKey}`;
                    return (
                      <div key={subKey} className="sm:col-span-2 rounded-xl bg-[#FCF7F1] p-3 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label className="text-[11px] font-semibold text-[#0F172A]">
                            {prettifyFieldLabel(subKey)}
                          </label>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => void openMediaPicker(`${fieldKey}::${idx}::${subKey}`)}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#E8DCD0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#59061A] hover:bg-[#FDF2F4]"
                            >
                              <FolderOpen className="h-3 w-3" /> Media Library
                            </button>
                            <label
                              htmlFor={inputId}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#800020] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#59061A]"
                            >
                              <Upload className="h-3 w-3" /> Upload
                              <input
                                id={inputId}
                                type="file"
                                accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
                                className="hidden"
                                onChange={async (e) => {
                                  const f = e.target.files?.[0];
                                  if (!f) return;
                                  setUploadingField(`${fieldKey}-${idx}`);
                                  try {
                                    const fd = new FormData();
                                    fd.append('file', f);
                                    fd.append('folder', `cms-${activePage}`);
                                    fd.append('title', `${activePage}-${subKey}-${idx + 1}`);
                                    const res = await uploadMediaAsset(fd);
                                    if (res.url) {
                                      const next = [...items];
                                      next[idx] = { ...next[idx], [subKey]: res.url };
                                      updateItems(next);
                                      setFeedback({ type: 'success', text: 'Image uploaded. Save or Publish to apply.' });
                                    }
                                  } catch (err) {
                                    setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Upload failed.' });
                                  } finally {
                                    setUploadingField(null);
                                    e.target.value = '';
                                  }
                                }}
                              />
                            </label>
                          </div>
                        </div>
                        {subVal && (
                          <div className="flex items-center gap-3 rounded-lg bg-white p-2">
                            <img src={String(subVal)} alt={item.title || subKey} className="h-12 w-16 rounded object-cover" />
                            <span className="min-w-0 flex-1 truncate text-[11px] text-slate-500">{String(subVal)}</span>
                            <button
                              type="button"
                              onClick={() => {
                                const next = [...items];
                                next[idx] = { ...next[idx], [subKey]: '' };
                                updateItems(next);
                              }}
                              className="rounded p-1 text-red-600 hover:bg-red-50"
                              title="Remove image"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  }
                  return (
                    <div key={subKey} className={subKey === 'description' || subKey === 'answer' ? 'sm:col-span-2' : ''}>
                      <label className="mb-0.5 block text-[11px] font-medium text-slate-500">
                        {prettifyFieldLabel(subKey)}
                      </label>
                      {String(subVal).length > 70 || subKey === 'description' || subKey === 'answer' ? (
                        <textarea
                          rows={2}
                          value={String(subVal)}
                          onChange={(e) => {
                            const next = [...items];
                            next[idx] = { ...next[idx], [subKey]: e.target.value };
                            updateItems(next);
                          }}
                          className="w-full rounded-lg border border-[#E8DCD0] bg-[#FFFDF9] px-2.5 py-1.5 text-[12.5px] focus:border-[#800020] focus:outline-none"
                        />
                      ) : (
                        <input
                          type="text"
                          value={String(subVal)}
                          onChange={(e) => {
                            const next = [...items];
                            next[idx] = { ...next[idx], [subKey]: e.target.value };
                            updateItems(next);
                          }}
                          className="w-full rounded-lg border border-[#E8DCD0] bg-[#FFFDF9] px-2.5 py-1.5 text-[12.5px] focus:border-[#800020] focus:outline-none"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-xl font-semibold text-[#0F172A]">Website Content Editor</h1>
          <p className="text-[13px] text-slate-500">
            Select a page and section to update headings, copy, lists, SEO, and Media Library images.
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
            href={`${pageMeta.previewPath}?cms_preview=1`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E8DCD0] bg-white px-4 py-2 text-[13px] font-medium text-[#59061A] hover:bg-[#FDF9F3]"
          >
            <Eye className="h-4 w-4" />
            Preview Draft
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

      {activePage === 'product-images' ? (
        <ProductImagesManager />
      ) : loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#800020]" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Panel: Searchable Page Sections with Drag & Drop Ordering */}
          <div className="space-y-2.5 rounded-2xl border border-[#E8DCD0] bg-white p-4 lg:col-span-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#800020]">
                {pageMeta.label} Sections ({filteredSections.length})
              </span>
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={sectionSearch}
                onChange={(e) => setSectionSearch(e.target.value)}
                placeholder="Filter sections..."
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] pl-8 pr-3 py-1.5 text-[12.5px] focus:border-[#800020] focus:outline-none"
              />
            </div>
            {filteredSections.map((sec, idx) => (
              <div
                key={sec.section_key}
                draggable={!sectionSearch}
                onDragStart={() => setDragIndex(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => void handleDropSection(idx)}
                onClick={() => handleSafeSectionClick(sec)}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-3 transition-colors ${
                  selectedKey === sec.section_key
                    ? 'border-[#800020] bg-[#FDF2F4]'
                    : 'border-[#F1E7DC] hover:bg-[#FFFDF9]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  {!sectionSearch && <GripVertical className="h-3.5 w-3.5 shrink-0 text-slate-300" />}
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium text-[#0F172A]">{sec.title}</div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                      <span>{sec.is_enabled ? 'Visible' : 'Hidden'}</span>
                      {sec.published_at ? (
                        <span className="text-emerald-700">• Published</span>
                      ) : (
                        <span className="text-slate-400">• Default</span>
                      )}
                      {sec.draft && <span className="font-medium text-amber-700">• Unsaved Draft</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-0.5" onClick={(e) => e.stopPropagation()}>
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
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-[16px] font-semibold text-[#0F172A]">{sectionTitle}</h2>
                      {isDirty && (
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
                          Unsaved changes
                        </span>
                      )}
                      {currentSection.updated_at && (
                        <span className="text-[11px] text-slate-400">
                          Last updated: {currentSection.updated_at}
                        </span>
                      )}
                    </div>
                    <span className="text-[11.5px] text-slate-500">
                      Controls &ldquo;{sectionTitle}&rdquo; on {pageMeta.label}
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
                    if (isListField(val)) {
                      return renderListEditor(key, val);
                    }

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
                            <div className="flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => void openMediaPicker(key)}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#E8DCD0] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#59061A] hover:bg-[#FDF2F4]"
                              >
                                <FolderOpen className="h-3 w-3" /> Media Library
                              </button>
                              <div className="flex rounded-lg bg-white p-0.5 text-[11.5px]">
                                <button
                                  type="button"
                                  onClick={() => setImageMode((m) => ({ ...m, [key]: 'url' }))}
                                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 ${
                                    mode === 'url' ? 'bg-[#800020] text-white' : 'text-slate-600'
                                  }`}
                                >
                                  <Link2 className="h-3 w-3" /> URL
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setImageMode((m) => ({ ...m, [key]: 'upload' }))}
                                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 ${
                                    mode === 'upload' ? 'bg-[#800020] text-white' : 'text-slate-600'
                                  }`}
                                >
                                  <Upload className="h-3 w-3" /> Upload
                                </button>
                              </div>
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
                      {saving ? 'Publishing...' : 'Publish Changes'}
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

      {/* Media Library Picker Modal */}
      {pickerField && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between border-b border-[#E8DCD0] px-5 py-3.5">
              <h3 className="text-[15px] font-semibold text-[#0F172A]">
                Select Image from Media Library
              </h3>
              <button
                type="button"
                onClick={() => setPickerField(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="border-b border-[#F1E7DC] px-5 py-2.5">
              <input
                type="text"
                value={mediaSearch}
                onChange={(e) => setMediaSearch(e.target.value)}
                placeholder="Search media by title, folder, or path..."
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] px-3.5 py-2 text-[13px] focus:border-[#800020] focus:outline-none"
              />
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              {mediaLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-6 w-6 animate-spin text-[#800020]" />
                </div>
              ) : filteredMedia.length === 0 ? (
                <p className="py-10 text-center text-[13px] text-slate-500">
                  No uploaded images found in Media Library.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {filteredMedia.map((asset) => (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => {
                        if (pickerField.includes('::')) {
                          const [fKey, idxStr, sKey] = pickerField.split('::');
                          const itemIdx = Number(idxStr);
                          setFormFields((prev) => {
                            try {
                              const arr = JSON.parse(prev[fKey] || '[]');
                              if (Array.isArray(arr) && arr[itemIdx]) {
                                arr[itemIdx] = { ...arr[itemIdx], [sKey]: asset.file_path };
                                return { ...prev, [fKey]: JSON.stringify(arr) };
                              }
                            } catch {
                              // ignore
                            }
                            return prev;
                          });
                        } else {
                          setFormFields((prev) => ({ ...prev, [pickerField]: asset.file_path }));
                        }
                        setPickerField(null);
                        setFeedback({ type: 'success', text: 'Image selected from Media Library.' });
                      }}
                      className="group overflow-hidden rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] text-left transition hover:border-[#800020]"
                    >
                      <div className="aspect-video w-full bg-[#FAF4EC] overflow-hidden">
                        <img
                          src={asset.file_path}
                          alt={asset.alt_text || asset.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="p-2">
                        <div className="truncate text-[11.5px] font-medium text-[#0F172A]">{asset.title}</div>
                        <div className="truncate text-[10px] text-slate-400">{asset.folder}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
