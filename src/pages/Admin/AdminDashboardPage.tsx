import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, X } from 'lucide-react';
import { usePageSEO } from '@/hooks/usePageSEO';
import {
  UnauthorizedError,
  adminLogout,
  changeAdminPassword,
  getAdminSession,
} from '@/services/adminApiService';
import {
  bulkUpdateEnquiries,
  deleteUnifiedEnquiry,
  fetchUnifiedEnquiries,
  setV2CsrfToken,
  type UnifiedEnquiryFilters,
} from '@/services/adminV2Service';
import type { AdminUser } from '@/types/adminEnquiry';
import type {
  AdminModuleKey,
  EnquiryCategory,
  TeamMemberSummary,
  UnifiedEnquiryRecord,
  UnifiedEnquiryStats,
  UnifiedEnquiryStatus,
} from '@/types/adminDashboard';
import { AdminLayout } from './components/AdminLayout';
import { DashboardOverview } from './modules/DashboardOverview';
import { EnquiryManagement } from './modules/EnquiryManagement';
import { WebsiteContentManager } from './modules/WebsiteContentManager';
import { GalleryManagement } from './modules/GalleryManagement';
import { FormManagement } from './modules/FormManagement';
import { NotificationsManagement } from './modules/NotificationsManagement';
import { ReportsAnalytics } from './modules/ReportsAnalytics';
import { UserManagement } from './modules/UserManagement';
import { WebsiteSettings } from './modules/WebsiteSettings';
import '@/styles/schoolUniforms.css';

const DEFAULT_FILTERS: UnifiedEnquiryFilters = {
  category: 'all',
  status: '',
  assignedTo: '',
  search: '',
  dateFrom: '',
  dateTo: '',
  followUp: '',
  sort: 'newest',
  page: 1,
  perPage: 15,
};

const VALID_MODULES: AdminModuleKey[] = [
  'overview',
  'enquiries',
  'content',
  'gallery',
  'forms',
  'notifications',
  'reports',
  'users',
  'settings',
];

function isValidModule(val: string | undefined | null): val is AdminModuleKey {
  return !!val && VALID_MODULES.includes(val as AdminModuleKey);
}

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const routeParams = useParams<{ module?: string; page?: string; section?: string }>();

  const initialModule = isValidModule(searchParams.get('module'))
    ? (searchParams.get('module') as AdminModuleKey)
    : isValidModule(routeParams.module)
      ? (routeParams.module as AdminModuleKey)
      : 'overview';
  const initialContentPage = searchParams.get('page') || routeParams.page || 'home';
  const initialContentSection = searchParams.get('section') || routeParams.section || '';
  const initialCategory = (searchParams.get('category') as EnquiryCategory) || 'all';

  const [authChecking, setAuthChecking] = useState(true);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);

  const [activeModule, setActiveModule] = useState<AdminModuleKey>(initialModule);
  const [activeContentPage, setActiveContentPage] = useState<string>(initialContentPage);
  const [activeContentSection, setActiveContentSection] = useState<string>(initialContentSection);

  const [filters, setFilters] = useState<UnifiedEnquiryFilters>({
    ...DEFAULT_FILTERS,
    category: initialCategory,
  });
  const [stats, setStats] = useState<UnifiedEnquiryStats>({
    total: 0,
    new: 0,
    pending: 0,
    contacted: 0,
    quotationSent: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
  });
  const [categoryBreakdown, setCategoryBreakdown] = useState<{ category: string; count: number }[]>([]);
  const [monthlyTrend, setMonthlyTrend] = useState<{ month: string; count: number }[]>([]);
  const [pendingFollowUps, setPendingFollowUps] = useState<Partial<UnifiedEnquiryRecord>[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMemberSummary[]>([]);
  const [enquiries, setEnquiries] = useState<UnifiedEnquiryRecord[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    perPage: 15,
    totalFiltered: 0,
    totalPages: 1,
  });
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);

  // Change password modal
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);
  const [changingPassword, setChangingPassword] = useState(false);

  usePageSEO({
    title: 'Admin Dashboard — TeesZone Website Management',
    description: 'Centralized TeesZone Website, Content, Product & Enquiry Management System.',
    canonicalPath: '/admin/dashboard',
  });

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const session = await getAdminSession();
        if (!active) return;
        if (session.setupRequired) {
          navigate('/admin/register', { replace: true });
          return;
        }
        if (!session.authenticated || !session.user) {
          navigate('/admin/login', { replace: true });
          return;
        }
        if (session.csrfToken) {
          setV2CsrfToken(session.csrfToken);
        }
        setAdminUser(session.user);
      } catch {
        if (active) navigate('/admin/login', { replace: true });
      } finally {
        if (active) setAuthChecking(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [navigate]);

  const loadEnquiries = useCallback(async () => {
    if (!adminUser) return;
    setLoadingEnquiries(true);
    try {
      const res = await fetchUnifiedEnquiries(filters);
      setStats(res.stats);
      setCategoryBreakdown(res.categoryBreakdown);
      setMonthlyTrend(res.monthlyTrend);
      setPendingFollowUps(res.pendingFollowUps);
      setTeamMembers(res.teamMembers);
      setEnquiries(res.enquiries);
      setPagination(res.pagination);
    } catch (err) {
      if (err instanceof UnauthorizedError) {
        navigate('/admin/login', { replace: true });
      }
    } finally {
      setLoadingEnquiries(false);
    }
  }, [adminUser, filters, navigate]);

  useEffect(() => {
    if (!authChecking && adminUser) {
      void loadEnquiries();
    }
  }, [authChecking, adminUser, loadEnquiries]);

  const syncUrlParams = useCallback(
    (mod: AdminModuleKey, opts?: { page?: string; section?: string; category?: string }) => {
      const next = new URLSearchParams();
      if (mod !== 'overview') {
        next.set('module', mod);
      }
      if (mod === 'content') {
        const p = opts?.page ?? activeContentPage;
        const s = opts?.section !== undefined ? opts.section : activeContentSection;
        if (p) next.set('page', p);
        if (s) next.set('section', s);
      } else if (mod === 'enquiries') {
        const c = opts?.category ?? filters.category;
        if (c && c !== 'all') next.set('category', c);
      }
      setSearchParams(next, { replace: true });
    },
    [activeContentPage, activeContentSection, filters.category, setSearchParams]
  );

  const handleSelectModule = (mod: AdminModuleKey, sub?: string) => {
    setActiveModule(mod);
    if (mod === 'enquiries') {
      const cat = (sub as EnquiryCategory) || filters.category || 'all';
      if (sub) {
        setFilters((prev) => ({ ...prev, category: cat, page: 1 }));
      }
      syncUrlParams(mod, { category: cat });
      return;
    }
    if (mod === 'content') {
      const nextPage = sub || activeContentPage || 'home';
      const pageChanged = sub && sub !== activeContentPage;
      if (sub) {
        setActiveContentPage(nextPage);
        if (pageChanged) setActiveContentSection('');
      }
      syncUrlParams(mod, { page: nextPage, section: pageChanged ? '' : activeContentSection });
      return;
    }
    syncUrlParams(mod);
  };

  const handleSelectContentPage = (pageKey: string) => {
    const pageChanged = pageKey !== activeContentPage;
    setActiveContentPage(pageKey);
    if (pageChanged) setActiveContentSection('');
    syncUrlParams('content', { page: pageKey, section: pageChanged ? '' : activeContentSection });
  };

  const handleSelectContentSection = (sectionKey: string) => {
    setActiveContentSection(sectionKey);
    syncUrlParams('content', { page: activeContentPage, section: sectionKey });
  };

  const handleLogout = async () => {
    try {
      await adminLogout();
    } finally {
      navigate('/admin/login', { replace: true });
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(null);
    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }
    setChangingPassword(true);
    try {
      const res = await changeAdminPassword({ currentPassword, newPassword });
      setPasswordSuccess(res.message);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : 'Unable to change password.');
    } finally {
      setChangingPassword(false);
    }
  };

  if (authChecking || !adminUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFDF9]">
        <Loader2 className="h-8 w-8 animate-spin text-[#800020]" />
      </div>
    );
  }

  return (
    <AdminLayout
      adminUser={adminUser}
      activeModule={activeModule}
      onSelectModule={handleSelectModule}
      activeEnquiryCategory={filters.category}
      activeContentPage={activeContentPage}
      globalSearch={filters.search}
      onGlobalSearchChange={(val) => setFilters((prev) => ({ ...prev, search: val, page: 1 }))}
      pendingCount={stats.new + stats.pending}
      onOpenPasswordModal={() => setPasswordModalOpen(true)}
      onLogout={() => void handleLogout()}
    >
      {activeModule === 'overview' && (
        <DashboardOverview
          stats={stats}
          categoryBreakdown={categoryBreakdown}
          monthlyTrend={monthlyTrend}
          recentEnquiries={enquiries}
          pendingFollowUps={pendingFollowUps}
          dateFrom={filters.dateFrom}
          dateTo={filters.dateTo}
          selectedCategory={filters.category}
          onFilterChange={(patch) => setFilters((prev) => ({ ...prev, ...patch, page: 1 }))}
          onNavigate={handleSelectModule}
          onViewEnquiry={() => handleSelectModule('enquiries', 'all')}
        />
      )}

      {activeModule === 'enquiries' && (
        <EnquiryManagement
          enquiries={enquiries}
          teamMembers={teamMembers}
          filters={filters}
          pagination={pagination}
          loading={loadingEnquiries}
          onFiltersChange={(patch) => {
            setFilters((prev) => ({ ...prev, ...patch }));
            if (patch.category !== undefined) {
              syncUrlParams('enquiries', { category: patch.category });
            }
          }}
          onRefresh={() => void loadEnquiries()}
          onBulkUpdate={async (ids: number[], status: UnifiedEnquiryStatus) => {
            await bulkUpdateEnquiries(ids, status);
            await loadEnquiries();
          }}
          onDelete={async (id: number) => {
            await deleteUnifiedEnquiry(id);
            await loadEnquiries();
          }}
        />
      )}

      {activeModule === 'content' && (
        <WebsiteContentManager
          activePage={activeContentPage}
          onSelectPage={handleSelectContentPage}
          activeSection={activeContentSection}
          onSelectSection={handleSelectContentSection}
        />
      )}

      {activeModule === 'gallery' && <GalleryManagement />}
      {activeModule === 'forms' && <FormManagement />}
      {activeModule === 'notifications' && <NotificationsManagement />}
      {activeModule === 'reports' && (
        <ReportsAnalytics
          stats={stats}
          categoryBreakdown={categoryBreakdown}
          monthlyTrend={monthlyTrend}
        />
      )}
      {activeModule === 'users' && <UserManagement />}
      {activeModule === 'settings' && <WebsiteSettings />}

      {/* Change Password Modal */}
      {passwordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleChangePassword}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#F1E7DC] pb-3">
              <h2 className="text-lg font-semibold text-[#0F172A]">Change Password</h2>
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="rounded-lg p-1 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {passwordError && (
              <div className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{passwordError}</span>
              </div>
            )}
            {passwordSuccess && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-700">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{passwordSuccess}</span>
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Current Password</label>
              <input
                required
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">New Password</label>
              <input
                required
                type="password"
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Confirm New Password</label>
              <input
                required
                type="password"
                minLength={8}
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="rounded-xl border border-[#E8DCD0] px-4 py-2 text-[13px]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={changingPassword}
                className="rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]"
              >
                {changingPassword ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  );
}

export default AdminDashboardPage;
