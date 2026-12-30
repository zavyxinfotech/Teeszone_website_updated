import { useState } from 'react';
import { Calendar, ChevronDown, Headphones, Shirt, Trophy, type LucideIcon } from 'lucide-react';
import type { FAQItem } from '@/data/schoolUniforms/faqs';
import { cn } from '@/lib/utils';

interface FAQAccordionProps {
  items: FAQItem[];
  isVisible: boolean;
}

const ICON_MAP: Record<FAQItem['iconName'], LucideIcon> = {
  shirt: Shirt,
  trophy: Trophy,
  calendar: Calendar,
  headphones: Headphones,
};

export function FAQAccordion({ items, isVisible }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#F0E2E5] border-b border-[#F0E2E5]">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const headingId = `faq-heading-${item.id}`;
        const panelId = `faq-panel-${item.id}`;
        const ItemIcon = ICON_MAP[item.iconName];
        const isWarmIcon = index === 0 || index === 2;

        return (
          <div
            key={item.id}
            style={{ transitionDelay: `${160 + index * 90}ms` }}
            className={cn(
              'relative transition-all duration-700 ease-out',
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            )}
          >
            {/* Active Left Golden Accent Indicator */}
            <span
              aria-hidden="true"
              className={cn(
                'absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-[#C9A227] transition-all duration-300 ease-out origin-center',
                isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
              )}
            />

            <h3>
              <button
                id={headingId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="group flex min-h-[58px] w-full items-center justify-between gap-3.5 py-4 pl-3.5 pr-1 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800020] focus-visible:ring-offset-2 sm:gap-4 sm:py-4.5 sm:pl-4"
              >
                <span className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                  <span
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3',
                      isOpen
                        ? 'bg-[#800020] text-[#FFF7ED]'
                        : isWarmIcon
                          ? 'bg-[#FBF2D8] text-[#800020]'
                          : 'bg-[#FDF2F4] text-[#800020]'
                    )}
                  >
                    <ItemIcon className="h-[17px] w-[17px] stroke-[1.6]" aria-hidden="true" />
                  </span>

                  <span
                    className={cn(
                      'text-[15px] font-medium leading-[1.45] transition-all duration-200 sm:text-[16px]',
                      isOpen
                        ? 'text-[#59061A]'
                        : 'text-[#0F172A] group-hover:translate-x-0.5 group-hover:text-[#800020]'
                    )}
                  >
                    {item.question}
                  </span>
                </span>

                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    'h-4 w-4 shrink-0 stroke-[1.75] text-[#800020] transition-transform duration-300 ease-out',
                    isOpen && 'rotate-180'
                  )}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={headingId}
              className={cn(
                'grid transition-all duration-300 ease-out',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className="overflow-hidden">
                <p className="pb-4 pl-[52px] pr-4 text-[13.5px] font-normal leading-[1.65] text-[#475569] sm:pb-5 sm:pl-[68px] sm:text-[14.5px]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
