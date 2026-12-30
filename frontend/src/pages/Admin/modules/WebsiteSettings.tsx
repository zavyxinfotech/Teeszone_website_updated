import React, { useEffect, useState } from 'react';
import { CheckCircle2, Globe, Loader2, Save } from 'lucide-react';
import { fetchSiteSettings, saveSiteSettings } from '@/services/adminV2Service';
import { companyContact } from '@/data/navigation';

const DEFAULT_SETTINGS: Record<string, string> = {
  site_title: 'TeesZone | Custom Corporate Polo T-Shirts & Uniforms',
  site_tagline: 'Elevate Your Style with Custom Tees',
  company_phone: companyContact.phone,
  company_whatsapp: companyContact.whatsapp,
  company_email: companyContact.email,
  company_address: companyContact.address,
  company_hours: companyContact.hours,
  company_gstin: companyContact.gstin,
  social_instagram: companyContact.socials.instagram,
  social_facebook: companyContact.socials.facebook,
  social_youtube: companyContact.socials.youtube,
  social_linkedin: companyContact.socials.linkedin,
  seo_home_title: 'Custom Corporate Polo T-Shirts & Uniforms | TeesZone',
  seo_home_description: 'Custom corporate polo T-shirts, uniforms and branded apparel for businesses and institutions.',
  seo_school_title: 'School Uniform Manufacturer & Supplier | TeesZone',
  seo_school_description: 'Customised school uniforms, sportswear, house uniforms and event T-shirts for educational institutions.',
  og_image_url: '/assets/logo/teeszone-logo.webp',
  favicon_url: '/favicon.ico',
};

export const WebsiteSettings: React.FC = () => {
  const [settings, setSettings] = useState<Record<string, string>>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchSiteSettings();
        if (Object.keys(res.settings).length > 0) {
          setSettings({ ...DEFAULT_SETTINGS, ...res.settings });
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await saveSiteSettings('general', settings);
      setFeedback(res.message);
    } finally {
      setSaving(false);
    }
  };

  const renderField = (key: string, label: string, isTextarea = false) => (
    <div key={key}>
      <label className="mb-1 block text-xs font-medium text-slate-600">{label}</label>
      {isTextarea ? (
        <textarea
          rows={2}
          value={settings[key] || ''}
          onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
          className="w-full rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] px-3 py-2 text-[13px]"
        />
      ) : (
        <input
          type="text"
          value={settings[key] || ''}
          onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
          className="w-full rounded-xl border border-[#E8DCD0] bg-[#FFFDF9] px-3 py-2 text-[13px]"
        />
      )}
    </div>
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-heading text-xl font-semibold text-[#0F172A]">Website Settings & SEO</h1>
        <p className="text-[13px] text-slate-500">
          Manage global contact details, social links, favicon, Open Graph image, and page-specific SEO metadata.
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
        <form onSubmit={handleSave} className="space-y-5">
          <div className="rounded-2xl border border-[#E8DCD0] bg-white p-5 space-y-4">
            <h2 className="flex items-center gap-2 text-[15px] font-semibold text-[#0F172A]">
              <Globe className="h-4 w-4 text-[#800020]" /> Brand & Contact Information
            </h2>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {renderField('site_title', 'Website Title')}
              {renderField('site_tagline', 'Brand Tagline')}
              {renderField('company_phone', 'Primary Phone Number')}
              {renderField('company_whatsapp', 'WhatsApp Number (with country code)')}
              {renderField('company_email', 'Official Email')}
              {renderField('company_gstin', 'GSTIN')}
              {renderField('company_hours', 'Business Hours')}
              {renderField('favicon_url', 'Favicon URL')}
              <div className="sm:col-span-2">{renderField('company_address', 'Office Address', true)}</div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8DCD0] bg-white p-5 space-y-4">
            <h2 className="text-[15px] font-semibold text-[#0F172A]">Social Media Links</h2>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {renderField('social_instagram', 'Instagram URL')}
              {renderField('social_facebook', 'Facebook URL')}
              {renderField('social_youtube', 'YouTube URL')}
              {renderField('social_linkedin', 'LinkedIn URL')}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8DCD0] bg-white p-5 space-y-4">
            <h2 className="text-[15px] font-semibold text-[#0F172A]">Page-Specific SEO & Open Graph</h2>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {renderField('seo_home_title', 'Homepage SEO Title')}
              {renderField('seo_school_title', 'School Uniforms SEO Title')}
              {renderField('seo_home_description', 'Homepage Meta Description', true)}
              {renderField('seo_school_description', 'School Uniforms Meta Description', true)}
              {renderField('og_image_url', 'Default Open Graph Image URL')}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#800020] px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#59061A]"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Website Settings'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
