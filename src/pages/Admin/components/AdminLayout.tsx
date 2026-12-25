import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BarChart3,
  Bell,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  FileEdit,
  FileText,
  Image as ImageIcon,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Package,
  Search,
  Settings,
  Shield,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { AdminUser } from '@/types/adminEnquiry';
import type { AdminModuleKey, EnquiryCategory } from '@/types/adminDashboard';

interface AdminLayoutProps {
  adminUser: AdminUser;
  activeModule: AdminModuleKey;
  onSelectModule: (mod: AdminModuleKey, subFilter?: EnquiryCategory | string) => void;
  activeEnquiryCategory?: EnquiryCategory;
  activeContentPage?: string;
  globalSearch: string;
  onGlobalSearchChange: (val: string) => void;
  pendingCount?: number;
  onOpenPasswordModal: () => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const ROLE_LABELS: Record<string, string> = {
  super_admin: 'Super Admin',
  content_manager: 'Content Manager',
  enquiry_manager: 'Enquiry Manager',
  sales_team: 'Sales Team',
  product_manager: 'Product Manager',
};

function canAccessModule(role: string | undefined, mod: AdminModuleKey): boolean {
  const r = role || 'super_admin';
  if (r === 'super_admin') return true;
  if (mod === 'overview') return true;
  if (r === 'content_manager') {
    return ['content', 'media', 'gallery', 'settings'].includes(mod);
  }
  if (r === 'enquiry_manager') {
    return ['enquiries', 'reports', 'notifications'].includes(mod);
  }
  if (r === 'sales_team') {
    return ['enquiries'].includes(mod);
  }
  if (r === 'product_manager') {
    return ['content'].includes(mod);
  }
  return false;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  adminUser,
  activeModule,
  onSelectModule,
  activeEnquiryCategory = 'all',
  activeContentPage = 'home',
  globalSearch,
  onGlobalSearchChange,
  pendingCount = 0,
  onOpenPasswordModal,
  onLogout,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [enquiriesExpanded, setEnquiriesExpanded] = useState(activeModule === 'enquiries');
  const [contentExpanded, setContentExpanded] = useState(activeModule === 'content');
  const [profileOpen, setProfileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const navItems: {
    key: AdminModuleKey;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    subItems?: { id: string; label: string }[];
  }[] = [
    { key: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    {
      key: 'enquiries',
      label: 'Enquiry Management',
      icon: ClipboardList,
      subItems: [
        { id: 'all', label: 'All Enquiries' },
        { id: 'school', label: 'School Uniform Enquiries' },
        { id: 'corporate_polo', label: 'Corporate Polo Enquiries' },
        { id: 'corporate_uniform', label: 'Corporate Uniform Enquiries' },
        { id: 'black_apparel', label: 'Black Apparel Wholesale' },
        { id: 'promotional_event', label: 'Promotional & Event Enquiries' },
        { id: 'sportswear', label: 'Sportswear Enquiries' },
      ],
    },
    {
      key: 'content',
      label: 'Website Content',
      icon: FileEdit,
      subItems: [
        { id: 'home', label: 'Homepage' },
        { id: 'about', label: 'About Us' },
        { id: 'products', label: 'Products' },
        { id: 'gallery', label: 'Gallery' },
        { id: 'contact', label: 'Contact' },
        { id: 'corporate-polo', label: 'Corporate Polo (AeroSoft)' },
        { id: 'corporate', label: 'Corporate Uniforms' },
        { id: 'blank', label: 'Blank Apparel Wholesale' },
        { id: 'school', label: 'School / Institutional' },
        { id: 'promotional', label: 'Promotional & Events' },
        { id: 'sportswear', label: 'Sportswear & Academics' },
        { id: 'school-uniforms', label: 'School Uniform Landing' },
        { id: 'product-images', label: 'Product Images Management' },
        { id: 'enquiry-pages', label: 'Enquiry Pages' },
        { id: 'navigation-footer', label: 'Navigation & Footer' },
        { id: 'seo', label: 'SEO Settings' },
      ],
    },
    { key: 'gallery', label: 'Gallery & Reviews', icon: Sparkles },
    { key: 'forms', label: 'Form Management', icon: FileText },
    { key: 'notifications', label: 'Email & Notifications', icon: Mail },
    { key: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { key: 'users', label: 'User Management', icon: Users },
    { key: 'settings', label: 'Website Settings', icon: Settings },
  ];

  const visibleNav = navItems.filter((item) => canAccessModule(adminUser.role, item.key));

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col bg-[#59061A] text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <Link to="/" className="flex items-center gap-2.5">
          <img
            src="/assets/logo/teeszone-logo.webp"
            alt="TeesZone"
            className="h-8 w-auto object-contain brightness-0 invert"
          />
          <span className="rounded bg-white/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#F8E2B0]">
            Admin
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Admin Sidebar">
        {visibleNav.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.key;
          const hasSubs = Boolean(item.subItems?.length);
          const isExpanded =
            (item.key === 'enquiries' && enquiriesExpanded) ||
            (item.key === 'content' && contentExpanded);

          return (
            <div key={item.key}>
              <button
                type="button"
                onClick={() => {
                  if (item.key === 'enquiries') {
                    setEnquiriesExpanded((v) => !v);
                    onSelectModule('enquiries', 'all');
                  } else if (item.key === 'content') {
                    setContentExpanded((v) => !v);
                    onSelectModule('content', activeContentPage);
                  } else {
                    onSelectModule(item.key);
                  }
                  if (!hasSubs) setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'bg-white text-[#59061A] shadow-sm'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {hasSubs &&
                  (isExpanded ? (
                    <ChevronDown className="h-4 w-4 opacity-70" />
                  ) : (
                    <ChevronRight className="h-4 w-4 opacity-70" />
                  ))}
              </button>

              {hasSubs && isExpanded && item.subItems && (
                <div className="mt-1 space-y-0.5 pl-9 pr-2">
                  {item.subItems.map((sub) => {
                    const subActive =
                      isActive &&
                      ((item.key === 'enquiries' && activeEnquiryCategory === sub.id) ||
                        (item.key === 'content' && activeContentPage === sub.id));
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => {
                          onSelectModule(item.key, sub.id);
                          setSidebarOpen(false);
                        }}
                        className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-[12.5px] transition-colors ${
                          subActive
                            ? 'bg-white/20 font-medium text-[#F8E2B0]'
                            : 'text-white/75 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4 text-[12px] text-white/75">
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-white hover:bg-white/15"
        >
          <span>View Public Website</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FFFDF9] text-[#0F172A]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{renderSidebarContent()}</aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
              onClick={() => setSidebarOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              initial={shouldReduceMotion ? false : { x: '-100%' }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? undefined : { x: '-100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="relative z-10 w-64 max-w-[80vw]"
            >
              {renderSidebarContent()}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navigation */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E8DCD0] bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-[#E8DCD0] p-2 text-[#59061A] hover:bg-[#FDF9F3] lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="relative hidden sm:block sm:w-72 md:w-96">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => onGlobalSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && globalSearch.trim()) {
                    onSelectModule('enquiries', 'all');
                  }
                }}
                placeholder="Search enquiries by name, ref, phone, email..."
                className="w-full rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] py-2 pl-9 pr-3 text-[13px] text-[#0F172A] placeholder:text-slate-400 focus:border-[#800020] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => onSelectModule('enquiries', 'all')}
              className="relative rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] p-2 text-[#59061A] hover:bg-[#FDF2F4]"
              title="Pending & New Enquiries"
            >
              <Bell className="h-4 w-4" />
              {pendingCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#800020] px-1 text-[10px] font-semibold text-white">
                  {pendingCount > 99 ? '99+' : pendingCount}
                </span>
              )}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className="flex items-center gap-2.5 rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] px-3 py-1.5 text-left hover:bg-[#FDF9F3]"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#800020] text-xs font-semibold text-white">
                  {adminUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden md:block">
                  <div className="text-[12.5px] font-medium leading-tight text-[#0F172A]">
                    {adminUser.name}
                  </div>
                  <div className="flex items-center gap-1 text-[10.5px] text-[#800020]">
                    <Shield className="h-2.5 w-2.5" />
                    <span>{ROLE_LABELS[adminUser.role || 'super_admin'] || 'Admin'}</span>
                  </div>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-xl border border-[#E8DCD0] bg-white py-1.5 shadow-lg">
                  <div className="border-b border-[#F1E7DC] px-3.5 py-2 text-[12px] text-slate-500">
                    {adminUser.email}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onOpenPasswordModal();
                    }}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-[13px] text-[#0F172A] hover:bg-[#FDF9F3]"
                  >
                    <KeyRound className="h-4 w-4 text-[#800020]" />
                    <span>Change Password</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onLogout();
                    }}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-[13px] text-red-700 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
};
