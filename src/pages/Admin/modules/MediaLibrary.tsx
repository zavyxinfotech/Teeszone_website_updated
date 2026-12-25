import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FolderOpen, Loader2, Search, Trash2, Upload } from 'lucide-react';
import {
  deleteMediaAsset,
  fetchMediaAssets,
  updateMediaAsset,
  uploadMediaAsset,
} from '@/services/adminV2Service';
import type { MediaAssetRecord } from '@/types/adminDashboard';

const DEFAULT_FOLDERS = [
  'all',
  'home',
  'products',
  'gallery',
  'school-uniforms',
  'corporate-uniforms',
  'banners',
  'about',
  'general',
];

export const MediaLibrary: React.FC = () => {
  const [assets, setAssets] = useState<MediaAssetRecord[]>([]);
  const [folder, setFolder] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadFolder, setUploadFolder] = useState('general');
  const [selected, setSelected] = useState<MediaAssetRecord | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAlt, setEditAlt] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchMediaAssets(folder, search);
      setAssets(res.assets);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [folder]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, replaceId?: number, variant = 'desktop') => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', uploadFolder);
      fd.append('title', file.name.replace(/\.[^.]+$/, ''));
      if (replaceId) {
        fd.append('replaceId', String(replaceId));
        fd.append('variant', variant);
      }
      const res = await uploadMediaAsset(fd);
      setMessage(res.message);
      await load();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSaveMeta = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    await updateMediaAsset({
      id: selected.id,
      title: editTitle,
      altText: editAlt,
      folder: selected.folder,
    });
    setMessage('Image metadata updated.');
    setSelected(null);
    await load();
  };

  const handleDelete = async (asset: MediaAssetRecord) => {
    if (!window.confirm(`Delete "${asset.title}"?`)) return;
    try {
      await deleteMediaAsset(asset.id);
      setMessage('Image deleted.');
      if (selected?.id === asset.id) setSelected(null);
      await load();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Unable to delete image.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-xl font-semibold text-[#0F172A]">Media & Image Library</h1>
          <p className="text-[13px] text-slate-500">
            Upload, replace desktop/mobile variants, manage alt text, and organize website images.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={uploadFolder}
            onChange={(e) => setUploadFolder(e.target.value)}
            className="rounded-xl border border-[#E8DCD0] bg-white px-3 py-2 text-[12.5px]"
          >
            {DEFAULT_FOLDERS.filter((f) => f !== 'all').map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]">
            <Upload className="h-4 w-4" />
            <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
            <input type="file" accept="image/*" className="hidden" onChange={(e) => void handleUpload(e)} />
          </label>
        </div>
      </div>

      {message && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-800">
          {message}
        </div>
      )}

      {/* Folder Tabs + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DCD0] bg-white p-3">
        <div className="flex flex-wrap gap-1.5">
          {DEFAULT_FOLDERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFolder(f)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[12.5px] font-medium ${
                folder === f ? 'bg-[#800020] text-white' : 'text-slate-600 hover:bg-[#FDF9F3]'
              }`}
            >
              <FolderOpen className="h-3.5 w-3.5" />
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && void load()}
            placeholder="Search images..."
            className="w-full rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] py-1.5 pl-9 pr-3 text-[13px]"
          />
        </div>
      </div>

      {/* Asset Grid */}
      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#800020]" />
        </div>
      ) : assets.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D9C7B8] bg-white py-16 text-center text-[13.5px] text-slate-500">
          No uploaded images in this folder yet. Upload your first image above.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {assets.map((asset, idx) => (
            <motion.div
              key={asset.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.025, 0.25), ease: [0.22, 1, 0.36, 1] }}
              onClick={() => {
                setSelected(asset);
                setEditTitle(asset.title);
                setEditAlt(asset.alt_text || '');
              }}
              className={`group cursor-pointer overflow-hidden rounded-2xl border bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs ${
                selected?.id === asset.id ? 'border-[#800020] ring-2 ring-[#800020]/20' : 'border-[#E8DCD0] hover:border-[#800020]/50'
              }`}
            >
              <div className="aspect-square overflow-hidden bg-[#FDF9F3] p-2">
                <img
                  src={asset.file_path}
                  alt={asset.alt_text || asset.title}
                  className="h-full w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3">
                <div className="truncate text-[13px] font-medium text-[#0F172A]">{asset.title}</div>
                <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{asset.width && asset.height ? `${asset.width}×${asset.height}` : asset.folder}</span>
                  <span>{asset.file_size ? `${Math.round(asset.file_size / 1024)} KB` : ''}</span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-1">
                  <span className="rounded bg-[#FDF9F3] px-1.5 py-0.5 text-[10px] font-medium text-[#800020]">
                    {asset.folder}
                  </span>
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
            </motion.div>
          ))}
        </div>
      )}

      {/* Selected Asset Inspector */}
      {selected && (
        <form onSubmit={handleSaveMeta} className="rounded-2xl border border-[#E8DCD0] bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={selected.file_path}
                alt={selected.alt_text || selected.title}
                className="h-14 w-14 rounded-xl border border-[#E8DCD0] bg-[#FDF9F3] object-cover"
              />
              <div>
                <h2 className="text-[15px] font-semibold text-[#0F172A]">Edit Image Details</h2>
                <p className="text-[11.5px] text-slate-500">
                  {selected.mime_type || 'image'} •{' '}
                  {selected.width && selected.height ? `${selected.width}×${selected.height}px` : 'dimensions unknown'} •{' '}
                  {selected.file_size ? `${Math.round(selected.file_size / 1024)} KB` : ''} • Uploaded {selected.created_at}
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
              <label className="mb-1 block text-xs font-medium text-slate-600">Alt Text (SEO & Accessibility)</label>
              <input
                type="text"
                value={editAlt}
                onChange={(e) => setEditAlt(e.target.value)}
                className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2 rounded-xl bg-[#FCF7F1] p-3 text-[12px] sm:grid-cols-2">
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
              <div className="sm:col-span-2">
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
    </div>
  );
};
