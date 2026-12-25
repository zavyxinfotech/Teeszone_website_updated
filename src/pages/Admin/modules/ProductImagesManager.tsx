import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FolderOpen,
  Loader2,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  deleteMediaAsset,
  fetchAdminProducts,
  fetchMediaAssets,
  updateMediaAsset,
  uploadMediaAsset,
} from '@/services/adminV2Service';
import { ProductManagement } from './ProductManagement';
import type { AdminProductRecord, MediaAssetRecord } from '@/types/adminDashboard';

const PRODUCT_IMAGE_CATEGORIES = [
  { key: 'all', label: 'All Product Pages', folder: 'products', matchTokens: [''] },
  { key: 'corporate-polo', label: 'Corporate Polo T-Shirts', folder: 'products-corporate-polo', matchTokens: ['polo', 'aerosoft', 'corporate-polo'] },
  { key: 'corporate-uniforms', label: 'Corporate Uniforms', folder: 'products-corporate-uniforms', matchTokens: ['corporate-uniform', 'workwear', 'uniform'] },
  { key: 'blank-tshirts', label: 'Blank T-Shirts', folder: 'products-blank-tshirts', matchTokens: ['blank', 'oversized', 'hoodie', 'crewneck'] },
  { key: 'school-uniforms', label: 'School Uniforms', folder: 'products-school-uniforms', matchTokens: ['school', 'junior', 'house'] },
  { key: 'promotional', label: 'Promotional Apparel', folder: 'products-promotional', matchTokens: ['promo', 'event'] },
  { key: 'sportswear', label: 'Sportswear', folder: 'products-sportswear', matchTokens: ['sport', 'jersey', 'athletic'] },
];

export const ProductImagesManager: React.FC = () => {
  const [subTab, setSubTab] = useState<'images' | 'catalog'>('images');
  const [assets, setAssets] = useState<MediaAssetRecord[]>([]);
  const [products, setProducts] = useState<AdminProductRecord[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selected, setSelected] = useState<MediaAssetRecord | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAlt, setEditAlt] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [mediaRes, prodRes] = await Promise.all([
        fetchMediaAssets('all', ''),
        fetchAdminProducts().catch(() => ({ products: [] as AdminProductRecord[] })),
      ]);
      const productAssets = mediaRes.assets.filter(
        (a) =>
          a.folder === 'products' ||
          a.folder.startsWith('products-') ||
          a.file_path.includes('/products/')
      );
      setAssets(productAssets);
      setProducts(prodRes.products || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const currentCatMeta =
    PRODUCT_IMAGE_CATEGORIES.find((c) => c.key === activeCategory) || PRODUCT_IMAGE_CATEGORIES[0];

  const filteredAssets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assets.filter((a) => {
      if (activeCategory !== 'all') {
        const hay = `${a.folder} ${a.title} ${a.file_path}`.toLowerCase();
        const folderMatch = a.folder === currentCatMeta.folder;
        const tokenMatch = currentCatMeta.matchTokens.some((t) => t && hay.includes(t));
        if (!folderMatch && !tokenMatch) return false;
      }
      if (q) {
        const hay = `${a.title} ${a.alt_text || ''} ${a.file_path}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [assets, activeCategory, currentCatMeta, search]);

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    replaceId?: number,
    variant: 'desktop' | 'mobile' = 'desktop'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', currentCatMeta.folder);
      fd.append('title', file.name.replace(/\.[^.]+$/, ''));
      if (replaceId) {
        fd.append('replaceId', String(replaceId));
        fd.append('variant', variant);
      }
      const res = await uploadMediaAsset(fd);
      setFeedback({ type: 'success', text: res.message || 'Product image uploaded in WebP format.' });
      await loadData();
    } catch (err) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Upload failed.' });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSaveMeta = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    try {
      await updateMediaAsset({
        id: selected.id,
        title: editTitle,
        altText: editAlt,
        folder: selected.folder,
      });
      setFeedback({ type: 'success', text: 'Product image details updated.' });
      setSelected(null);
      await loadData();
    } catch (err) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Update failed.' });
    }
  };

  const handleDelete = async (asset: MediaAssetRecord) => {
    if (!window.confirm(`Delete product image "${asset.title}"?`)) return;
    try {
      await deleteMediaAsset(asset.id);
      setFeedback({ type: 'success', text: 'Product image deleted.' });
      if (selected?.id === asset.id) setSelected(null);
      await loadData();
    } catch (err) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Deletion blocked: image is in use.' });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-lg font-semibold text-[#0F172A]">
            Product Images Management
          </h2>
          <p className="text-[12.5px] text-slate-500">
            Manage product images for all 6 product &amp; category pages separately from page copy. Raster uploads convert to WebP automatically.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-[#E8DCD0] bg-white p-1 text-[12px]">
            <button
              type="button"
              onClick={() => setSubTab('images')}
              className={`rounded-lg px-3 py-1 font-medium ${subTab === 'images' ? 'bg-[#800020] text-white' : 'text-slate-600'}`}
            >
              Product Images
            </button>
            <button
              type="button"
              onClick={() => setSubTab('catalog')}
              className={`rounded-lg px-3 py-1 font-medium ${subTab === 'catalog' ? 'bg-[#800020] text-white' : 'text-slate-600'}`}
            >
              Product Catalog &amp; Specs
            </button>
          </div>
          {subTab === 'images' && (
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]">
              <Upload className="h-4 w-4" />
              <span>{uploading ? 'Uploading...' : `Upload to ${currentCatMeta.label}`}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
                className="hidden"
                onChange={(e) => void handleUpload(e)}
              />
            </label>
          )}
        </div>
      </div>

      {subTab === 'catalog' ? (
        <ProductManagement />
      ) : (
        <>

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

      {/* 6 Category Tabs + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DCD0] bg-white p-3">
        <div className="flex flex-wrap gap-1.5">
          {PRODUCT_IMAGE_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCategory(cat.key)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[12px] font-medium transition ${
                activeCategory === cat.key
                  ? 'bg-[#800020] text-white'
                  : 'text-slate-600 hover:bg-[#FDF9F3]'
              }`}
            >
              <FolderOpen className="h-3.5 w-3.5" />
              {cat.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-60">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product images..."
            className="w-full rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] py-1.5 pl-8 pr-3 text-[12.5px]"
          />
        </div>
      </div>

      {/* Associated Products Summary */}
      {products.length > 0 && (
        <div className="rounded-2xl border border-[#E8DCD0] bg-[#FFFDF9] px-4 py-2.5 text-[12px] text-slate-600">
          <span className="font-semibold text-[#800020]">Active Catalog Products: </span>
          {products.map((p) => p.name).join(' • ')}
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-14">
          <Loader2 className="h-7 w-7 animate-spin text-[#800020]" />
        </div>
      ) : filteredAssets.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D9C7B8] bg-white py-14 text-center text-[13px] text-slate-500">
          No product images match this category filter yet.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              onClick={() => {
                setSelected(asset);
                setEditTitle(asset.title);
                setEditAlt(asset.alt_text || '');
              }}
              className={`group cursor-pointer overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-0.5 ${
                selected?.id === asset.id
                  ? 'border-[#800020] ring-2 ring-[#800020]/20'
                  : 'border-[#E8DCD0] hover:border-[#800020]/50'
              }`}
            >
              <div className="aspect-square overflow-hidden bg-[#FDF9F3] p-2">
                <img
                  src={asset.file_path}
                  alt={asset.alt_text || asset.title}
                  className="h-full w-full rounded-lg object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-2.5">
                <div className="truncate text-[12.5px] font-medium text-[#0F172A]">{asset.title}</div>
                <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{asset.width && asset.height ? `${asset.width}×${asset.height}` : asset.folder}</span>
                  <span>{asset.file_size ? `${Math.round(asset.file_size / 1024)} KB` : ''}</span>
                </div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {asset.mime_type && (
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] uppercase text-slate-600">
                      {asset.mime_type.replace('image/', '')}
                    </span>
                  )}
                  {asset.used_in && asset.used_in.length > 0 && (
                    <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
                      {asset.used_in.length} ref{asset.used_in.length > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Inspector */}
      {selected && (
        <form onSubmit={handleSaveMeta} className="rounded-2xl border border-[#E8DCD0] bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={selected.file_path}
                alt={selected.alt_text || selected.title}
                className="h-14 w-14 rounded-xl border border-[#E8DCD0] object-cover"
              />
              <div>
                <h3 className="text-[15px] font-semibold text-[#0F172A]">Edit Product Image</h3>
                <p className="text-[11.5px] text-slate-500">
                  {selected.mime_type} • {selected.width}×{selected.height}px •{' '}
                  {selected.file_size ? `${Math.round(selected.file_size / 1024)} KB` : ''}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => void handleDelete(selected)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-[12px] text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Title</label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Alt Text (SEO &amp; Accessibility)</label>
              <input
                type="text"
                value={editAlt}
                onChange={(e) => setEditAlt(e.target.value)}
                className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
            </div>
          </div>
          <div className="rounded-xl bg-[#FCF7F1] p-3 text-[12px] space-y-1">
            <div>
              <span className="font-medium text-slate-600">Delivery URL: </span>
              <code className="break-all text-[#59061A]">{selected.file_path}</code>
            </div>
            <div>
              <span className="font-medium text-slate-600">S3 Object Key: </span>
              <code className="break-all text-slate-700">
                {selected.s3_key || 'Local asset (pending S3 sync)'}
              </code>
            </div>
            {selected.used_in && selected.used_in.length > 0 && (
              <div>
                <span className="font-medium text-emerald-800">Referenced in: </span>
                <span className="text-emerald-700">{selected.used_in.join(' • ')}</span>
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[12.5px]">
            <label className="cursor-pointer rounded-lg border border-[#E8DCD0] px-3 py-1.5 hover:bg-[#FDF9F3]">
              Replace Desktop Image
              <input type="file" accept="image/*" className="hidden" onChange={(e) => void handleUpload(e, selected.id, 'desktop')} />
            </label>
            <label className="cursor-pointer rounded-lg border border-[#E8DCD0] px-3 py-1.5 hover:bg-[#FDF9F3]">
              {selected.mobile_file_path ? 'Replace Mobile Image' : 'Upload Mobile Variant'}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => void handleUpload(e, selected.id, 'mobile')} />
            </label>
            <button
              type="submit"
              className="ml-auto rounded-xl bg-[#800020] px-4 py-2 font-medium text-white hover:bg-[#59061A]"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}
        </>
      )}
    </div>
  );
};
