import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { navigationLinks, productNavCategories } from '@/data/navigation';
import { X, ArrowRight, ChevronDown } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuote?: () => void;
  ctaLabel?: string;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [productsOpen, setProductsOpen] = useState(true);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 md:hidden"
            aria-hidden="true"
          />

          {/* Drawer: ~80% mobile screen width */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 w-[80%] max-w-[340px] bg-[#FFFDF9] z-50 p-5 flex flex-col justify-between shadow-2xl md:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
          >
            <div>
              {/* Header: Close button on the right */}
              <div className="flex items-center justify-end pb-3 border-b border-burgundy-100/60">
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 text-charcoal-700 hover:text-[#80011F] hover:bg-burgundy-50 rounded-full transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="py-4 space-y-1.5">
                {navigationLinks.map((item, idx) => {
                  const isProducts = item.path === '/products';

                  return (
                    <motion.div
                      key={item.path}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.32,
                              delay: 0.06 + idx * 0.045,
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                    >
                      {isProducts ? (
                        <div>
                          <div className="flex items-center gap-1">
                            <NavLink
                              to={item.path}
                              onClick={onClose}
                              className={({ isActive }) =>
                                `flex-1 flex items-center justify-between px-3.5 py-2.5 rounded-xl font-heading font-semibold text-sm transition-colors ${
                                  isActive
                                    ? 'bg-[#80011F] text-white shadow-soft'
                                    : 'text-charcoal-800 hover:bg-burgundy-50 hover:text-[#80011F]'
                                }`
                              }
                            >
                              <span>{item.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                            </NavLink>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setProductsOpen((prev) => !prev);
                              }}
                              aria-label={
                                productsOpen ? 'Collapse product categories' : 'Expand product categories'
                              }
                              aria-expanded={productsOpen}
                              className="p-2.5 rounded-xl text-charcoal-700 hover:bg-burgundy-50 hover:text-[#80011F] transition-colors cursor-pointer shrink-0"
                            >
                              <ChevronDown
                                className={`w-4 h-4 transition-transform duration-200 ${
                                  productsOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                          </div>

                          <AnimatePresence initial={false}>
                            {productsOpen && (
                              <motion.div
                                initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="mt-1 ml-3.5 pl-3 border-l border-burgundy-200/80 space-y-1 py-1">
                                  {productNavCategories.map((cat) => (
                                    <NavLink
                                      key={cat.path}
                                      to={cat.path}
                                      onClick={onClose}
                                      className={({ isActive }) =>
                                        `block px-2.5 py-2 rounded-lg font-heading text-[13px] leading-snug whitespace-nowrap truncate transition-colors ${
                                          isActive
                                            ? 'text-[#80011F] font-semibold bg-burgundy-50/80'
                                            : 'text-charcoal-700 hover:text-[#80011F] hover:bg-burgundy-50/50'
                                        }`
                                      }
                                    >
                                      {cat.label}
                                    </NavLink>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <NavLink
                          to={item.path}
                          onClick={onClose}
                          className={({ isActive }) =>
                            `flex items-center justify-between px-3.5 py-2.5 rounded-xl font-heading font-semibold text-sm transition-colors ${
                              isActive
                                ? 'bg-[#80011F] text-white shadow-soft'
                                : 'text-charcoal-800 hover:bg-burgundy-50 hover:text-[#80011F]'
                            }`
                          }
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </NavLink>
                      )}
                    </motion.div>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
