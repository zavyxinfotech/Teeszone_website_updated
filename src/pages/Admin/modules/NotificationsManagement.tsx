import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Mail, Send, ShieldCheck } from 'lucide-react';
import {
  fetchNotificationsConfig,
  saveEmailTemplate,
  sendTestEmail,
} from '@/services/adminV2Service';
import type { EmailTemplateRecord, SmtpStatusInfo, UnifiedEmailLog } from '@/types/adminDashboard';

export const NotificationsManagement: React.FC = () => {
  const [smtp, setSmtp] = useState<SmtpStatusInfo | null>(null);
  const [templates, setTemplates] = useState<EmailTemplateRecord[]>([]);
  const [logs, setLogs] = useState<UnifiedEmailLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [testEmail, setTestEmail] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const [tplForm, setTplForm] = useState({
    templateKey: 'corporate_admin',
    category: 'corporate',
    recipientType: 'admin' as 'admin' | 'customer',
    subject: 'New Corporate Enquiry – TeesZone',
    bodyHtml: '<p>A new corporate enquiry has been submitted.</p>',
    isEnabled: true,
  });

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchNotificationsConfig();
      setSmtp(res.smtpStatus);
      setTemplates(res.templates);
      setLogs(res.logs);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const handleSaveTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await saveEmailTemplate(tplForm);
    setFeedback(res.message);
    await load();
  };

  const handleSendTest = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await sendTestEmail(testEmail);
    setFeedback(res.message);
    setTestEmail('');
    await load();
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-heading text-xl font-semibold text-[#0F172A]">Email & Notifications</h1>
        <p className="text-[13px] text-slate-500">
          Monitor SMTP health, manage category email templates, and inspect delivery logs.
        </p>
      </div>

      {feedback && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          <span>{feedback}</span>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#800020]" />
        </div>
      ) : (
        <>
          {/* SMTP Status Card (Secrets Never Exposed) */}
          {smtp && (
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#E8DCD0] bg-white p-5 md:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-[14px] font-semibold text-[#0F172A]">
                  <ShieldCheck className={`h-4 w-4 ${smtp.configured ? 'text-emerald-600' : 'text-amber-600'}`} />
                  SMTP Configuration Status: {smtp.configured ? 'Connected' : 'Incomplete'}
                </div>
                <div className="mt-2 space-y-1 text-[12.5px] text-slate-600">
                  <div>Host: <strong>{smtp.host}:{smtp.port}</strong> ({smtp.encryption})</div>
                  <div>From: <strong>{smtp.fromName} &lt;{smtp.fromEmail}&gt;</strong></div>
                  <div>Default Admin Notify: <strong>{smtp.notifyTo}</strong></div>
                  <div className="text-[11px] text-slate-400">SMTP passwords are stored securely on the server and never exposed in UI.</div>
                </div>
              </div>
              <form onSubmit={handleSendTest} className="flex flex-col justify-center gap-2">
                <label className="text-xs font-medium text-slate-600">Send Test Notification Email</label>
                <div className="flex gap-2">
                  <input
                    required
                    type="email"
                    placeholder="admin@teeszone.in"
                    value={testEmail}
                    onChange={(e) => setTestEmail(e.target.value)}
                    className="flex-1 rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]"
                  >
                    <Send className="h-3.5 w-3.5" /> Test
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Template Editor */}
          <form onSubmit={handleSaveTemplate} className="space-y-3 rounded-2xl border border-[#E8DCD0] bg-white p-5">
            <h2 className="text-[15px] font-semibold text-[#0F172A]">Configure Email Template</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <select
                value={tplForm.category}
                onChange={(e) =>
                  setTplForm({
                    ...tplForm,
                    category: e.target.value,
                    templateKey: `${e.target.value}_${tplForm.recipientType}`,
                  })
                }
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              >
                <option value="school">School Uniforms</option>
                <option value="corporate">Corporate Uniforms</option>
                <option value="custom_tshirt">Custom T-Shirts</option>
                <option value="bulk">Bulk Orders</option>
                <option value="general">General Contact</option>
              </select>
              <select
                value={tplForm.recipientType}
                onChange={(e) => {
                  const rt = e.target.value as 'admin' | 'customer';
                  setTplForm({ ...tplForm, recipientType: rt, templateKey: `${tplForm.category}_${rt}` });
                }}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              >
                <option value="admin">Admin Notification</option>
                <option value="customer">Customer Confirmation</option>
              </select>
              <input
                type="text"
                placeholder="Email Subject"
                value={tplForm.subject}
                onChange={(e) => setTplForm({ ...tplForm, subject: e.target.value })}
                className="rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
              />
            </div>
            <textarea
              rows={3}
              value={tplForm.bodyHtml}
              onChange={(e) => setTplForm({ ...tplForm, bodyHtml: e.target.value })}
              className="w-full rounded-xl border border-[#E8DCD0] px-3 py-2 text-[13px]"
            />
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-slate-500">Saved templates: {templates.length}</span>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#800020] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#59061A]"
              >
                <Mail className="h-4 w-4" /> Save Template
              </button>
            </div>
          </form>

          {/* Recent Email Logs */}
          <div className="rounded-2xl border border-[#E8DCD0] bg-white p-5">
            <h2 className="mb-3 text-[15px] font-semibold text-[#0F172A]">Recent Email Delivery Logs</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12.5px]">
                <thead className="border-b border-[#E8DCD0] text-slate-500">
                  <tr>
                    <th className="py-2 pr-4">Recipient</th>
                    <th className="py-2 pr-4">Type</th>
                    <th className="py-2 pr-4">Subject</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1E7DC]">
                  {logs.map((l) => (
                    <tr key={l.id}>
                      <td className="py-2 pr-4 font-medium">{l.recipient_email}</td>
                      <td className="py-2 pr-4 capitalize">{l.recipient_type}</td>
                      <td className="py-2 pr-4">{l.subject}</td>
                      <td className="py-2 pr-4">
                        <span className={l.status === 'sent' ? 'text-emerald-700 font-medium' : 'text-red-600 font-medium'}>
                          {l.status}
                        </span>
                      </td>
                      <td className="py-2 text-slate-500">{l.created_at}</td>
                    </tr>
                  ))}
                  {logs.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-slate-400">No email logs yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
