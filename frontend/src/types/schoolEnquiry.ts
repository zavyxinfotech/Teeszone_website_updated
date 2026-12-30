export interface SchoolEnquiryFormData {
  schoolName: string;
  contactPerson: string;
  mobileNumber: string;
  cityDistrict: string;
  uniformRequirements: string[];
  studentStrength: string;
  currentChallenges: string[];
  otherChallenge?: string;
  deliveryRequirement: string;
  specificDeliveryDate?: string;
  submissionToken: string;
  website?: string;
}

export interface SchoolEnquirySubmissionResult {
  success: boolean;
  message: string;
  enquiryId?: number | string;
  emailStatus?: 'sent' | 'failed';
}
