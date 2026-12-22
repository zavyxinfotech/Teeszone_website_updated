import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  Clock,
  Download,
  Eye,
  Loader2,
  Monitor,
  Smartphone,
  Tablet,
  Users,
} from 'lucide-react';
import {
  fetchAdminAnalytics,
  getUnifiedExportUrl,
  type AnalyticsDashboardResponse,
} from '@/services/adminV2Service';
import {
  ENQUIRY_CATEGORY_LABELS,
  type EnquiryCategory,
  type UnifiedEnquiryStats,
} from '@/types/adminDashboard';

interface ReportsAnalyticsProps {
  stats: UnifiedEnquiryStats;
  categoryBreakdown: { category: string; count: number }[];
  monthlyTrend: { month: string; count: number }[];
}

const DATE_RANGES = [
  { key: 'today', label: 'Today' },
  { key: '7d', label: 'Last 7 Days' },
  { key: '30d', label: 'Last 30 Days' },
  { key: 'this_month', label: 'This Month' },
  { key: 'last_month', label: 'Last Month' },
  { key: 'this_year', label: 'This Year' },
  { key: 'custom', label: 'Custom Range' },
] as const;

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '0s';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

const SimpleBarChart: React.FC<{
  items: { label: string; value: number }[];
  emptyText?: string;
}> = ({ items, emptyText = 'No recorded data for this period.' }) => {
  if (items.length === 0) {
    return <p className="py-8 text-center text-[12.5px] text-slate-400">{emptyText}</p>;
  }
  const maxVal = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="space-y-2.5">
      {items.map((item) => {
        const pct = Math.max(4, Math.round((item.value / maxVal) * 100));
        return (
          <div key={item.label} className="space-y-1">
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="truncate pr-3 text-[#2A1A1D]">{item.label}</span>
              <span className="font-medium text-[#800020]">{item.value}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#F5EDE3]">
              <div
                className="h-full rounded-full bg-[#800020] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const ReportsAnalytics: React.FC<ReportsAnalyticsProps> = ({
  stats,
  categoryBreakdown,
  monthlyTrend,
}) => {
  const [range, setRange] = useState<string>('30d');
  const [customFrom, setCustomFrom] = useState<string>('');
  const [customTo, setCustomTo] = useState<string>('');
  const [enquiryGranularity, setEnquiryGranularity] = useState<'day' | 'month' | 'year'>('day');
  const [loading, setLoading] = useState<boolean>(true);
  const [data, setData] = useState<AnalyticsDashboardResponse | null>(null);

  useEffect(() => {
    if (range === 'custom' && (!customFrom || !customTo)) {
      return;
    }
    let active = true;
    setLoading(true);
    fetchAdminAnalytics(range, customFrom, customTo)
      .then((res) => {
        if (active) setData(res);
      })
      .catch(() => {
        // Keep fallback
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [range, customFrom, customTo]);

  const ov = data?.overview || {
    totalEnquiries: stats.total,
    newEnquiries: stats.new,
    contactedEnquiries: stats.contacted,
    quotationsSent: stats.quotationSent,
    completedEnquiries: stats.completed,
    totalVisitors: 0,
    uniqueVisitors: 0,
    avgSessionDuration: 0,
    totalPageViews: 0,
  };

  const enquiryTrendItems =
    enquiryGranularity === 'year'
      ? (data?.enquiriesByYear || []).map((r) => ({ label: r.label, value: Number(r.count) }))
      : enquiryGranularity === 'month'
        ? (data?.enquiriesByMonth || monthlyTrend.map((m) => ({ label: m.month, count: m.count }))).map(
            (r) => ({ label: r.label, value: Number(r.count) })
          )
        : (data?.enquiriesByDay || []).map((r) => ({ label: r.label, value: Number(r.count) }));

  const categoryItems = (data?.enquiriesByCategory || categoryBreakdown).map((c) => ({
    label: ENQUIRY_CATEGORY_LABELS[c.category as EnquiryCategory] || c.category,
    value: Number(c.count),
  }));

  const statusItems = (data?.enquiriesByStatus || []).map((s) => ({
    label: s.status,
    value: Number(s.count),
  }));

  const trafficItems = (data?.trafficByDay || []).map((t) => ({
    label: `${t.label} (${t.visitors} visitors)`,
    value: Number(t.page_views),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-xl font-medium text-[#0F172A]">
            Website &amp; Enquiry Analytics
          </h1>
          <p className="text-[13px] text-slate-500">
            Real first-party website traffic, session duration, and product-wise enquiry performance.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={getUnifiedExportUrl('csv', 'all', '')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-[13px] font-medium text-[#0F172A] hover:bg-[#FAF4EC]"
          >
            <Download className="h-4 w-4 text-[#800020]" /> Export CSV
          </a>
          <a
            href={getUnifiedExportUrl('xlsx', 'all', '')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]"
          >
            <Download className="h-4 w-4" /> Export Excel
          </a>
        </div>
      </div>

      {/* Date Filters */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white p-2.5">
        {DATE_RANGES.map((r) => (
          <button
            key={r.key}
            type="button"
            onClick={() => setRange(r.key)}
            className={`rounded-xl px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
              range === r.key
                ? 'bg-[#800020] text-white'
                : 'text-slate-600 hover:bg-[#FCF7F1] hover:text-[#59061A]'
            }`}
          >
            {r.label}
          </button>
        ))}

        {range === 'custom' && (
          <div className="flex flex-wrap items-center gap-2 pl-2">
            <input
              type="date"
              value={customFrom}
              onChange={(e) => setCustomFrom(e.target.value)}
              className="rounded-xl bg-[#FCF7F1] px-3 py-1.5 text-[12.5px] outline-none"
            />
            <span className="text-xs text-slate-400">to</span>
            <input
              type="date"
              value={customTo}
              onChange={(e) => setCustomTo(e.target.value)}
              className="rounded-xl bg-[#FCF7F1] px-3 py-1.5 text-[12.5px] outline-none"
            />
          </div>
        )}

        {loading && <Loader2 className="ml-auto h-4 w-4 animate-spin text-[#800020]" />}
      </div>

      {/* Enquiry Overview Cards */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-5">
        {[
          { label: 'Total Enquiries', value: ov.totalEnquiries },
          { label: 'New Enquiries', value: ov.newEnquiries },
          { label: 'Contacted Enquiries', value: ov.contactedEnquiries },
          { label: 'Quotations Sent', value: ov.quotationsSent },
          { label: 'Completed Enquiries', value: ov.completedEnquiries },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl bg-white p-4">
            <div className="text-[12px] text-slate-500">{card.label}</div>
            <div className="mt-1.5 text-2xl font-medium text-[#800020]">{card.value}</div>
          </div>
        ))}
      </div>

      {/* Visitor Analytics Overview Cards */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        <div className="rounded-2xl bg-white p-4">
          <div className="flex items-center gap-1.5 text-[12px] text-slate-500">
            <Users className="h-3.5 w-3.5 text-[#800020]" /> Total Website Visitors
          </div>
          <div className="mt-1.5 text-2xl font-medium text-[#0F172A]">{ov.totalVisitors}</div>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <div className="flex items-center gap-1.5 text-[12px] text-slate-500">
            <Users className="h-3.5 w-3.5 text-[#800020]" /> Unique Visitors
          </div>
          <div className="mt-1.5 text-2xl font-medium text-[#0F172A]">{ov.uniqueVisitors}</div>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <div className="flex items-center gap-1.5 text-[12px] text-slate-500">
            <Clock className="h-3.5 w-3.5 text-[#800020]" /> Avg Session Duration
          </div>
          <div className="mt-1.5 text-2xl font-medium text-[#0F172A]">
            {formatDuration(ov.avgSessionDuration)}
          </div>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <div className="flex items-center gap-1.5 text-[12px] text-slate-500">
            <Eye className="h-3.5 w-3.5 text-[#800020]" /> Total Page Views
          </div>
          <div className="mt-1.5 text-2xl font-medium text-[#0F172A]">{ov.totalPageViews}</div>
        </div>
      </div>

      {/* Enquiry Analytics Graphs */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-[14.5px] font-medium text-[#0F172A]">
              <BarChart3 className="h-4 w-4 text-[#800020]" />
              Enquiry Volume Trend
            </h2>
            <div className="flex gap-1 rounded-xl bg-[#FCF7F1] p-1 text-[11.5px]">
              {(['day', 'month', 'year'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setEnquiryGranularity(g)}
                  className={`rounded-lg px-2.5 py-1 capitalize ${
                    enquiryGranularity === g ? 'bg-[#800020] text-white' : 'text-slate-600'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <SimpleBarChart items={enquiryTrendItems} />
        </div>

        <div className="rounded-2xl bg-white p-5">
          <h2 className="mb-4 text-[14.5px] font-medium text-[#0F172A]">
            Product Category-wise Enquiries
          </h2>
          <SimpleBarChart items={categoryItems} />
        </div>

        <div className="rounded-2xl bg-white p-5">
          <h2 className="mb-4 text-[14.5px] font-medium text-[#0F172A]">
            Enquiry Status Distribution
          </h2>
          <SimpleBarChart items={statusItems} />
        </div>

        <div className="rounded-2xl bg-white p-5">
          <h2 className="mb-4 text-[14.5px] font-medium text-[#0F172A]">
            Website Traffic Trends (Page Views)
          </h2>
          <SimpleBarChart items={trafficItems} emptyText="No visitor sessions recorded yet." />
        </div>
      </div>

      {/* Most Visited Pages & Device Categories */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 lg:col-span-2">
          <h2 className="mb-3 text-[14.5px] font-medium text-[#0F172A]">Most Visited Pages</h2>
          <div className="divide-y divide-[#F1E7DC] text-[13px]">
            {(data?.topPages || []).map((p) => (
              <div key={p.page_path} className="flex items-center justify-between py-2.5">
                <span className="truncate pr-4 text-[#0F172A]">{p.page_path}</span>
                <span className="shrink-0 text-slate-600">
                  {p.views} views · {p.unique_visitors} unique
                </span>
              </div>
            ))}
            {(!data?.topPages || data.topPages.length === 0) && (
              <p className="py-6 text-center text-slate-400">No page views recorded yet.</p>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5">
          <h2 className="mb-3 text-[14.5px] font-medium text-[#0F172A]">Device Categories</h2>
          <div className="space-y-3 text-[13px]">
            {(data?.deviceBreakdown || []).map((d) => {
              const Icon =
                d.device_category === 'mobile'
                  ? Smartphone
                  : d.device_category === 'tablet'
                    ? Tablet
                    : Monitor;
              return (
                <div key={d.device_category} className="flex items-center justify-between rounded-xl bg-[#FCF7F1] px-3.5 py-2.5">
                  <span className="flex items-center gap-2 capitalize text-[#1E1B18]">
                    <Icon className="h-4 w-4 text-[#800020]" />
                    {d.device_category}
                  </span>
                  <span className="font-medium text-[#800020]">{d.sessions} sessions</span>
                </div>
              );
            })}
            {(!data?.deviceBreakdown || data.deviceBreakdown.length === 0) && (
              <p className="py-6 text-center text-slate-400">No device data yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
