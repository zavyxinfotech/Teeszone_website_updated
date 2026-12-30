import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import {
  deleteAdminProduct,
  fetchAdminProducts,
  saveAdminProduct,
} from '@/services/adminV2Service';
import { productsData, productCategories } from '@/data/products';
import type { AdminProductCategory, AdminProductRecord } from '@/types/adminDashboard';

export const ProductManagement: React.FC = () => {
  const [products, setProducts] = useState<AdminProductRecord[]>([]);
  const [categories, setCategories] = useState<AdminProductCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<AdminProductRecord> | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminProducts();
      if (res.products.length === 0) {
        // Seed view from existing static catalog so admin sees current website products immediately
        setProducts(
          productsData.map((p, idx) => ({
            id: -(idx + 1),
            slug: p.id,
            name: p.name,
            category_slug: p.category,
            category_label: p.categoryLabel,
            tagline: p.tagline,
            description: p.description,
            image: p.image,
            images: [p.image],
            fabrics: p.fabrics,
            gsm_range: p.gsmRange,
            moq: p.moq,
            brandingTechniques: p.brandingTechniques,
            features: p.features,
            best_for: p.bestFor,
            is_visible: true,
            sort_order: idx + 1,
          }))
        );
      } else {
        setProducts(res.products);
      }
      setCategories(res.categories);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const res = await saveAdminProduct({
        id: editing.id && editing.id > 0 ? editing.id : 0,
        slug: editing.slug || '',
        name: editing.name || '',
        categorySlug: editing.category_slug || 'corporate',
        categoryLabel: editing.category_label || editing.category_slug || 'Corporate',
        tagline: editing.tagline || '',
        description: editing.description || '',
        image: editing.image || '',
        images: editing.images || [],
        fabrics: editing.fabrics || [],
        gsmRange: editing.gsm_range || '',
        moq: editing.moq || '',
        brandingTechniques: editing.brandingTechniques || [],
        features: editing.features || [],
        bestFor: editing.best_for || '',
        isVisible: editing.is_visible ?? true,
        sortOrder: editing.sort_order ?? 0,
      });
      setFeedback(res.message);
      setEditing(null);
      await load();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-xl font-semibold text-[#0F172A]">Product Management</h1>
          <p className="text-[13px] text-slate-500">
            Manage apparel catalog, fabrics, GSM ranges, MOQ, branding techniques, and display order.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              name: '',
              category_slug: 'corporate',
              category_label: 'Corporate Polo T-shirts',
              tagline: '',
              description: '',
              image: '/assets/products/polo-cream.webp',
              fabrics: ['Combed Cotton Pique'],
              gsm_range: '220–240 GSM',
              moq: '50 Pieces',
              brandingTechniques: ['Logo Embroidery'],
              features: ['Custom Brand Colour'],
              best_for: '',
              is_visible: true,
              sort_order: products.length + 1,
            })
          }
          className="inline-flex items-center gap-2 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]"
        >
          <Plus className="h-4 w-4" /> Add Product
        </button>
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
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {products.map((p) => (
            <div key={p.slug} className="flex flex-col justify-between rounded-2xl border border-[#E8DCD0] bg-white p-4">
              <div>
                <div className="flex items-start gap-3">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#F1E7DC]">
                    <img
                      src={p.image || '/assets/products/polo-cream.webp'}
                      alt={p.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#FDF2F4] px-2 py-0.5 text-[10.5px] font-medium text-[#800020]">
                        {p.category_label}
                      </span>
                      <span className="text-[11px] text-slate-400">Order #{p.sort_order}</span>
                    </div>
                    <h3 className="mt-1 truncate text-[15px] font-semibold text-[#0F172A]">{p.name}</h3>
                    <p className="line-clamp-2 text-[12px] text-slate-500">{p.tagline}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-slate-600">
                  <span className="rounded bg-[#FFFDF9] px-2 py-0.5 border border-[#F1E7DC]">GSM: {p.gsm_range}</span>
                  <span className="rounded bg-[#FFFDF9] px-2 py-0.5 border border-[#F1E7DC]">MOQ: {p.moq}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#F1E7DC] pt-3">
                <span className="inline-flex items-center gap-1 text-[12px] text-slate-500">
                  {p.is_visible ? <Eye className="h-3.5 w-3.5 text-emerald-600" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {p.is_visible ? 'Visible' : 'Hidden'}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditing(p)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E8DCD0] px-2.5 py-1 text-[12px] text-[#59061A] hover:bg-[#FDF9F3]"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  {p.id > 0 && (
                    <button
                      type="button"
                      onClick={async () => {
                        if (window.confirm(`Delete "${p.name}"?`)) {
                          await deleteAdminProduct(p.id);
                          await load();
                        }
                      }}
                      className="rounded-lg border border-[#E8DCD0] p-1.5 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {editing && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
          >
            <motion.form
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onSubmit={handleSave}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl space-y-4"
            >
            <div className="flex items-center justify-between border-b border-[#F1E7DC] pb-3">
              <h2 className="text-lg font-semibold text-[#0F172A]">
                {editing.id && editing.id > 0 ? 'Edit Product' : 'Save Product to Database'}
              </h2>
              <button type="button" onClick={() => setEditing(null)} className="rounded-lg p-1 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Product Name *</label>
                <input
                  required
                  type="text"
                  value={editing.name || ''}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Category</label>
                <select
                  value={editing.category_slug || 'corporate'}
                  onChange={(e) => {
                    const slug = e.target.value;
                    const found = productCategories.find((c) => c.id === slug) || categories.find((c) => c.slug === slug);
                    setEditing({
                      ...editing,
                      category_slug: slug,
                      category_label: found ? ('label' in found ? found.label : found.name) : slug,
                    });
                  }}
                  className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
                >
                  {productCategories
                    .filter((c) => c.id !== 'all')
                    .map((c) => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-600">Tagline</label>
                <input
                  type="text"
                  value={editing.tagline || ''}
                  onChange={(e) => setEditing({ ...editing, tagline: e.target.value })}
                  className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-600">Description</label>
                <textarea
                  rows={3}
                  value={editing.description || ''}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Image URL</label>
                <input
                  type="text"
                  value={editing.image || ''}
                  onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                  className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">GSM Range</label>
                <input
                  type="text"
                  value={editing.gsm_range || ''}
                  onChange={(e) => setEditing({ ...editing, gsm_range: e.target.value })}
                  className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">MOQ</label>
                <input
                  type="text"
                  value={editing.moq || ''}
                  onChange={(e) => setEditing({ ...editing, moq: e.target.value })}
                  className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Display Order</label>
                <input
                  type="number"
                  value={editing.sort_order ?? 0}
                  onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })}
                  className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Fabrics (comma-separated)
                </label>
                <input
                  type="text"
                  value={(editing.fabrics || []).join(', ')}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      fabrics: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-600">Best For</label>
                <input
                  type="text"
                  value={editing.best_for || ''}
                  onChange={(e) => setEditing({ ...editing, best_for: e.target.value })}
                  className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 text-[13px]">
                <input
                  type="checkbox"
                  checked={editing.is_visible ?? true}
                  onChange={(e) => setEditing({ ...editing, is_visible: e.target.checked })}
                />
                Visible on public website
              </label>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#800020] px-5 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]"
              >
                {saving ? 'Saving...' : 'Save Product'}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};
