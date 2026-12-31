import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  FolderPlus,
  Loader2,
  Maximize2,
  Pencil,
  Plus,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  deleteClientReview,
  deleteGalleryCategory,
  deleteGalleryItem,
  fetchAdminGallery,
  reorderGalleryItems,
  saveClientReview,
  saveGalleryCategory,
  saveGalleryItem,
  uploadMediaAsset,
} from '@/services/adminV2Service';
import { clearCmsCache } from '@/hooks/useCmsContent';
import type { ClientReviewRecord, GalleryItemRecord } from '@/types/adminDashboard';

interface GalleryCategoryRow {
  id: number;
  slug: string;
  name: string;
  sort_order: number;
  is_visible?: boolean | number;
}

export const GalleryManagement: React.FC = () => {
  const [tab, setTab] = useState<'items' | 'categories' | 'reviews'>('items');
  const [categories, setCategories] = useState<GalleryCategoryRow[]>([]);
  const [items, setItems] = useState<GalleryItemRecord[]>([]);
  const [reviews, setReviews] = useState<ClientReviewRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string>('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [previewImage, setPreviewImage] = useState<{ url: string; title: string; subtitle?: string } | null>(null);

  const [newCategory, setNewCategory] = useState({
    id: 0,
    name: '',
    slug: '',
    sortOrder: 0,
    isVisible: true,
  });

  const [newItem, setNewItem] = useState({
    id: 0,
    title: '',
    categorySlug: 'manufacturing',
    imageUrl: '',
    description: '',
    isEnabled: true,
    sortOrder: 0,
  });

  const [newReview, setNewReview] = useState({
    id: 0,
    clientName: '',
    organization: '',
    rating: 5,
    reviewText: '',
    avatarUrl: '',
    isEnabled: true,
    sortOrder: 0,
  });

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminGallery();
      setCategories(res.categories || []);
      setItems(res.items || []);
      setReviews(res.reviews || []);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to load gallery data.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const handleUploadImage = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'gallery' | 'review'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 6 * 1024 * 1024) {
      setFeedback({ type: 'error', text: 'File exceeds 6 MB limit. Please upload a smaller image.' });
      e.target.value = '';
      return;
    }
    setUploading(true);
    setUploadProgress(`Uploading ${file.name} to AWS S3...`);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', target === 'gallery' ? 'gallery' : 'gallery-reviews');
      fd.append('title', file.name.replace(/\.[^.]+$/, ''));
      const res = await uploadMediaAsset(fd);
      if (res.url) {
        if (target === 'gallery') {
          setNewItem((prev) => ({ ...prev, imageUrl: res.url }));
        } else {
          setNewReview((prev) => ({ ...prev, avatarUrl: res.url }));
        }
        setFeedback({ type: 'success', text: 'Image optimised to WebP and uploaded successfully.' });
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Image upload failed.',
      });
    } finally {
      setUploading(false);
      setUploadProgress('');
      e.target.value = '';
    }
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    try {
      await saveGalleryCategory({
        id: newCategory.id,
        name: newCategory.name,
        slug: newCategory.slug || undefined,
        sortOrder: newCategory.id > 0 ? newCategory.sortOrder : categories.length + 1,
        isVisible: newCategory.isVisible,
      });
      clearCmsCache();
      setFeedback({
        type: 'success',
        text: newCategory.id > 0 ? 'Gallery category updated.' : 'Gallery category added.',
      });
      setNewCategory({ id: 0, name: '', slug: '', sortOrder: 0, isVisible: true });
      await load();
    } catch (err) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Failed to save category.' });
    }
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    try {
      await saveGalleryItem({
        id: newItem.id,
        title: newItem.title,
        categorySlug: newItem.categorySlug,
        imageUrl: newItem.imageUrl,
        description: newItem.description,
        isEnabled: newItem.isEnabled,
        sortOrder: newItem.id > 0 ? newItem.sortOrder : items.length + 1,
      });
      clearCmsCache();
      setFeedback({
        type: 'success',
        text: newItem.id > 0 ? 'Gallery item updated.' : 'Gallery item added.',
      });
      setNewItem({
        id: 0,
        title: '',
        categorySlug: categories[0]?.slug || 'manufacturing',
        imageUrl: '',
        description: '',
        isEnabled: true,
        sortOrder: 0,
      });
      await load();
    } catch (err) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Failed to save gallery item.' });
    }
  };

  const handleMoveItem = async (idx: number, direction: -1 | 1) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(idx, 1);
    next.splice(targetIdx, 0, moved);
    setItems(next);
    try {
      await reorderGalleryItems(next.map((it) => it.id));
      clearCmsCache();
      setFeedback({ type: 'success', text: 'Gallery display order updated.' });
      await load();
    } catch (err) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Failed to reorder items.' });
    }
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    try {
      await saveClientReview({
        id: newReview.id,
        clientName: newReview.clientName,
        organization: newReview.organization,
        rating: newReview.rating,
        reviewText: newReview.reviewText,
        avatarUrl: newReview.avatarUrl,
        isEnabled: newReview.isEnabled,
        sortOrder: newReview.id > 0 ? newReview.sortOrder : reviews.length + 1,
      });
      clearCmsCache();
      setFeedback({
        type: 'success',
        text: newReview.id > 0 ? 'Client review updated.' : 'Client review added.',
      });
      setNewReview({
        id: 0,
        clientName: '',
        organization: '',
        rating: 5,
        reviewText: '',
        avatarUrl: '',
        isEnabled: true,
        sortOrder: 0,
      });
      await load();
    } catch (err) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Failed to save review.' });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-xl font-semibold text-[#0F172A]">Gallery &amp; Reviews</h1>
          <p className="text-[13px] text-slate-500">
            Manage gallery categories, AWS S3 showcase images, and verified client testimonials.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#E8DCD0] bg-white p-1">
          <button
            type="button"
            onClick={() => setTab('items')}
            className={`rounded-lg px-3 py-1.5 text-[12.5px] font-medium ${tab === 'items' ? 'bg-[#800020] text-white' : 'text-slate-600'}`}
          >
            Gallery Items ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('categories')}
            className={`rounded-lg px-3 py-1.5 text-[12.5px] font-medium ${tab === 'categories' ? 'bg-[#800020] text-white' : 'text-slate-600'}`}
          >
            Categories ({categories.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('reviews')}
            className={`rounded-lg px-3 py-1.5 text-[12.5px] font-medium ${tab === 'reviews' ? 'bg-[#800020] text-white' : 'text-slate-600'}`}
          >
            Client Reviews ({reviews.length})
          </button>
        </div>
      </div>

      {uploadProgress && (
        <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-[13px] text-amber-800">
          <Loader2 className="h-4 w-4 animate-spin shrink-0" />
          <span>{uploadProgress}</span>
        </div>
      )}

      {feedback && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-[13px] ${
            feedback.type === 'error'
              ? 'border-red-200 bg-red-50 text-red-700'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800'
          }`}
        >
          {feedback.type === 'error' ? (
            <AlertCircle className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#800020]" />
        </div>
      ) : tab === 'categories' ? (
        <div className="space-y-5">
          <form onSubmit={handleSaveCategory} className="space-y-3 rounded-2xl border border-[#E8DCD0] bg-white p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[13.5px] font-semibold text-[#0F172A]">
                {newCategory.id > 0 ? 'Edit Gallery Category' : 'Add Gallery Category'}
              </h2>
              {newCategory.id > 0 && (
                <button
                  type="button"
                  onClick={() => setNewCategory({ id: 0, name: '', slug: '', sortOrder: 0, isVisible: true })}
                  className="inline-flex items-center gap-1 text-[12px] text-slate-500 hover:text-[#800020]"
                >
                  <X className="h-3.5 w-3.5" /> Cancel Edit
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                required
                type="text"
                placeholder="Category Name (e.g. Manufacturing & Facility)"
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
              <input
                type="text"
                placeholder="Slug (auto-generated if blank)"
                value={newCategory.slug}
                onChange={(e) => setNewCategory({ ...newCategory, slug: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]"
              >
                <FolderPlus className="h-4 w-4" /> {newCategory.id > 0 ? 'Update Category' : 'Add Category'}
              </button>
            </div>
          </form>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8DCD0] bg-white p-4"
              >
                <div className="min-w-0">
                  <div className="truncate text-[14px] font-medium text-[#0F172A]">{cat.name}</div>
                  <div className="text-[11.5px] text-slate-500">
                    slug: <code className="text-[#800020]">{cat.slug}</code> • Order #{cat.sort_order}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setNewCategory({
                        id: cat.id,
                        name: cat.name,
                        slug: cat.slug,
                        sortOrder: cat.sort_order,
                        isVisible: cat.is_visible !== false && cat.is_visible !== 0,
                      })
                    }
                    className="rounded-lg p-1.5 text-slate-600 hover:bg-[#FDF9F3]"
                    title="Edit Category"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (window.confirm(`Delete category "${cat.name}"? Existing items in this category will remain in the database.`)) {
                        await deleteGalleryCategory(cat.id);
                        clearCmsCache();
                        setFeedback({ type: 'success', text: 'Gallery category deleted.' });
                        await load();
                      }
                    }}
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                    title="Delete Category"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : tab === 'items' ? (
        <div className="space-y-5">
          <form onSubmit={handleSaveItem} className="space-y-3 rounded-2xl border border-[#E8DCD0] bg-white p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[13.5px] font-semibold text-[#0F172A]">
                {newItem.id > 0 ? 'Edit Gallery Item' : 'Add Gallery Item'}
              </h2>
              {newItem.id > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setNewItem({
                      id: 0,
                      title: '',
                      categorySlug: categories[0]?.slug || 'manufacturing',
                      imageUrl: '',
                      description: '',
                      isEnabled: true,
                      sortOrder: 0,
                    })
                  }
                  className="inline-flex items-center gap-1 text-[12px] text-slate-500 hover:text-[#800020]"
                >
                  <X className="h-3.5 w-3.5" /> Cancel Edit
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                required
                type="text"
                placeholder="Project / Image Title"
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
              <input
                required
                type="text"
                placeholder="Image URL or upload to S3"
                value={newItem.imageUrl}
                onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
              <select
                value={newItem.categorySlug}
                onChange={(e) => setNewItem({ ...newItem, categorySlug: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] bg-white px-3 py-2 text-[13px]"
              >
                {categories.length > 0 ? (
                  categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))
                ) : (
                  <option value="manufacturing">Manufacturing &amp; Facility</option>
                )}
              </select>
              <div className="flex gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E8DCD0] bg-[#FDF9F3] px-3 py-2 text-[12.5px] font-medium text-[#59061A] hover:bg-[#FDF2F4]">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploading ? '...' : newItem.id > 0 ? 'Replace' : 'Upload'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleUploadImage(e, 'gallery')}
                  />
                </label>
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]"
                >
                  <Plus className="h-4 w-4" /> {newItem.id > 0 ? 'Update' : 'Add Item'}
                </button>
              </div>
            </div>
            <input
              type="text"
              placeholder="Description (optional)"
              value={newItem.description}
              onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
              className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
            />
          </form>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item, idx) => (
              <div key={item.id} className="overflow-hidden rounded-2xl border border-[#E8DCD0] bg-white flex flex-col">
                <div className="relative group">
                  <img src={item.image_url} alt={item.title} className="h-40 w-full object-cover bg-[#FDF9F3]" />
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewImage({
                        url: item.image_url,
                        title: item.title,
                        subtitle: `${item.category_slug} • ${item.description || ''}`,
                      })
                    }
                    className="absolute right-2 top-2 rounded-lg bg-black/55 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100"
                    title="Preview image"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex flex-1 flex-col justify-between p-3 space-y-2">
                  <div>
                    <div className="truncate text-[13.5px] font-medium text-[#0F172A]">{item.title}</div>
                    <div className="text-[11px] text-slate-500">
                      {item.category_slug} • Order #{item.sort_order}
                    </div>
                    {item.description && (
                      <p className="mt-1 line-clamp-2 text-[11.5px] text-slate-600">{item.description}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-between border-t border-[#F1E7DC] pt-2">
                    <button
                      type="button"
                      onClick={async () => {
                        await saveGalleryItem({
                          id: item.id,
                          title: item.title,
                          description: item.description || '',
                          categorySlug: item.category_slug,
                          imageUrl: item.image_url,
                          isEnabled: !item.is_enabled,
                          sortOrder: item.sort_order,
                        });
                        clearCmsCache();
                        await load();
                      }}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-slate-600 hover:bg-[#FDF9F3]"
                    >
                      {item.is_enabled ? (
                        <Eye className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <EyeOff className="h-3.5 w-3.5 text-slate-400" />
                      )}
                      {item.is_enabled ? 'Visible' : 'Hidden'}
                    </button>
                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => void handleMoveItem(idx, -1)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-[#FDF9F3] disabled:opacity-30"
                        title="Move up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === items.length - 1}
                        onClick={() => void handleMoveItem(idx, 1)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-[#FDF9F3] disabled:opacity-30"
                        title="Move down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setNewItem({
                            id: item.id,
                            title: item.title,
                            categorySlug: item.category_slug,
                            imageUrl: item.image_url,
                            description: item.description || '',
                            isEnabled: Boolean(item.is_enabled),
                            sortOrder: item.sort_order,
                          })
                        }
                        className="rounded-lg p-1.5 text-slate-600 hover:bg-[#FDF9F3]"
                        title="Edit"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (window.confirm(`Delete "${item.title}"?`)) {
                            await deleteGalleryItem(item.id);
                            clearCmsCache();
                            setFeedback({ type: 'success', text: 'Gallery item deleted.' });
                            await load();
                          }
                        }}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <form onSubmit={handleSaveReview} className="space-y-3 rounded-2xl border border-[#E8DCD0] bg-white p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[13.5px] font-semibold text-[#0F172A]">
                {newReview.id > 0 ? 'Edit Client Review' : 'Add Client Review'}
              </h2>
              {newReview.id > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setNewReview({
                      id: 0,
                      clientName: '',
                      organization: '',
                      rating: 5,
                      reviewText: '',
                      avatarUrl: '',
                      isEnabled: true,
                      sortOrder: 0,
                    })
                  }
                  className="inline-flex items-center gap-1 text-[12px] text-slate-500 hover:text-[#800020]"
                >
                  <X className="h-3.5 w-3.5" /> Cancel Edit
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                required
                type="text"
                placeholder="Client Name"
                value={newReview.clientName}
                onChange={(e) => setNewReview({ ...newReview, clientName: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
              <input
                type="text"
                placeholder="Designation / Company / School"
                value={newReview.organization}
                onChange={(e) => setNewReview({ ...newReview, organization: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
              <select
                value={newReview.rating}
                onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} Stars
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E8DCD0] bg-[#FDF9F3] px-3 py-2 text-[12.5px] font-medium text-[#59061A] hover:bg-[#FDF2F4]">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploading ? '...' : 'Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleUploadImage(e, 'review')}
                  />
                </label>
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]"
                >
                  <Plus className="h-4 w-4" /> {newReview.id > 0 ? 'Update' : 'Add Review'}
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                required
                type="text"
                placeholder="Review Quote"
                value={newReview.reviewText}
                onChange={(e) => setNewReview({ ...newReview, reviewText: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px] sm:col-span-2"
              />
              <input
                type="text"
                placeholder="Client Avatar / Image URL (optional)"
                value={newReview.avatarUrl}
                onChange={(e) => setNewReview({ ...newReview, avatarUrl: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
            </div>
          </form>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {reviews.map((rev) => (
              <div key={rev.id} className="flex justify-between gap-3 rounded-2xl border border-[#E8DCD0] bg-white p-4">
                <div className="flex gap-3 min-w-0">
                  {rev.avatar_url && (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewImage({
                          url: rev.avatar_url!,
                          title: rev.client_name,
                          subtitle: rev.organization || 'Verified Client',
                        })
                      }
                      className="shrink-0"
                    >
                      <img
                        src={rev.avatar_url}
                        alt={rev.client_name}
                        className="h-12 w-12 rounded-full border border-[#E8DCD0] object-cover"
                      />
                    </button>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-[11px] text-slate-400">Order #{rev.sort_order}</span>
                    </div>
                    <p className="mt-1.5 text-[13px] text-slate-700">“{rev.review_text}”</p>
                    <div className="mt-2 text-[12px] font-medium text-[#59061A]">
                      {rev.client_name} {rev.organization ? `— ${rev.organization}` : ''}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={async () => {
                      await saveClientReview({
                        id: rev.id,
                        clientName: rev.client_name,
                        organization: rev.organization || '',
                        rating: rev.rating,
                        reviewText: rev.review_text,
                        avatarUrl: rev.avatar_url || '',
                        isEnabled: !rev.is_enabled,
                        sortOrder: rev.sort_order ?? 0,
                      });
                      clearCmsCache();
                      await load();
                    }}
                    className="h-8 rounded-lg p-1.5 text-slate-600 hover:bg-[#FDF9F3]"
                    title={rev.is_enabled ? 'Disable review' : 'Enable review'}
                  >
                    {rev.is_enabled ? (
                      <Eye className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <EyeOff className="h-4 w-4 text-slate-400" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setNewReview({
                        id: rev.id,
                        clientName: rev.client_name,
                        organization: rev.organization || '',
                        rating: rev.rating,
                        reviewText: rev.review_text,
                        avatarUrl: rev.avatar_url || '',
                        isEnabled: Boolean(rev.is_enabled),
                        sortOrder: rev.sort_order ?? 0,
                      })
                    }
                    className="h-8 rounded-lg p-1.5 text-slate-600 hover:bg-[#FDF9F3]"
                    title="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (window.confirm(`Delete review by "${rev.client_name}"?`)) {
                        await deleteClientReview(rev.id);
                        clearCmsCache();
                        setFeedback({ type: 'success', text: 'Client review deleted.' });
                        await load();
                      }
                    }}
                    className="h-8 rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {previewImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-w-xl w-full rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute right-3 top-3 rounded-full bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200"
              aria-label="Close preview"
            >
              <X className="h-4 w-4" />
            </button>
            <img src={previewImage.url} alt={previewImage.title} className="max-h-[65vh] w-full rounded-xl object-contain bg-[#FDF9F3]" />
            <div className="mt-3">
              <div className="text-[14px] font-semibold text-[#0F172A]">{previewImage.title}</div>
              {previewImage.subtitle && <div className="text-[12px] text-slate-500">{previewImage.subtitle}</div>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
