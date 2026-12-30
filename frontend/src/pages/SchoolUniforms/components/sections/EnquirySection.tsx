import { useEffect, useRef, useState } from 'react';
import { PromotionalPanel } from './quotation/PromotionalPanel';

export function EnquirySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    );
  });

  useEffect(() => {
    if (isVisible) return;
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="enquiry-campaign"
      aria-label="2027-28 academic year school uniform campaign"
      className="w-full scroll-mt-20 border-y border-burgundy-100/60 bg-[#59061A]"
    >
      <PromotionalPanel isVisible={isVisible} />
    </section>
  );
}
