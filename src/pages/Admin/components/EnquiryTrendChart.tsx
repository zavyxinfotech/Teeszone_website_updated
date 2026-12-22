import React, { useEffect, useMemo, useState } from 'react';
import { BarChart3, Calendar, Loader2, TrendingUp, X } from 'lucide-react';
import {
  fetchAdminAnalytics,
  type AnalyticsDashboardResponse,
} from '@/services/adminV2Service';

interface TrendPoint {
  label: string;
  count: number;
}

interface EnquiryTrendChartProps {
  monthlyTrend: { month: string; count: number }[];
  refreshKey?: number;
}

type Granularity = 'day' | 'month' | 'year';

function formatAxisLabel(label: string, granularity: Granularity): string {
  if (granularity === 'day' && /^\d{4}-\d{2}-\d{2}$/.test(label)) {
    const [, m, d] = label.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${parseInt(d, 10)} ${months[parseInt(m, 10) - 1] || m}`;
  }
  if (granularity === 'month' && /^\d{4}-\d{2}$/.test(label)) {
    const [y, m] = label.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(m, 10) - 1] || m} '${y.slice(2)}`;
  }
  return label;
}

export const EnquiryTrendChart: React.FC<EnquiryTrendChartProps> = ({
  monthlyTrend,
  refreshKey = 0,
}) => {
  const [granularity, setGranularity] = useState<Granularity>('month');
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');
  const [fromDate, setFromDate] = useState<string>('');
  const [toDate, setToDate] = useState<string>('');
  const [analytics, setAnalytics] = useState<AnalyticsDashboardResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const hasCustomRange = Boolean(fromDate && toDate);

  useEffect(() => {
    if ((fromDate && !toDate) || (!fromDate && toDate)) {
      return;
    }
    let active = true;
    setLoading(true);
    const rangeParam = hasCustomRange
      ? 'custom'
      : granularity === 'day'
        ? '30d'
        : 'this_year';

    fetchAdminAnalytics(
      rangeParam,
      hasCustomRange ? fromDate : undefined,
      hasCustomRange ? toDate : undefined
    )
      .then((res) => {
        if (active) setAnalytics(res);
      })
      .catch(() => {
        // Fallback to monthlyTrend prop for month-wise if analytics endpoint is unreachable
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [granularity, fromDate, toDate, hasCustomRange, refreshKey]);

  const series: TrendPoint[] = useMemo(() => {
    if (granularity === 'day') {
      return (analytics?.enquiriesByDay ?? []).map((r) => ({
        label: r.label,
        count: Number(r.count) || 0,
      }));
    }
    if (granularity === 'year') {
      return (analytics?.enquiriesByYear ?? []).map((r) => ({
        label: r.label,
        count: Number(r.count) || 0,
      }));
    }
    // Month-wise: use analytics data when available (especially for custom ranges), else parent monthlyTrend
    const source =
      analytics?.enquiriesByMonth && (hasCustomRange || analytics.enquiriesByMonth.length > 0)
        ? analytics.enquiriesByMonth
        : monthlyTrend.map((m) => ({ label: m.month, count: m.count }));

    return source.map((r) => ({
      label: r.label,
      count: Number(r.count) || 0,
    }));
  }, [analytics, granularity, hasCustomRange, monthlyTrend]);

  // Chart geometry
  const W = 680;
  const H = 230;
  const PAD_L = 38;
  const PAD_R = 16;
  const PAD_T = 22;
  const PAD_B = 34;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;

  const rawMax = Math.max(0, ...series.map((d) => d.count));
  const yMax = rawMax <= 4 ? 4 : Math.ceil(rawMax * 1.15);
  const yTicks = useMemo(() => {
    const steps = 4;
    const stepVal = Math.max(1, Math.ceil(yMax / steps));
    const top = stepVal * steps;
    return {
      top,
      ticks: Array.from({ length: steps + 1 }, (_, i) => i * stepVal),
    };
  }, [yMax]);

  const totalInView = useMemo(
    () => series.reduce((sum, item) => sum + item.count, 0),
    [series]
  );

  const labelStep = series.length > 14 ? Math.ceil(series.length / 8) : 1;

  const points = useMemo(() => {
    if (series.length === 0) return [];
    const slotW = plotW / series.length;
    return series.map((item, i) => {
      const cx = PAD_L + slotW * i + slotW / 2;
      const ratio = yTicks.top > 0 ? item.count / yTicks.top : 0;
      const barH = Math.max(item.count > 0 ? 4 : 0, ratio * plotH);
      const y = PAD_T + plotH - barH;
      const barW = Math.min(44, Math.max(10, slotW * 0.56));
      return {
        ...item,
        cx,
        y,
        barH,
        barW,
        slotW,
      };
    });
  }, [series, plotW, plotH, yTicks.top]);

  const linePath = useMemo(() => {
    if (points.length === 0) return '';
    return points
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.cx.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
  }, [points]);

  const areaPath = useMemo(() => {
    if (points.length === 0) return '';
    const baseY = PAD_T + plotH;
    return `${linePath} L ${points[points.length - 1].cx.toFixed(1)} ${baseY} L ${points[0].cx.toFixed(1)} ${baseY} Z`;
  }, [linePath, points, plotH]);

  const subtitle = hasCustomRange
    ? `${granularity === 'day' ? 'Daily' : granularity === 'month' ? 'Monthly' : 'Yearly'} enquiries from ${fromDate} to ${toDate}`
    : granularity === 'day'
      ? 'Daily enquiry counts across all forms (last 30 days)'
      : granularity === 'year'
        ? 'Yearly enquiry volume across all forms'
        : 'Monthly enquiry volume across all forms';

  const activePoint = hoveredIdx !== null && points[hoveredIdx] ? points[hoveredIdx] : null;

  return (
    <div className="rounded-2xl border border-[#E8DCD0] bg-white p-4 sm:p-5">
      {/* Header + Controls */}
      <div className="mb-4 flex flex-col gap-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-[15px] font-semibold text-[#0F172A]">
                Enquiry Trend Analytics
              </h2>
              {loading && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#800020]" />}
              {!loading && series.length > 0 && (
                <span className="rounded-full bg-[#FDF2F4] px-2 py-0.5 text-[11px] font-medium text-[#800020]">
                  {totalInView} total
                </span>
              )}
            </div>
            <p className="text-[12px] text-slate-500">{subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Granularity Selector */}
            <div
              role="group"
              aria-label="Enquiry trend granularity"
              className="inline-flex rounded-xl border border-[#E8DCD0] bg-[#FAF7F2] p-0.5"
            >
              {(
                [
                  { key: 'day', label: 'Day-wise' },
                  { key: 'month', label: 'Month-wise' },
                  { key: 'year', label: 'Year-wise' },
                ] as const
              ).map((opt) => {
                const active = granularity === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      setGranularity(opt.key);
                      setHoveredIdx(null);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#800020] text-white'
                        : 'text-slate-600 hover:text-[#800020]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Chart Style Toggle */}
            <div
              role="group"
              aria-label="Chart style"
              className="inline-flex rounded-xl border border-[#E8DCD0] bg-[#FAF7F2] p-0.5"
            >
              <button
                type="button"
                onClick={() => setChartType('bar')}
                title="Bar chart"
                aria-label="Bar chart"
                className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                  chartType === 'bar'
                    ? 'bg-white text-[#800020] shadow-2xs'
                    : 'text-slate-500 hover:text-[#800020]'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setChartType('line')}
                title="Line chart"
                aria-label="Line chart"
                className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                  chartType === 'line'
                    ? 'bg-white text-[#800020] shadow-2xs'
                    : 'text-slate-500 hover:text-[#800020]'
                }`}
              >
                <TrendingUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Custom Date Range Filter */}
        <div className="flex flex-wrap items-center gap-2 text-[12px]">
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <Calendar className="h-3.5 w-3.5 text-[#800020]" />
            <span>Range:</span>
          </span>
          <label className="flex items-center gap-1.5 text-slate-600">
            <span className="text-[11px]">From</span>
            <input
              type="date"
              value={fromDate}
              max={toDate || undefined}
              onChange={(e) => setFromDate(e.target.value)}
              aria-label="Trend From Date"
              className="rounded-lg border border-[#E8DCD0] bg-[#FFFDF9] px-2 py-1 text-[11.5px] text-[#0F172A] focus:border-[#800020] focus:outline-none"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600">
            <span className="text-[11px]">To</span>
            <input
              type="date"
              value={toDate}
              min={fromDate || undefined}
              onChange={(e) => setToDate(e.target.value)}
              aria-label="Trend To Date"
              className="rounded-lg border border-[#E8DCD0] bg-[#FFFDF9] px-2 py-1 text-[11.5px] text-[#0F172A] focus:border-[#800020] focus:outline-none"
            />
          </label>
          {(fromDate || toDate) && (
            <button
              type="button"
              onClick={() => {
                setFromDate('');
                setToDate('');
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E8DCD0] px-2 py-1 text-[11px] text-slate-600 hover:border-[#800020] hover:text-[#800020] cursor-pointer"
            >
              <X className="h-3 w-3" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Chart Canvas / Empty State */}
      {series.length === 0 ? (
        <div className="flex h-52 flex-col items-center justify-center rounded-xl border border-dashed border-[#E8DCD0] bg-[#FAF7F2]/60 text-center px-4">
          <BarChart3 className="mb-2 h-6 w-6 text-[#800020]/50" />
          <p className="text-[13px] font-medium text-[#0F172A]">
            No enquiry records for this period
          </p>
          <p className="mt-0.5 text-[11.5px] text-slate-500">
            {hasCustomRange
              ? 'Try expanding your From/To date range or switching granularity.'
              : 'New submissions will appear here automatically.'}
          </p>
        </div>
      ) : (
        <div className="relative w-full">
          {/* Interactive Tooltip */}
          {activePoint && (
            <div
              className="pointer-events-none absolute top-0 z-20 -translate-x-1/2 rounded-xl border border-[#800020]/20 bg-[#1E1B18] px-3 py-1.5 text-white shadow-md transition-all duration-150"
              style={{
                left: `${Math.min(88, Math.max(12, (activePoint.cx / W) * 100))}%`,
              }}
            >
              <div className="text-[10.5px] text-rose-200 whitespace-nowrap">
                {formatAxisLabel(activePoint.label, granularity)}
              </div>
              <div className="text-[12.5px] font-semibold whitespace-nowrap">
                {activePoint.count} {activePoint.count === 1 ? 'enquiry' : 'enquiries'}
              </div>
            </div>
          )}

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-52 sm:h-56 overflow-visible select-none"
            role="img"
            aria-label="Enquiry trend chart"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <defs>
              <linearGradient id="enquiryAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#800020" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#800020" stopOpacity="0.01" />
              </linearGradient>
              <linearGradient id="enquiryBarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9E1B3B" />
                <stop offset="100%" stopColor="#800020" />
              </linearGradient>
            </defs>

            {/* Horizontal Gridlines + Y-axis labels */}
            {yTicks.ticks.map((tick) => {
              const y = PAD_T + plotH - (tick / yTicks.top) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={PAD_L}
                    x2={W - PAD_R}
                    y1={y}
                    y2={y}
                    stroke={tick === 0 ? '#D8C9B8' : '#EFE5DA'}
                    strokeDasharray={tick === 0 ? undefined : '4 4'}
                    strokeWidth="1"
                  />
                  <text
                    x={PAD_L - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    className="fill-slate-400 text-[10.5px]"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Line Mode */}
            {chartType === 'line' && points.length > 0 && (
              <>
                {points.length > 1 && <path d={areaPath} fill="url(#enquiryAreaGrad)" />}
                {points.length > 1 && (
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#800020"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
                {points.map((p, idx) => {
                  const isHovered = hoveredIdx === idx;
                  return (
                    <g key={p.label}>
                      {isHovered && (
                        <line
                          x1={p.cx}
                          x2={p.cx}
                          y1={PAD_T}
                          y2={PAD_T + plotH}
                          stroke="#800020"
                          strokeOpacity="0.25"
                          strokeDasharray="3 3"
                        />
                      )}
                      <circle
                        cx={p.cx}
                        cy={p.y}
                        r={isHovered ? 5.5 : 4}
                        fill={isHovered ? '#59061A' : '#800020'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </>
            )}

            {/* Bar Mode */}
            {chartType === 'bar' &&
              points.map((p, idx) => {
                const isHovered = hoveredIdx === idx;
                return (
                  <g key={p.label}>
                    <rect
                      x={p.cx - p.barW / 2}
                      y={p.y}
                      width={p.barW}
                      height={p.barH}
                      rx={Math.min(6, p.barW / 3)}
                      fill={isHovered ? '#59061A' : 'url(#enquiryBarGrad)'}
                      className="transition-all duration-200"
                    />
                    {p.count > 0 && (
                      <text
                        x={p.cx}
                        y={p.y - 6}
                        textAnchor="middle"
                        className="fill-[#59061A] text-[10.5px] font-semibold"
                      >
                        {p.count}
                      </text>
                    )}
                  </g>
                );
              })}

            {/* X-axis labels */}
            {points.map((p, idx) => {
              const showLabel =
                idx === 0 || idx === points.length - 1 || idx % labelStep === 0;
              if (!showLabel) return null;
              return (
                <text
                  key={`x-${p.label}`}
                  x={p.cx}
                  y={H - 10}
                  textAnchor="middle"
                  className="fill-slate-500 text-[10.5px]"
                >
                  {formatAxisLabel(p.label, granularity)}
                </text>
              );
            })}

            {/* Interactive Hover / Touch Columns */}
            {points.map((p, idx) => (
              <rect
                key={`hit-${p.label}`}
                x={p.cx - p.slotW / 2}
                y={PAD_T}
                width={p.slotW}
                height={plotH + PAD_B}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
              />
            ))}
          </svg>
        </div>
      )}
    </div>
  );
};
