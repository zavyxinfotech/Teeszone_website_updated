import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckSquare,
  Download,
  Eye,
  Loader2,
  Mail,
  MessageSquarePlus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  getUnifiedExportUrl,
  updateUnifiedEnquiry,
  viewUnifiedEnquiry,
} from '@/services/adminV2Service';
import type { UnifiedEnquiryFilters } from '@/services/adminV2Service';
import {
  ENQUIRY_CATEGORY_LABELS,
  UNIFIED_STATUS_OPTIONS,
  type EnquiryCategory,
  type EnquiryNoteRecord,
  type TeamMemberSummary,
  type UnifiedEmailLog,
  type UnifiedEnquiryRecord,
  type UnifiedEnquiryStatus,
} from '@/types/adminDashboard';

interface EnquiryManagementProps {
  enquiries: UnifiedEnquiryRecord[];
  teamMembers: TeamMemberSummary[];
  filters: UnifiedEnquiryFilters;
  pagination: { page: number; perPage: number; totalFiltered: number; totalPages: number };
  loading: boolean;
  onFiltersChange: (patch: Partial<UnifiedEnquiryFilters>) => void;
  onRefresh: () => void;
  onBulkUpdate: (ids: number[], status: UnifiedEnquiryStatus) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

function statusPillClass(status: string): string {
  switch (status) {
    case 'New':
      return 'bg-[#FDF2F4] text-[#800020] border-[#800020]/25';
    case 'Contacted':
    case 'Requirement Collected':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'Quotation Sent':
    case 'Negotiation':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'Order Confirmed':
    case 'Production':
      return 'bg-indigo-50 text-indigo-800 border-indigo-200';
    case 'Completed':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'Follow-up Required':
      return 'bg-orange-50 text-orange-800 border-orange-200';
    default:
      return 'bg-slate-100 text-slate-600 border-slate-200';
  }
}

export const EnquiryManagement: React.FC<EnquiryManagementProps> = ({
  enquiries,
  teamMembers,
  filters,
  pagination,
  loading,
  onFiltersChange,
  onRefresh,
  onBulkUpdate,
  onDelete,
}) => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [bulkStatus, setBulkStatus] = useState<UnifiedEnquiryStatus>('Contacted');

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [activeEnquiry, setActiveEnquiry] = useState<UnifiedEnquiryRecord | null>(null);
  const [notes, setNotes] = useState<EnquiryNoteRecord[]>([]);
  const [emailLogs, setEmailLogs] = useState<UnifiedEmailLog[]>([]);

  const [editStatus, setEditStatus] = useState<UnifiedEnquiryStatus>('New');
  const [editAssigned, setEditAssigned] = useState<string>('');
  const [editFollowUp, setEditFollowUp] = useState<string>('');
  const [newNote, setNewNote] = useState('');
  const [savingDetail, setSavingDetail] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const openDetail = async (id: number) => {
    setDetailOpen(true);
    setDetailLoading(true);
    try {
      const res = await viewUnifiedEnquiry(id);
      setActiveEnquiry(res.enquiry);
      setNotes(res.notes);
      setEmailLogs(res.emailLogs);
      setEditStatus(res.enquiry.status);
      setEditAssigned(res.enquiry.assigned_to ? String(res.enquiry.assigned_to) : '');
      setEditFollowUp(res.enquiry.follow_up_date || '');
      setNewNote('');
    } finally {
      setDetailLoading(false);
    }
  };

  const handleSaveDetail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeEnquiry) return;
    setSavingDetail(true);
    try {
      await updateUnifiedEnquiry({
        id: activeEnquiry.id,
        status: editStatus,
        assignedTo: editAssigned ? Number(editAssigned) : null,
        followUpDate: editFollowUp || null,
        note: newNote.trim() || undefined,
      });
      await openDetail(activeEnquiry.id);
      onRefresh();
    } finally {
      setSavingDetail(false);
    }
  };

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleAll = () => {
    if (selectedIds.length === enquiries.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(enquiries.map((e) => e.id));
    }
  };

  const categories: EnquiryCategory[] = [
    'all',
    'school',
    'corporate_polo',
    'corporate_uniform',
    'black_apparel',
    'promotional_event',
    'sportswear',
    'corporate',
    'custom_tshirt',
    'bulk',
    'quick_quote',
    'general',
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-xl font-semibold text-[#0F172A]">Enquiry Management</h1>
          <p className="text-[13px] text-slate-500">
            Centralized inbox across all website forms ({pagination.totalFiltered} matching records).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by enquiry category"
            value={filters.category}
            onChange={(e) => onFiltersChange({ category: e.target.value as EnquiryCategory, page: 1 })}
            className="w-full sm:w-60 rounded-xl border border-[#E8DCD0] bg-white px-3.5 py-2 text-[13px] font-medium text-[#0F172A] focus:border-[#800020] focus:outline-none"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {ENQUIRY_CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>
          <a
            href={getUnifiedExportUrl('csv', filters.category, filters.status)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8DCD0] bg-white px-3 py-2 text-[12.5px] font-medium text-[#0F172A] hover:bg-[#FDF9F3]"
          >
            <Download className="h-3.5 w-3.5 text-[#800020]" />
            Export CSV
          </a>
          <a
            href={getUnifiedExportUrl('xlsx', filters.category, filters.status)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#800020] px-3 py-2 text-[12.5px] font-medium text-white hover:bg-[#59061A]"
          >
            <Download className="h-3.5 w-3.5" />
            Export Excel
          </a>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 gap-2.5 rounded-2xl border border-[#E8DCD0] bg-white p-3.5 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={filters.search}
            onChange={(e) => onFiltersChange({ search: e.target.value, page: 1 })}
            placeholder="Search ref, name, company/school, phone, email..."
            className="w-full rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] py-2 pl-9 pr-3 text-[13px] focus:border-[#800020] focus:outline-none"
          />
        </div>
        <select
          value={filters.status}
          onChange={(e) => onFiltersChange({ status: e.target.value, page: 1 })}
          className="rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] px-3 py-2 text-[13px] focus:border-[#800020] focus:outline-none"
        >
          <option value="">All Statuses</option>
          {UNIFIED_STATUS_OPTIONS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
        <select
          value={filters.assignedTo}
          onChange={(e) => onFiltersChange({ assignedTo: e.target.value, page: 1 })}
          className="rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] px-3 py-2 text-[13px] focus:border-[#800020] focus:outline-none"
        >
          <option value="">All Assignees</option>
          {teamMembers.map((m) => (
            <option key={m.id} value={String(m.id)}>
              {m.name}
            </option>
          ))}
        </select>
        <select
          value={filters.sort}
          onChange={(e) => onFiltersChange({ sort: e.target.value as 'newest' | 'oldest', page: 1 })}
          className="rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] px-3 py-2 text-[13px] focus:border-[#800020] focus:outline-none"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#800020]/30 bg-[#FDF2F4] px-4 py-2.5 text-[13px]">
          <span className="flex items-center gap-2 font-medium text-[#59061A]">
            <CheckSquare className="h-4 w-4" />
            {selectedIds.length} enquiries selected
          </span>
          <div className="flex items-center gap-2">
            <select
              value={bulkStatus}
              onChange={(e) => setBulkStatus(e.target.value as UnifiedEnquiryStatus)}
              className="rounded-lg border border-[#E8DCD0] bg-white px-2.5 py-1.5 text-[12.5px]"
            >
              {UNIFIED_STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={async () => {
                await onBulkUpdate(selectedIds, bulkStatus);
                setSelectedIds([]);
              }}
              className="rounded-lg bg-[#800020] px-3 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#59061A]"
            >
              Apply Status
            </button>
          </div>
        </div>
      )}

      {/* Enquiries Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E8DCD0] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-[#E8DCD0] bg-[#FDF9F3] text-[11.5px] font-semibold uppercase tracking-wider text-[#59061A]">
              <tr>
                <th className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={enquiries.length > 0 && selectedIds.length === enquiries.length}
                    onChange={toggleAll}
                    aria-label="Select all"
                  />
                </th>
                <th className="px-4 py-3">Ref & Date</th>
                <th className="px-4 py-3">Customer / Org</th>
                <th className="px-4 py-3">Category & Qty</th>
                <th className="px-4 py-3">Assignee / Follow-up</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1E7DC]">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    <Loader2 className="mx-auto h-6 w-6 animate-spin text-[#800020]" />
                  </td>
                </tr>
              ) : enquiries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    No enquiries found matching your filters.
                  </td>
                </tr>
              ) : (
                enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-[#FFFDF9]">
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(enq.id)}
                        onChange={() => toggleSelect(enq.id)}
                        aria-label={`Select ${enq.reference_no}`}
                      />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="font-mono text-[12px] font-semibold text-[#800020]">
                        {enq.reference_no}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {new Date(enq.created_at).toLocaleDateString('en-IN')}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-[#0F172A]">
                        {enq.organization_name || enq.customer_name}
                      </div>
                      <div className="text-[11.5px] text-slate-500">
                        {enq.organization_name ? `${enq.customer_name} • ` : ''}
                        {enq.phone}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-[12.5px] font-medium text-[#0F172A]">
                        {ENQUIRY_CATEGORY_LABELS[enq.category] || enq.category}
                      </div>
                      <div className="text-[11.5px] text-slate-500">
                        {enq.product_name || enq.requirement_type || 'General'} {enq.quantity ? `(${enq.quantity})` : ''}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[12px]">
                      <div className="text-[#0F172A]">{enq.assigned_name || 'Unassigned'}</div>
                      {enq.follow_up_date && (
                        <div className="text-[11px] text-amber-700">Follow-up: {enq.follow_up_date}</div>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusPillClass(
                          enq.status
                        )}`}
                      >
                        {enq.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openDetail(enq.id)}
                        className="mr-1.5 rounded-lg border border-[#E8DCD0] p-1.5 text-[#59061A] hover:bg-[#FDF9F3]"
                        title="View & Manage"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete enquiry ${enq.reference_no}? This cannot be undone.`)) {
                            void onDelete(enq.id);
                          }
                        }}
                        className="rounded-lg border border-[#E8DCD0] p-1.5 text-red-600 hover:bg-red-50"
                        title="Delete Enquiry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-[#E8DCD0] px-4 py-3 text-[12.5px] text-slate-600">
            <span>
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                disabled={pagination.page <= 1}
                onClick={() => onFiltersChange({ page: pagination.page - 1 })}
                className="rounded-lg border border-[#E8DCD0] px-3 py-1 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => onFiltersChange({ page: pagination.page + 1 })}
                className="rounded-lg border border-[#E8DCD0] px-3 py-1 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Enquiry Detail Modal */}
      <AnimatePresence>
        {detailOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
            <div className="sticky top-0 flex items-center justify-between border-b border-[#E8DCD0] bg-[#59061A] px-6 py-4 text-white">
              <div>
                <h2 className="text-lg font-semibold">
                  {activeEnquiry ? `${activeEnquiry.reference_no} — ${activeEnquiry.customer_name}` : 'Loading...'}
                </h2>
                {activeEnquiry && (
                  <p className="text-xs text-[#F8E2B0]">
                    {ENQUIRY_CATEGORY_LABELS[activeEnquiry.category]} • Source: {activeEnquiry.source_page || '/'}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setDetailOpen(false)}
                className="rounded-lg p-1.5 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {detailLoading || !activeEnquiry ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-7 w-7 animate-spin text-[#800020]" />
              </div>
            ) : (
              <div className="space-y-6 p-6">
                {/* Customer Details Grid */}
                <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] p-4 text-[13px] sm:grid-cols-2">
                  <div><span className="text-slate-500">Customer:</span> <strong>{activeEnquiry.customer_name}</strong></div>
                  <div><span className="text-slate-500">Org / School:</span> <strong>{activeEnquiry.organization_name || '—'}</strong></div>
                  <div><span className="text-slate-500">Phone:</span> <strong>{activeEnquiry.phone}</strong></div>
                  <div><span className="text-slate-500">Email:</span> <strong>{activeEnquiry.email || '—'}</strong></div>
                  <div><span className="text-slate-500">City / District:</span> <strong>{activeEnquiry.city_district || '—'}</strong></div>
                  <div><span className="text-slate-500">Requirement:</span> <strong>{activeEnquiry.requirement_type || '—'}</strong></div>
                  <div><span className="text-slate-500">Quantity:</span> <strong>{activeEnquiry.quantity || '—'}</strong></div>
                  <div><span className="text-slate-500">Preferred Contact:</span> <strong>{activeEnquiry.preferred_contact || '—'}</strong></div>
                </div>

                {activeEnquiry.message && (
                  <div className="rounded-xl border border-[#E8DCD0] p-4 text-[13px]">
                    <div className="mb-1 text-xs font-semibold uppercase text-[#800020]">Message / Notes</div>
                    <p className="whitespace-pre-wrap text-slate-700">{activeEnquiry.message}</p>
                  </div>
                )}

                {activeEnquiry.details && Object.keys(activeEnquiry.details).length > 0 && (
                  <div className="rounded-xl border border-[#E8DCD0] p-4 text-[13px]">
                    <div className="mb-2 text-xs font-semibold uppercase text-[#800020]">
                      {ENQUIRY_CATEGORY_LABELS[activeEnquiry.category]} — Submitted Fields
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {Object.entries(activeEnquiry.details)
                        .filter(([, v]) => v !== null && v !== undefined && String(v).trim() !== '' && (!Array.isArray(v) || v.length > 0))
                        .map(([k, v]) => {
                          const label = k
                            .replace(/([A-Z])/g, ' $1')
                            .replace(/_/g, ' ')
                            .replace(/^\w/, (c) => c.toUpperCase());
                          return (
                            <div key={k}>
                              <span className="text-slate-500">{label}: </span>
                              <span className="font-medium text-[#0F172A]">
                                {Array.isArray(v) ? v.join(', ') : typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v)}
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                )}

                {/* Update Workflow, Assignee, Follow-up & Note */}
                <form onSubmit={handleSaveDetail} className="space-y-3 rounded-xl border border-[#E8DCD0] bg-[#FDF9F3] p-4">
                  <div className="text-xs font-semibold uppercase text-[#59061A]">Update Workflow & Follow-up</div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">Status</label>
                      <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value as UnifiedEnquiryStatus)}
                        className="w-full rounded-lg border border-[#E8DCD0] bg-white px-3 py-2 text-[13px]"
                      >
                        {UNIFIED_STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">Assign To</label>
                      <select
                        value={editAssigned}
                        onChange={(e) => setEditAssigned(e.target.value)}
                        className="w-full rounded-lg border border-[#E8DCD0] bg-white px-3 py-2 text-[13px]"
                      >
                        <option value="">Unassigned</option>
                        {teamMembers.map((m) => (
                          <option key={m.id} value={String(m.id)}>{m.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600">Follow-up Date</label>
                      <input
                        type="date"
                        value={editFollowUp}
                        onChange={(e) => setEditFollowUp(e.target.value)}
                        className="w-full rounded-lg border border-[#E8DCD0] bg-white px-3 py-2 text-[13px]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">Add Internal Note</label>
                    <textarea
                      rows={2}
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Log call summary, quotation amount, or next steps..."
                      className="w-full rounded-lg border border-[#E8DCD0] bg-white px-3 py-2 text-[13px]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={savingDetail}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A] disabled:opacity-50"
                  >
                    <MessageSquarePlus className="h-4 w-4" />
                    {savingDetail ? 'Saving...' : 'Save Update'}
                  </button>
                </form>

                {/* Notes & Email Logs */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#E8DCD0] p-4">
                    <div className="mb-2 text-xs font-semibold uppercase text-[#800020]">Activity & Notes</div>
                    <div className="max-h-48 space-y-2 overflow-y-auto text-[12px]">
                      {notes.length === 0 ? (
                        <p className="text-slate-400">No internal notes yet.</p>
                      ) : (
                        notes.map((n) => (
                          <div key={n.id} className="rounded-lg bg-[#FFFDF9] p-2.5 border border-[#F1E7DC]">
                            <div className="font-medium text-[#0F172A]">{n.admin_name}</div>
                            <p className="text-slate-600">{n.note}</p>
                            <div className="mt-1 text-[10.5px] text-slate-400">{n.created_at}</div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#E8DCD0] p-4">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase text-[#800020]">
                      <Mail className="h-3.5 w-3.5" /> Email Delivery Logs
                    </div>
                    <div className="max-h-48 space-y-2 overflow-y-auto text-[12px]">
                      {emailLogs.length === 0 ? (
                        <p className="text-slate-400">No email logs recorded.</p>
                      ) : (
                        emailLogs.map((log) => (
                          <div key={log.id} className="rounded-lg bg-[#FFFDF9] p-2.5 border border-[#F1E7DC]">
                            <div className="flex items-center justify-between">
                              <span className="font-medium text-[#0F172A]">{log.recipient_email}</span>
                              <span className={log.status === 'sent' ? 'text-emerald-700' : 'text-red-600'}>
                                {log.status}
                              </span>
                            </div>
                            <div className="text-slate-600 truncate">{log.subject}</div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};
