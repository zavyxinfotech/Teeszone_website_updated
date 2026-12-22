import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export const AEROSOFT_COLOUR_SWATCHES: { name: string; swatch: string; isLight?: boolean }[] = [
  { name: 'Deep Burgundy', swatch: '#6B0F24' },
  { name: 'Jet Black', swatch: '#18181B' },
  { name: 'Classic White', swatch: '#FFFFFF', isLight: true },
  { name: 'Navy Blue', swatch: '#1E2A4A' },
  { name: 'Royal Blue', swatch: '#1D4ED8' },
  { name: 'Sky Blue', swatch: '#7DD3FC' },
  { name: 'Charcoal Grey', swatch: '#3F3F46' },
  { name: 'Light Grey', swatch: '#D4D4D8', isLight: true },
  { name: 'Heather Grey', swatch: '#9CA3AF' },
  { name: 'Bottle Green', swatch: '#14532D' },
  { name: 'Olive Green', swatch: '#556B2F' },
  { name: 'Forest Green', swatch: '#166534' },
  { name: 'Maroon', swatch: '#800000' },
  { name: 'Wine Red', swatch: '#722F37' },
  { name: 'Mustard Yellow', swatch: '#D99B26' },
  { name: 'Sunshine Yellow', swatch: '#FACC15' },
  { name: 'Orange', swatch: '#EA580C' },
  { name: 'Lavender', swatch: '#C4B5FD' },
  { name: 'Beige', swatch: '#E6D7C3', isLight: true },
  { name: 'Coffee Brown', swatch: '#4B2E22' },
];

export const RECOMMENDED_BEST_OPTION = 'Recommended Best Option';

interface TeesZoneColorSelectorProps {
  selectedValues: string[];
  onToggle: (value: string) => void;
}

export const TeesZoneColorSelector: React.FC<TeesZoneColorSelectorProps> = ({
  selectedValues,
  onToggle,
}) => {
  const isRecommendedSelected = selectedValues.includes(RECOMMENDED_BEST_OPTION);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {AEROSOFT_COLOUR_SWATCHES.map((item) => {
          const checked = selectedValues.includes(item.name);
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => onToggle(item.name)}
              className={cn(
                'flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-[13px] transition-colors',
                checked
                  ? 'bg-[#FDF2F4] font-medium text-[#800020]'
                  : 'bg-white text-[#2A1A1D] hover:bg-[#FFF9F2]'
              )}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-4 w-4 shrink-0 rounded-full',
                    item.isLight && 'ring-1 ring-[#D6C7B8]'
                  )}
                  style={{ backgroundColor: item.swatch }}
                />
                <span className="truncate">{item.name}</span>
              </span>
              {checked && <Check className="h-3.5 w-3.5 shrink-0 text-[#800020]" />}
            </button>
          );
        })}
      </div>

      {/* Separate Intelligent Recommendation Option */}
      <button
        type="button"
        onClick={() => onToggle(RECOMMENDED_BEST_OPTION)}
        className={cn(
          'flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-colors',
          isRecommendedSelected
            ? 'bg-[#FDF2F4] text-[#800020]'
            : 'bg-[#FFFDF9] text-[#2A1A1D] hover:bg-[#FAF2E8]'
        )}
      >
        <span className="flex items-center gap-3">
          <span
            className={cn(
              'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
              isRecommendedSelected ? 'bg-[#800020] text-white' : 'bg-[#F3E9DC] text-[#800020]'
            )}
          >
            <Sparkles className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-[13.5px] font-medium">{RECOMMENDED_BEST_OPTION}</span>
            <span className="block text-[12px] text-[#6B5A5D]">
              Let TeesZone recommend the most suitable fabric colour based on your branding and usage.
            </span>
          </span>
        </span>
        <span
          className={cn(
            'flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
            isRecommendedSelected ? 'bg-[#800020] text-white' : 'bg-[#E8DCD0]'
          )}
        >
          {isRecommendedSelected && <Check className="h-3 w-3" />}
        </span>
      </button>
    </div>
  );
};
