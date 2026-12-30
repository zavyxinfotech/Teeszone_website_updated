import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { navigationLinks, productNavCategories } from '@/data/navigation';
import { MobileMenu } from './MobileMenu';
import { ChevronDown, Menu } from 'lucide-react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { prefetchRouteResources } from '@/utils/mediaPreload';
import { useCmsContent } from '@/hooks/useCmsContent';

interface NavbarProps {
  onOpenQuote?: () => void;
  sticky?: boolean;
  forceSolid?: boolean;
  ctaLabel?: string;
  ctaLabelCompact?: string;
  logoOnly?: boolean;
  onLogoClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  sticky = false,
  forceSolid = false,
  logoOnly = false,
  onLogoClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isScrolled } = useScrollProgress();
  const shouldReduceMotion = useReducedMotion();
  const { getSectionText } = useCmsContent();
  const logoImage = getSectionText('navigation-footer', 'navbar', 'logoImage', '/assets/logo/teeszone-logo.webp');
  const navLabelMap: Record<string, string> = {
    '/': getSectionText('navigation-footer', 'navbar', 'homeLabel', 'Home'),
    '/about': getSectionText('navigation-footer', 'navbar', 'aboutLabel', 'About'),
    '/products': getSectionText('navigation-footer', 'navbar', 'productsLabel', 'Products'),
    '/gallery': getSectionText('navigation-footer', 'navbar', 'galleryLabel', 'Gallery'),
    '/contact': getSectionText('navigation-footer', 'navbar', 'contactLabel', 'Contact'),
  };

  return (
    <>
      <header
        className={`${sticky ? 'sticky' : 'fixed'} top-0 left-0 right-0 z-40 w-full transition-all duration-300 border-none shadow-none ${
          isScrolled || forceSolid
            ? 'bg-white/95 backdrop-blur-md py-2.5 sm:py-3 md:py-4 border-b border-burgundy-100/50'
            : 'bg-transparent py-3.5 sm:py-4 md:py-5 lg:py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo - Larger on Desktop only */}
            <Link
              to="/"
              onClick={(e) => {
                if (onLogoClick) {
                  e.preventDefault();
                  onLogoClick();
                }
              }}
              className="flex items-center group shrink-0"
              aria-label="TeesZone Home"
            >
              <img loading="eager" decoding="async" src={logoImage}
                alt="TeesZone - elevate your style with custom tees"
                className="h-9 xs:h-10 sm:h-11 md:h-12 lg:h-[58px] xl:h-[62px] w-auto object-contain transition-transform duration-300 group-hover:scale-102"
              />
            </Link>

            {/* Desktop Navigation Links - Cleanly balanced across header without CTA gap */}
            {!logoOnly && (
            <nav className="hidden md:flex items-center gap-1 md:gap-2 lg:gap-4 xl:gap-6">
              {navigationLinks.map((item) => {
                const isProducts = item.path === '/products';
                const navLink = (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onMouseEnter={() => prefetchRouteResources(item.path)}
                    onFocus={() => prefetchRouteResources(item.path)}
                    className={({ isActive }) =>
                      `group relative inline-flex items-center gap-1 px-2.5 md:px-3 lg:px-4 xl:px-5 py-1.5 lg:py-2.5 rounded-full font-heading text-[14px] md:text-[14.5px] lg:text-[16.5px] xl:text-[17.5px] font-medium transition-colors duration-200 whitespace-nowrap hover:bg-transparent ${
                        isActive
                          ? 'text-burgundy-700 font-semibold'
                          : 'text-charcoal-800 hover:text-burgundy-700'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{navLabelMap[item.path] || item.label}</span>
                        {isProducts && (
                          <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                        )}
                        {isActive ? (
                          shouldReduceMotion ? (
                            <span className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-[#80011F]" />
                          ) : (
                            <motion.span
                              layoutId="navbar-active-underline"
                              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                              className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-[#80011F]"
                            />
                          )
                        ) : (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-[#80011F]/75 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                );

                if (!isProducts) return navLink;

                return (
                  <div key={item.path} className="relative group/dropdown">
                    {navLink}
                    <div className="invisible opacity-0 translate-y-1 group-hover/dropdown:visible group-hover/dropdown:opacity-100 group-hover/dropdown:translate-y-0 group-focus-within/dropdown:visible group-focus-within/dropdown:opacity-100 group-focus-within/dropdown:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2 z-50 min-w-[240px]">
                      <div className="rounded-2xl bg-white border border-burgundy-100/80 shadow-soft-lg py-2 px-1.5">
                        {productNavCategories.map((cat) => (
                          <NavLink
                            key={cat.path}
                            to={cat.path}
                            onMouseEnter={() => prefetchRouteResources(cat.path)}
                            className={({ isActive }) =>
                              `block px-3.5 py-2 rounded-xl font-heading text-[13.5px] transition-colors hover:bg-transparent ${
                                isActive
                                  ? 'text-[#80011F] font-semibold underline underline-offset-4'
                                  : 'text-charcoal-800 hover:text-[#80011F] hover:underline underline-offset-4'
                              }`
                            }
                          >
                            {cat.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </nav>
            )}

            {/* Mobile Hamburger Button */}
            {!logoOnly && (
            <div className="flex md:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-1.5 xs:p-2 text-charcoal-900 hover:text-burgundy-700 hover:bg-burgundy-50 rounded-lg transition-colors cursor-pointer"
                aria-label="Open menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-6 h-6 stroke-[2.2]" />
              </button>
            </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {!logoOnly && (
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
      )}
    </>
  );
};
