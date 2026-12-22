import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TeesZoneDatePickerProps {
  id?: string;
  value: string;
  min?: string;
  hasError?: boolean;
  onChange: (value: string) => void;
}

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] as const;
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

function parseIsoDate(iso: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  if (Number.isNaN(date.getTime())) return null;
  return date;
}

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDisplayDate(iso: string): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return '';
  const d = String(parsed.getDate()).padStart(2, '0');
  const m = String(parsed.getMonth() + 1).padStart(2, '0');
  const y = parsed.getFullYear();
  return `${d}-${m}-${y}`;
}

export const TeesZoneDatePicker: React.FC<TeesZoneDatePickerProps> = ({
  id = 'specificDeliveryDate',
  value,
  min,
  hasError = false,
  onChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const todayIso = useMemo(() => toIsoDate(new Date()), []);
  const minIso = min || todayIso;

  const initialDate = useMemo(() => parseIsoDate(value) || new Date(), [value]);
  const [isOpen, setIsOpen] = useState(false);
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const calendarDays = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    // Convert Sunday=0..Saturday=6 to Monday=0..Sunday=6
    const startOffset = (firstOfMonth.getDay() + 6) % 7;

    const cells: Array<{ iso: string; day: number; inCurrentMonth: boolean }> = [];

    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();
    for (let i = startOffset - 1; i >= 0; i--) {
      const d = new Date(viewYear, viewMonth - 1, prevMonthDays - i);
      cells.push({ iso: toIsoDate(d), day: d.getDate(), inCurrentMonth: false });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(viewYear, viewMonth, day);
      cells.push({ iso: toIsoDate(d), day, inCurrentMonth: true });
    }

    const remaining = 42 - cells.length;
    for (let i = 1; i <= remaining; i++) {
      const d = new Date(viewYear, viewMonth + 1, i);
      cells.push({ iso: toIsoDate(d), day: d.getDate(), inCurrentMonth: false });
    }

    return cells;
  }, [viewMonth, viewYear]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDate = (iso: string) => {
    if (iso < minIso) return;
    onChange(iso);
    setIsOpen(false);
  };

  const handleToday = () => {
    const target = todayIso >= minIso ? todayIso : minIso;
    const parsed = parseIsoDate(target);
    if (parsed) {
      setViewYear(parsed.getFullYear());
      setViewMonth(parsed.getMonth());
    }
    onChange(target);
    setIsOpen(false);
  };

  const handleClear = () => {
    onChange('');
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id={id}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-invalid={hasError}
        className={cn(
          'flex w-full items-center justify-between rounded-t-md border-0 border-b border-[#E2D6CA] bg-[#FDF9F3]/75 px-3 py-2 text-left text-[14px] font-normal transition-colors focus:border-[#800020] focus:bg-[#FFFDF9] focus:outline-none',
          hasError && 'border-red-500',
          value ? 'text-[#0F172A]' : 'text-[#64748B]/80'
        )}
      >
        <span>{value ? formatDisplayDate(value) : 'dd-mm-yyyy'}</span>
        <Calendar className="h-4 w-4 shrink-0 text-[#800020]" aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Choose target delivery date"
          className="absolute left-0 right-0 z-50 mt-2 mx-auto w-full max-w-[308px] rounded-2xl border border-[#E2D6CA] bg-[#FFFDF9] p-3.5 shadow-[0_14px_34px_rgba(89,6,26,0.16)]"
        >
          {/* Header: Month Year + Navigation */}
          <div className="mb-3 flex items-center justify-between">
            <span className="font-heading text-[14px] font-semibold text-[#59061A]">
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrevMonth}
                aria-label="Previous month"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#59061A] transition-colors hover:bg-[#FAF1E4]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Next month"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#59061A] transition-colors hover:bg-[#FAF1E4]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Weekday Headers */}
          <div className="mb-1.5 grid grid-cols-7 text-center">
            {WEEKDAYS.map((day) => (
              <span
                key={day}
                className="py-1 text-[11px] font-semibold uppercase tracking-wide text-[#800020]/75"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-0.5 text-center">
            {calendarDays.map((cell) => {
              const isDisabled = cell.iso < minIso;
              const isSelected = cell.iso === value;
              const isToday = cell.iso === todayIso;

              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => handleSelectDate(cell.iso)}
                  className={cn(
                    'flex h-8 w-full items-center justify-center rounded-lg text-[12.5px] font-medium transition-colors',
                    isSelected
                      ? 'bg-[#800020] font-semibold text-white shadow-xs'
                      : isDisabled
                        ? 'cursor-not-allowed text-[#CBD5E1]'
                        : cell.inCurrentMonth
                          ? 'text-[#1E293B] hover:bg-[#FAF1E4] hover:text-[#800020]'
                          : 'text-[#94A3B8] hover:bg-[#FAF1E4]/60',
                    isToday && !isSelected && 'ring-1 ring-[#C9A227]'
                  )}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>

          {/* Footer Controls: Clear & Today */}
          <div className="mt-3 flex items-center justify-between border-t border-[#EFE4D8] pt-2.5">
            <button
              type="button"
              onClick={handleClear}
              className="rounded-lg px-2.5 py-1 text-[12.5px] font-semibold text-[#64748B] transition-colors hover:bg-[#FAF1E4] hover:text-[#59061A]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={handleToday}
              className="rounded-lg bg-[#FAF1E4] px-3 py-1 text-[12.5px] font-semibold text-[#800020] transition-colors hover:bg-[#800020] hover:text-white"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
