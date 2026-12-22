export type EnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Quotation Sent'
  | 'Follow-up Required'
  | 'Completed'
  | 'Cancelled';

export const ENQUIRY_STATUS_OPTIONS: EnquiryStatus[] = [
  'New',
  'Contacted',
  'Quotation Sent',
  'Follow-up Required',
  'Completed',
  'Cancelled',
];

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role?: string;
  permissions?: string[];
}

export interface AdminSessionState {
  authenticated: boolean;
  setupRequired: boolean;
  user: AdminUser | null;
  csrfToken: string;
}

export interface EnquiryRecord {
  id: number;
  schoolName: string;
  contactPerson: string;
  mobileNumber: string;
  cityDistrict: string;
  uniformRequirements: string[];
  studentStrength: string;
  currentChallenges: string[];
  otherChallenge: string;
  deliveryRequirement: string;
  specificDeliveryDate: string;
  enquiryStatus: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface EmailLogRecord {
  id: number;
  recipient_email: string;
  subject: string;
  status: 'sent' | 'failed';
  error_message: string | null;
  created_at: string;
}

export interface EnquiryStats {
  total: number;
  new: number;
  contacted: number;
  quotationSent: number;
  completed: number;
}

export interface EnquiryPagination {
  page: number;
  perPage: number;
  totalFiltered: number;
  totalPages: number;
}

export interface EnquiryFilters {
  search: string;
  schoolName: string;
  contactPerson: string;
  mobileNumber: string;
  cityDistrict: string;
  uniformRequirement: string;
  studentStrength: string;
  currentChallenge: string;
  deliveryRequirement: string;
  enquiryStatus: string;
  submissionDate: string;
  dateFrom: string;
  dateTo: string;
  sort: 'newest' | 'oldest';
  page: number;
  perPage: number;
}

export const DEFAULT_ENQUIRY_FILTERS: EnquiryFilters = {
  search: '',
  schoolName: '',
  contactPerson: '',
  mobileNumber: '',
  cityDistrict: '',
  uniformRequirement: '',
  studentStrength: '',
  currentChallenge: '',
  deliveryRequirement: '',
  enquiryStatus: '',
  submissionDate: '',
  dateFrom: '',
  dateTo: '',
  sort: 'newest',
  page: 1,
  perPage: 15,
};
