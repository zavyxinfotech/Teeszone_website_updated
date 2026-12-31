import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  GripVertical,
  History,
  Loader2,
  Plus,
  Save,
  Send,
  Trash2,
} from 'lucide-react';
import {
  fetchFormConfigs,
  fetchFormRevisions,
  saveFormConfig,
} from '@/services/adminV2Service';
import { clearCmsCache } from '@/hooks/useCmsContent';
import { PRODUCT_ENQUIRY_CONFIGS } from '@/data/productEnquiryConfigs';
import type { FormConfigRecord } from '@/types/adminDashboard';

interface BuilderField {
  name: string;
  label: string;
  type: string;
  placeholder?: string;
  helperText?: string;
  options?: string[];
  required: boolean;
  enabled: boolean;
}

interface ExtendedFormConfig extends Omit<FormConfigRecord, 'fields'> {
  version?: number;
  draft_fields?: BuilderField[] | null;
  fields: BuilderField[];
}

const FIELD_TYPES = [
  { value: 'text', label: 'Text' },
  { value: 'email', label: 'Email' },
  { value: 'tel', label: 'Mobile Number' },
  { value: 'number', label: 'Number' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'select', label: 'Dropdown' },
  { value: 'radio', label: 'Radio Buttons' },
  { value: 'checkbox-group', label: 'Checkboxes' },
  { value: 'date', label: 'Date Picker' },
  { value: 'file', label: 'File Upload' },
];

const SCHOOL_DEFAULT_FIELDS: BuilderField[] = [
  { name: 'schoolName', label: 'School Name', type: 'text', required: true, enabled: true },
  { name: 'contactPerson', label: 'Contact Person & Designation', type: 'text', required: true, enabled: true },
  { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', required: true, enabled: true },
  { name: 'cityDistrict', label: 'City / District', type: 'text', required: true, enabled: true },
  { name: 'uniformRequirements', label: 'Uniform Requirements', type: 'checkbox-group', required: true, enabled: true },
  { name: 'studentStrength', label: 'Student Strength', type: 'radio', required: true, enabled: true },
  { name: 'currentChallenges', label: 'Current Challenges', type: 'checkbox-group', required: false, enabled: true },
  { name: 'deliveryRequirement', label: 'Delivery Requirement', type: 'radio', required: true, enabled: true },
];

function buildDefaultForms(): ExtendedFormConfig[] {
  const productForms: ExtendedFormConfig[] = Object.values(PRODUCT_ENQUIRY_CONFIGS).map((cfg) => ({
    form_key: cfg.formKey,
    form_name: cfg.heroHeadingLine2,
    page_path: cfg.route,
    description: cfg.heroSubtitle,
    confirmation_message: cfg.successDescription,
    notify_emails: 'teeszoneoffice@gmail.com',
    is_active: true,
    version: 1,
    fields: cfg.sections.flatMap((s) =>
      s.fields.map((f) => ({
        name: f.name,
        label: f.label,
        type: f.type,
        placeholder: f.placeholder || '',
        helperText: f.helperText || '',
        options: f.options || [],
        required: Boolean(f.required),
        enabled: f.enabled !== false,
      }))
    ),
  }));

  return [
    {
      form_key: 'school_uniform_enquiry',
      form_name: 'School Uniform Form',
      page_path: '/school-uniform-enquiry',
      description: 'Institutional school uniform proposal request form.',
      confirmation_message:
        'Thank you! Your school uniform proposal request has been saved. Our institutional team will reach out shortly.',
      notify_emails: 'teeszoneoffice@gmail.com',
      is_active: true,
      version: 1,
      fields: SCHOOL_DEFAULT_FIELDS,
    },
    ...productForms,
  ];
}

export const FormManagement: React.FC = () => {
  const defaultForms = buildDefaultForms();
  const [forms, setForms] = useState<ExtendedFormConfig[]>(defaultForms);
  const [selectedKey, setSelectedKey] = useState<string>('school_uniform_enquiry');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [showRevisions, setShowRevisions] = useState(false);
  const [revisions, setRevisions] = useState<
    { id: number; version: number; action: string; created_by_name: string; created_at: string; fields: BuilderField[] }[]
  >([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchFormConfigs();
        if (res.forms.length > 0) {
          setForms(
            defaultForms.map((df) => {
              const saved = res.forms.find((f) => f.form_key === df.form_key) as ExtendedFormConfig | undefined;
              if (!saved) return df;
              return {
                ...df,
                ...saved,
                fields:
                  (saved.draft_fields && saved.draft_fields.length > 0
                    ? saved.draft_fields
                    : saved.fields && saved.fields.length > 0
                      ? saved.fields
                      : df.fields) as BuilderField[],
              };
            })
          );
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const current = forms.find((f) => f.form_key === selectedKey) || forms[0];

  const updateCurrent = (patch: Partial<ExtendedFormConfig>) => {
    setForms((prev) => prev.map((f) => (f.form_key === current.form_key ? { ...f, ...patch } : f)));
  };

  const updateField = (idx: number, patch: Partial<BuilderField>) => {
    const next = [...current.fields];
    next[idx] = { ...next[idx], ...patch };
    updateCurrent({ fields: next });
  };

  const addField = () => {
    const id = `custom_${Date.now().toString(36)}`;
    updateCurrent({
      fields: [
        ...current.fields,
        {
          name: id,
          label: 'New Custom Field',
          type: 'text',
          placeholder: 'Enter details',
          helperText: '',
          options: [],
          required: false,
          enabled: true,
        },
      ],
    });
  };

  const removeField = (idx: number) => {
    const target = current.fields[idx];
    if (
      typeof window !== 'undefined' &&
      !window.confirm(`Remove field "${target?.label || target?.name || 'this field'}" from ${current.form_name}?`)
    ) {
      return;
    }
    updateCurrent({
      fields: current.fields.filter((_, i) => i !== idx),
    });
  };

  const moveField = (from: number, to: number) => {
    if (to < 0 || to >= current.fields.length || from === to) return;
    const next = [...current.fields];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    updateCurrent({ fields: next });
  };

  const handleSave = async (action: 'save_draft' | 'publish') => {
    setSaving(true);
    setFeedback(null);
    try {
      const res = await saveFormConfig({
        action,
        formKey: current.form_key,
        formName: current.form_name,
        pagePath: current.page_path,
        description: current.description || '',
        confirmationMessage: current.confirmation_message,
        notifyEmails: current.notify_emails || 'teeszoneoffice@gmail.com',
        fields: current.fields,
        isActive: current.is_active,
      });
      if (res.version) {
        updateCurrent({ version: res.version });
      }
      clearCmsCache();
      setFeedback(res.message);
    } finally {
      setSaving(false);
    }
  };

  const loadRevisions = async () => {
    setShowRevisions((v) => !v);
    if (!showRevisions) {
      const res = await fetchFormRevisions(current.form_key);
      setRevisions(res.revisions as typeof revisions);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-xl font-medium text-[#0F172A]">Form Management</h1>
          <p className="text-[13px] text-slate-500">
            Dynamically add, edit, reorder, enable/disable, preview, and publish fields for every enquiry form.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select enquiry form"
            value={current.form_key}
            onChange={(e) => {
              setSelectedKey(e.target.value);
              setFeedback(null);
              setShowRevisions(false);
            }}
            className="w-full sm:w-64 rounded-xl border border-[#E8DCD0] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#0F172A] focus:border-[#800020] focus:outline-none"
          >
            {forms.map((f) => (
              <option key={f.form_key} value={f.form_key}>
                {f.form_name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setPreviewMode((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FAF4EC] px-3.5 py-2 text-[12.5px] font-medium text-[#59061A]"
          >
            <Eye className="h-3.5 w-3.5" />
            {previewMode ? 'Back to Editor' : 'Preview Form'}
          </button>
          <button
            type="button"
            onClick={loadRevisions}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FAF4EC] px-3.5 py-2 text-[12.5px] font-medium text-[#59061A]"
          >
            <History className="h-3.5 w-3.5" />
            History (v{current.version || 1})
          </button>
        </div>
      </div>

      {feedback && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-700">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {showRevisions && (
        <div className="rounded-2xl bg-white p-5">
          <h2 className="mb-3 text-[14px] font-medium text-[#0F172A]">Version History</h2>
          {revisions.length === 0 ? (
            <p className="text-[12.5px] text-slate-400">No saved revisions yet.</p>
          ) : (
            <div className="divide-y divide-[#F1E7DC] text-[12.5px]">
              {revisions.map((rev) => (
                <div key={rev.id} className="flex items-center justify-between py-2">
                  <div>
                    <span className="font-medium text-[#800020]">v{rev.version}</span> ({rev.action}) by{' '}
                    {rev.created_by_name || 'Admin'} — {rev.created_at}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      updateCurrent({ fields: rev.fields });
                      setShowRevisions(false);
                    }}
                    className="rounded-lg bg-[#FAF4EC] px-2.5 py-1 text-[12px] font-medium text-[#59061A]"
                  >
                    Restore
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {loading ? (
        <div className="flex h-40 items-center justify-center rounded-2xl bg-white">
          <Loader2 className="h-5 w-5 animate-spin text-[#800020]" />
        </div>
      ) : previewMode ? (
        <div className="rounded-2xl bg-[#FAF4EC] p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-heading text-lg font-medium text-[#1E1B18]">{current.form_name} (Preview)</h2>
              <p className="text-[12.5px] text-slate-500">{current.description}</p>
            </div>
            <span className="rounded-full bg-[#800020] px-3 py-1 text-[11.5px] text-white">
              {current.page_path}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {current.fields
              .filter((f) => f.enabled !== false)
              .map((f) => (
                <div key={f.name} className="space-y-1">
                  <label className="block text-[12.5px] font-medium text-[#2A1A1D]">
                    {f.label}
                    {f.required && <span className="ml-1 text-[#800020]">*</span>}
                  </label>
                  {f.type === 'textarea' ? (
                    <textarea
                      disabled
                      rows={2}
                      placeholder={f.placeholder}
                      className="w-full rounded-xl bg-white px-3 py-2 text-sm text-slate-500"
                    />
                  ) : f.type === 'select' ? (
                    <select disabled className="w-full rounded-xl bg-white px-3 py-2 text-sm text-slate-500">
                      <option>Select {f.label}</option>
                      {(f.options || []).map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      disabled
                      type="text"
                      placeholder={f.placeholder || f.type}
                      className="w-full rounded-xl bg-white px-3 py-2 text-sm text-slate-500"
                    />
                  )}
                  {f.helperText && <p className="text-[11px] text-slate-500">{f.helperText}</p>}
                </div>
              ))}
          </div>
        </div>
      ) : (
        <div className="space-y-5 rounded-2xl bg-white p-5">
          {/* General Settings */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[12px] font-medium text-slate-600">Form Name</label>
              <input
                type="text"
                value={current.form_name}
                onChange={(e) => updateCurrent({ form_name: e.target.value })}
                className="w-full rounded-xl bg-[#FCF7F1] px-3.5 py-2 text-[13px] outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[12px] font-medium text-slate-600">Notification Emails</label>
              <input
                type="text"
                value={current.notify_emails || ''}
                onChange={(e) => updateCurrent({ notify_emails: e.target.value })}
                className="w-full rounded-xl bg-[#FCF7F1] px-3.5 py-2 text-[13px] outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[12px] font-medium text-slate-600">Confirmation Message</label>
              <input
                type="text"
                value={current.confirmation_message}
                onChange={(e) => updateCurrent({ confirmation_message: e.target.value })}
                className="w-full rounded-xl bg-[#FCF7F1] px-3.5 py-2 text-[13px] outline-none"
              />
            </div>
          </div>

          {/* Dynamic Fields Builder */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[14px] font-medium text-[#0F172A]">
                Form Fields ({current.fields.length}) — Drag or use arrows to reorder
              </h2>
              <button
                type="button"
                onClick={addField}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FAF4EC] px-3 py-1.5 text-[12.5px] font-medium text-[#800020]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Field
              </button>
            </div>

            <div className="space-y-2.5">
              {current.fields.map((field, idx) => {
                const needsOptions = ['select', 'radio', 'checkbox-group'].includes(field.type);
                return (
                  <div
                    key={`${field.name}-${idx}`}
                    draggable
                    onDragStart={() => setDragIdx(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragIdx !== null) moveField(dragIdx, idx);
                      setDragIdx(null);
                    }}
                    className="rounded-xl bg-[#FCF7F1] p-3.5"
                  >
                    <div className="grid grid-cols-1 items-center gap-2.5 sm:grid-cols-12">
                      <div className="flex items-center gap-2 sm:col-span-4">
                        <GripVertical className="h-4 w-4 shrink-0 cursor-grab text-slate-400" />
                        <input
                          type="text"
                          value={field.label}
                          onChange={(e) => updateField(idx, { label: e.target.value })}
                          placeholder="Field label"
                          className="w-full rounded-lg bg-white px-2.5 py-1.5 text-[13px] outline-none"
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <select
                          value={field.type}
                          onChange={(e) => updateField(idx, { type: e.target.value })}
                          className="w-full rounded-lg bg-white px-2.5 py-1.5 text-[12.5px] outline-none"
                        >
                          {FIELD_TYPES.map((ft) => (
                            <option key={ft.value} value={ft.value}>
                              {ft.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center gap-3 text-[12px] text-slate-600 sm:col-span-3">
                        <label className="flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={Boolean(field.required)}
                            onChange={(e) => updateField(idx, { required: e.target.checked })}
                          />
                          Required
                        </label>
                        <label className="flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            checked={field.enabled !== false}
                            onChange={(e) => updateField(idx, { enabled: e.target.checked })}
                          />
                          Enabled
                        </label>
                      </div>

                      <div className="flex items-center justify-end gap-1 sm:col-span-2">
                        <button
                          type="button"
                          onClick={() => moveField(idx, idx - 1)}
                          className="rounded-lg bg-white p-1.5 text-slate-500 hover:text-[#800020]"
                          title="Move up"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveField(idx, idx + 1)}
                          className="rounded-lg bg-white p-1.5 text-slate-500 hover:text-[#800020]"
                          title="Move down"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeField(idx)}
                          className="rounded-lg bg-white p-1.5 text-red-500 hover:bg-red-50"
                          title="Delete field"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <input
                        type="text"
                        value={field.placeholder || ''}
                        onChange={(e) => updateField(idx, { placeholder: e.target.value })}
                        placeholder="Placeholder text"
                        className="rounded-lg bg-white px-2.5 py-1.5 text-[12px] outline-none"
                      />
                      <input
                        type="text"
                        value={field.helperText || ''}
                        onChange={(e) => updateField(idx, { helperText: e.target.value })}
                        placeholder="Helper description (optional)"
                        className="rounded-lg bg-white px-2.5 py-1.5 text-[12px] outline-none"
                      />
                      {needsOptions && (
                        <input
                          type="text"
                          value={(field.options || []).join(', ')}
                          onChange={(e) =>
                            updateField(idx, {
                              options: e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            })
                          }
                          placeholder="Comma-separated options (e.g., Option 1, Option 2)"
                          className="rounded-lg bg-white px-2.5 py-1.5 text-[12px] outline-none sm:col-span-2"
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-2.5 pt-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('save_draft')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FAF4EC] px-4 py-2.5 text-[13px] font-medium text-[#59061A] disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              Save Draft
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('publish')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#800020] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#59061A] disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              Publish Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
