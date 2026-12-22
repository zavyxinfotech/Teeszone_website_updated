import React, { useEffect, useState } from 'react';
import { Loader2, Plus, Star, Trash2 } from 'lucide-react';
import {
  deleteClientReview,
  deleteGalleryItem,
  fetchAdminGallery,
  saveClientReview,
  saveGalleryItem,
} from '@/services/adminV2Service';
import type { ClientReviewRecord, GalleryItemRecord } from '@/types/adminDashboard';

export const GalleryManagement: React.FC = () => {
  const [tab, setTab] = useState<'items' | 'reviews'>('items');
  const [items, setItems] = useState<GalleryItemRecord[]>([]);
  const [reviews, setReviews] = useState<ClientReviewRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [newItem, setNewItem] = useState({ title: '', categorySlug: 'manufacturing', imageUrl: '', description: '' });
  const [newReview, setNewReview] = useState({ clientName: '', organization: '', rating: 5, reviewText: '' });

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

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveGalleryItem({ ...newItem, isEnabled: true, sortOrder: items.length + 1 });
    setNewItem({ title: '', categorySlug: 'manufacturing', imageUrl: '', description: '' });
    setFeedback('Gallery item added.');
    await load();
  };

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveClientReview({ ...newReview, isEnabled: true });
    setNewReview({ clientName: '', organization: '', rating: 5, reviewText: '' });
    setFeedback('Client review added.');
    await load();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-xl font-semibold text-[#0F172A]">Gallery & Reviews</h1>
          <p className="text-[13px] text-slate-500">
            Manage manufacturing showcase images, project categories, and client testimonials.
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
          <form onSubmit={handleAddItem} className="grid grid-cols-1 gap-3 rounded-2xl border border-[#E8DCD0] bg-white p-4 sm:grid-cols-4">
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
              placeholder="Image URL (e.g. /uploads/media/...)"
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
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]"
            >
              <Plus className="h-4 w-4" /> Add Gallery Item
            </button>
          </form>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <div key={item.id} className="overflow-hidden rounded-2xl border border-[#E8DCD0] bg-white">
                <img src={item.image_url} alt={item.title} className="h-40 w-full object-cover bg-[#FDF9F3]" />
                <div className="flex items-center justify-between p-3">
                  <div className="min-w-0">
                    <div className="truncate text-[13.5px] font-medium text-[#0F172A]">{item.title}</div>
                    <div className="text-[11px] text-slate-500">{item.category_slug}</div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      if (window.confirm(`Delete "${item.title}"?`)) {
                        await deleteGalleryItem(item.id);
                        await load();
                      }
                    }}
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <form onSubmit={handleAddReview} className="grid grid-cols-1 gap-3 rounded-2xl border border-[#E8DCD0] bg-white p-4 sm:grid-cols-4">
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
            <input
              required
              type="text"
              placeholder="Review Quote"
              value={newReview.reviewText}
              onChange={(e) => setNewReview({ ...newReview, reviewText: e.target.value })}
              className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]"
            >
              <Plus className="h-4 w-4" /> Add Review
            </button>
          </form>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {reviews.map((rev) => (
              <div key={rev.id} className="flex justify-between gap-3 rounded-2xl border border-[#E8DCD0] bg-white p-4">
                <div>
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
                <button
                  type="button"
                  onClick={async () => {
                    if (window.confirm('Delete this review?')) {
                      await deleteClientReview(rev.id);
                      await load();
                    }
                  }}
                  className="h-8 rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
