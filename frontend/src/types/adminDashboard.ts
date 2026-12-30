export type AdminRole =
  | 'super_admin'
  | 'content_manager'
  | 'enquiry_manager'
  | 'sales_team'
  | 'product_manager';

export type AdminModuleKey =
  | 'overview'
  | 'enquiries'
  | 'content'
  | 'media'
  | 'products'
  | 'gallery'
  | 'forms'
  | 'notifications'
  | 'reports'
  | 'users'
  | 'settings';

export type EnquiryCategory =
  | 'all'
  | 'school'
  | 'corporate_polo'
  | 'corporate_uniform'
  | 'black_apparel'
  | 'promotional_event'
  | 'sportswear'
  | 'corporate'
  | 'custom_tshirt'
  | 'bulk'
  | 'quick_quote'
  | 'general';

export type UnifiedEnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Requirement Collected'
  | 'Quotation Sent'
  | 'Negotiation'
  | 'Order Confirmed'
  | 'Production'
  | 'Completed'
  | 'Follow-up Required'
  | 'Cancelled'
  | 'Not Interested';

export const UNIFIED_STATUS_OPTIONS: UnifiedEnquiryStatus[] = [
  'New',
  'Contacted',
  'Requirement Collected',
  'Quotation Sent',
  'Negotiation',
  'Order Confirmed',
  'Production',
  'Completed',
  'Follow-up Required',
  'Cancelled',
  'Not Interested',
];

export const ENQUIRY_CATEGORY_LABELS: Record<EnquiryCategory, string> = {
  all: 'All Enquiries',
  school: 'School Uniform Enquiries',
  corporate_polo: 'Corporate Polo Enquiries',
  corporate_uniform: 'Corporate Uniform Enquiries',
  black_apparel: 'Black Apparel Wholesale',
  promotional_event: 'Promotional & Event Enquiries',
  sportswear: 'Sportswear Enquiries',
  corporate: 'Corporate (Legacy)',
  custom_tshirt: 'Custom T-Shirts',
  bulk: 'Bulk / Blank Orders',
  quick_quote: 'Quick Quotes',
  general: 'General Contact',
};

export interface UnifiedEnquiryRecord {
  id: number;
  reference_no: string;
  category: Exclude<EnquiryCategory, 'all'>;
  product_name?: string | null;
  enquiry_type?: string | null;
  customer_name: string;
  organization_name: string | null;
  email: string | null;
  phone: string;
  city_district: string | null;
  requirement_type: string | null;
  quantity: string | null;
  preferred_contact: string | null;
  message: string | null;
  details: Record<string, unknown> | null;
  status: UnifiedEnquiryStatus;
  assigned_to: number | null;
  assigned_name: string | null;
  follow_up_date: string | null;
  source_page: string | null;
  created_at: string;
  updated_at: string;
}

export interface EnquiryNoteRecord {
  id: number;
  admin_user_id: number | null;
  admin_name: string;
  note: string;
  status_from: string | null;
  status_to: string | null;
  created_at: string;
}

export interface UnifiedEmailLog {
  id: number;
  recipient_email: string;
  recipient_type: string;
  subject: string;
  status: 'sent' | 'failed';
  error_message: string | null;
  created_at: string;
}

export interface UnifiedEnquiryStats {
  total: number;
  new: number;
  pending: number;
  contacted: number;
  quotationSent: number;
  confirmed: number;
  completed: number;
  cancelled: number;
}

export interface TeamMemberSummary {
  id: number;
  name: string;
  email: string;
  role: AdminRole;
}

export interface CmsSectionRecord {
  id: number;
  page_key: string;
  section_key: string;
  title: string;
  content: Record<string, unknown>;
  draft: Record<string, unknown> | null;
  is_enabled: boolean;
  sort_order: number;
  published_at: string | null;
  updated_at: string;
}

export interface CmsRevisionRecord {
  id: number;
  section_id: number;
  page_key: string;
  section_key: string;
  content: Record<string, unknown>;
  action: 'draft' | 'publish' | 'restore';
  created_by_name: string | null;
  created_at: string;
}

export interface MediaAssetRecord {
  id: number;
  folder: string;
  title: string;
  file_path: string;
  mobile_file_path: string | null;
  alt_text: string | null;
  width: number | null;
  height: number | null;
  file_size: number | null;
  mime_type: string | null;
  created_at: string;
  s3_key?: string | null;
  used_in?: string[];
}

export interface AdminProductRecord {
  id: number;
  slug: string;
  name: string;
  category_slug: string;
  category_label: string;
  tagline: string;
  description: string;
  image: string;
  images: string[];
  fabrics: string[];
  gsm_range: string;
  moq: string;
  brandingTechniques: string[];
  features: string[];
  best_for: string;
  is_visible: boolean;
  sort_order: number;
}

export interface AdminProductCategory {
  id: number;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  is_visible: boolean | number;
}

export interface GalleryItemRecord {
  id: number;
  category_slug: string;
  title: string;
  description: string | null;
  image_url: string;
  is_enabled: boolean | number;
  sort_order: number;
}

export interface ClientReviewRecord {
  id: number;
  client_name: string;
  organization: string | null;
  rating: number;
  review_text: string;
  avatar_url?: string | null;
  sort_order?: number;
  is_enabled: boolean | number;
}

export interface FormFieldConfig {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date';
  required: boolean;
  enabled: boolean;
  placeholder?: string;
  options?: string[];
}

export interface FormConfigRecord {
  id?: number;
  form_key: string;
  form_name: string;
  page_path: string;
  description: string;
  confirmation_message: string;
  notify_emails: string;
  fields: FormFieldConfig[];
  is_active: boolean;
}

export interface SmtpStatusInfo {
  configured: boolean;
  host: string;
  port: number;
  encryption: string;
  fromEmail: string;
  fromName: string;
  notifyTo: string;
}

export interface EmailTemplateRecord {
  id: number;
  template_key: string;
  category: string;
  recipient_type: 'admin' | 'customer';
  subject: string;
  body_html: string;
  is_enabled: boolean | number;
}

export interface AdminUserRecord {
  id: number;
  name: string;
  email: string;
  role: AdminRole;
  permissions: string[];
  is_active: boolean;
  last_login_at: string | null;
  created_at: string;
}

export interface AuditLogRecord {
  id: number;
  admin_email: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  details_json: string | null;
  ip_address: string | null;
  created_at: string;
}
