import React, { useEffect, useState } from 'react';
import {
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  deleteClientReview,
  deleteGalleryItem,
  fetchAdminGallery,
  saveClientReview,
  saveGalleryItem,
  uploadMediaAsset,
} from '@/services/adminV2Service';
import type { ClientReviewRecord, GalleryItemRecord } from '@/types/adminDashboard';

export const GalleryManagement: React.FC = () => {
  const [tab, setTab] = useState<'items' | 'reviews'>('items');
  const [items, setItems] = useState<GalleryItemRecord[]>([]);
  const [reviews, setReviews] = useState<ClientReviewRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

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
      setItems(res.items);
      setReviews(res.reviews);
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
    setUploading(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', 'gallery');
      fd.append('title', file.name.replace(/\.[^.]+$/, ''));
      const res = await uploadMediaAsset(fd);
      if (res.url) {
        if (target === 'gallery') {
          setNewItem((prev) => ({ ...prev, imageUrl: res.url }));
        } else {
          setNewReview((prev) => ({ ...prev, avatarUrl: res.url }));
        }
        setFeedback('Image uploaded in WebP format.');
      }
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveGalleryItem({
      id: newItem.id,
      title: newItem.title,
      categorySlug: newItem.categorySlug,
      imageUrl: newItem.imageUrl,
      description: newItem.description,
      isEnabled: newItem.isEnabled,
      sortOrder: newItem.id > 0 ? newItem.sortOrder : items.length + 1,
    });
    setFeedback(newItem.id > 0 ? 'Gallery item updated.' : 'Gallery item added.');
    setNewItem({
      id: 0,
      title: '',
      categorySlug: 'manufacturing',
      imageUrl: '',
      description: '',
      isEnabled: true,
      sortOrder: 0,
    });
    await load();
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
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
    setFeedback(newReview.id > 0 ? 'Client review updated.' : 'Client review added.');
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
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-xl font-semibold text-[#0F172A]">Gallery &amp; Reviews</h1>
          <p className="text-[13px] text-slate-500">
            Manage manufacturing showcase images, project categories, and verified client testimonials.
          </p>
        </div>
        <div className="flex gap-1.5 rounded-xl border border-[#E8DCD0] bg-white p-1">
          <button
            type="button"
            onClick={() => setTab('items')}
            className={`rounded-lg px-3 py-1.5 text-[12.5px] font-medium ${tab === 'items' ? 'bg-[#800020] text-white' : 'text-slate-600'}`}
          >
            Gallery Items ({items.length})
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

      {feedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-800">
          {feedback}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#800020]" />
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
                      categorySlug: 'manufacturing',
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
                placeholder="Image URL or upload"
                value={newItem.imageUrl}
                onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
              <input
                type="text"
                placeholder="Category (e.g. manufacturing)"
                value={newItem.categorySlug}
                onChange={(e) => setNewItem({ ...newItem, categorySlug: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
              <div className="flex gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E8DCD0] bg-[#FDF9F3] px-3 py-2 text-[12.5px] font-medium text-[#59061A] hover:bg-[#FDF2F4]">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploading ? '...' : 'Upload'}</span>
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
            {items.map((item) => (
              <div key={item.id} className="overflow-hidden rounded-2xl border border-[#E8DCD0] bg-white flex flex-col">
                <img src={item.image_url} alt={item.title} className="h-40 w-full object-cover bg-[#FDF9F3]" />
                <div className="flex flex-1 flex-col justify-between p-3 space-y-2">
                  <div>
                    <div className="truncate text-[13.5px] font-medium text-[#0F172A]">{item.title}</div>
                    <div className="text-[11px] text-slate-500">{item.category_slug} • Order #{item.sort_order}</div>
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
                        await load();
                      }}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-slate-600 hover:bg-[#FDF9F3]"
                    >
                      {item.is_enabled ? <Eye className="h-3.5 w-3.5 text-emerald-600" /> : <EyeOff className="h-3.5 w-3.5 text-slate-400" />}
                      {item.is_enabled ? 'Visible' : 'Hidden'}
                    </button>
                    <div className="flex items-center gap-1">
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
                placeholder="Company / School"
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
                  <option key={r} value={r}>{r} Stars</option>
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
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                required
                type="text"
                placeholder="Review Quote"
                value={newReview.reviewText}
                onChange={(e) => setNewReview({ ...newReview, reviewText: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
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
                    <img
                      src={rev.avatar_url}
                      alt={rev.client_name}
                      className="h-12 w-12 shrink-0 rounded-full border border-[#E8DCD0] object-cover"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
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
                      if (window.confirm('Delete this review?')) {
                        await deleteClientReview(rev.id);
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
    </div>
  );
};
