import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Shield, UserPlus } from 'lucide-react';
import { createAdminUser, fetchAdminUsers, updateAdminUser } from '@/services/adminV2Service';
import type { AdminRole, AdminUserRecord, AuditLogRecord } from '@/types/adminDashboard';

const ROLES: { value: AdminRole; label: string; desc: string }[] = [
  { value: 'super_admin', label: 'Super Admin', desc: 'Full access to all modules and settings' },
  { value: 'content_manager', label: 'Website Content Manager', desc: 'Edit website text, media, gallery, and SEO' },
  { value: 'enquiry_manager', label: 'Enquiry Manager', desc: 'View, assign, export, and delete enquiries' },
  { value: 'sales_team', label: 'Sales Team', desc: 'View enquiries, update statuses, add follow-ups' },
  { value: 'product_manager', label: 'Product Manager', desc: 'Manage products, categories, and media' },
];

export const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'sales_team' as AdminRole });

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminUsers();
      setUsers(res.users);
      setAuditLogs(res.auditLogs);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);
    try {
      const res = await createAdminUser(newUser);
      setFeedback(res.message);
      setNewUser({ name: '', email: '', password: '', role: 'sales_team' });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create user.');
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-heading text-xl font-semibold text-[#0F172A]">User & Role Management</h1>
        <p className="text-[13px] text-slate-500">
          Manage administrator accounts, role-based permissions, and activity audit logs.
        </p>
      </div>

      {feedback && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          <span>{feedback}</span>
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] text-red-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#800020]" />
        </div>
      ) : (
        <>
          {/* Create User Form */}
          <form onSubmit={handleCreate} className="grid grid-cols-1 gap-3 rounded-2xl border border-[#E8DCD0] bg-white p-4 sm:grid-cols-5">
            <input
              required
              type="text"
              placeholder="Full Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
            />
            <input
              required
              type="email"
              placeholder="Email Address"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
            />
            <input
              required
              type="password"
              minLength={8}
              placeholder="Password (8+ chars)"
              value={newUser.password}
              onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
            />
            <select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value as AdminRole })}
              className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
            >
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]"
            >
              <UserPlus className="h-4 w-4" /> Add User
            </button>
          </form>

          {/* Users Table */}
          <div className="overflow-hidden rounded-2xl border border-[#E8DCD0] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px]">
              <thead className="border-b border-[#E8DCD0] bg-[#FDF9F3] text-[11.5px] font-semibold uppercase text-[#59061A]">
                <tr>
                  <th className="px-4 py-3">Admin User</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Last Login</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1E7DC]">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="px-4 py-3">
                      <div className="font-medium text-[#0F172A]">{u.name}</div>
                      <div className="text-[11.5px] text-slate-500">{u.email}</div>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={u.role}
                        onChange={async (e) => {
                          await updateAdminUser({ id: u.id, role: e.target.value, isActive: u.is_active });
                          await load();
                        }}
                        className="rounded-lg border border-[#E8DCD0] bg-[#FFFDF9] px-2.5 py-1 text-[12.5px]"
                      >
                        {ROLES.map((r) => (
                          <option key={r.value} value={r.value}>{r.label}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-[12px] text-slate-500">{u.last_login_at || 'Never'}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await updateAdminUser({ id: u.id, role: u.role, isActive: !u.is_active });
                            await load();
                          } catch (err) {
                            setError(err instanceof Error ? err.message : 'Unable to update user.');
                          }
                        }}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          u.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {u.is_active ? 'Active' : 'Disabled'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>
          </div>

          {/* Activity Audit Logs */}
          <div className="rounded-2xl border border-[#E8DCD0] bg-white p-5">
            <div className="mb-3 flex items-center gap-2 text-[15px] font-semibold text-[#0F172A]">
              <Shield className="h-4 w-4 text-[#800020]" /> Recent Admin Activity Logs
            </div>
            <div className="max-h-64 space-y-2 overflow-y-auto text-[12px]">
              {auditLogs.map((log) => (
                <div key={log.id} className="flex items-center justify-between rounded-lg bg-[#FFFDF9] px-3 py-2 border border-[#F1E7DC]">
                  <div>
                    <strong className="text-[#59061A]">{log.action}</strong> on{' '}
                    <span>{log.entity_type}</span> {log.entity_id ? `#${log.entity_id}` : ''} by{' '}
                    <span className="font-medium">{log.admin_email}</span>
                  </div>
                  <span className="text-slate-400">{log.created_at}</span>
                </div>
              ))}
              {auditLogs.length === 0 && (
                <p className="py-4 text-center text-slate-400">No activity logs yet.</p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
