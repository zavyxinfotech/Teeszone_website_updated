import { z } from 'zod';

export const UNIFORM_REQUIREMENT_OPTIONS = [
  {
    value: 'Regular School Uniforms (Shirts, Trousers, Skirts, etc.)',
    title: 'Regular School Uniforms',
    subtitle: '(Shirts, Trousers, Skirts, etc.)',
  },
  {
    value: 'Sports & House Uniforms (T-shirts, Track Suits, etc.)',
    title: 'Sports & House Uniforms',
    subtitle: '(T-shirts, Track Suits, etc.)',
  },
  {
    value: 'School Event T-Shirts (Annual Day, Events, Trips, etc.)',
    title: 'School Event T-Shirts',
    subtitle: '(Annual Day, Events, Trips, etc.)',
  },
  {
    value: 'Complete Uniform Solution (Regular + Sports + Events)',
    title: 'Complete Uniform Solution',
    subtitle: '(Regular + Sports + Events)',
  },
] as const;

export const STUDENT_STRENGTH_RADIO_OPTIONS = [
  'Below 500',
  '500–1,000',
  '1,000–2,000',
  '2,000+',
] as const;

export const CURRENT_CHALLENGES_OPTIONS = [
  'Quality Issues',
  'Delivery Delays',
  'Size & Fitting Issues',
  'Pricing Concerns',
  'Fabric Quality',
  'Supplier Confirmation',
  'Parent / Student Complaints',
  'Other',
] as const;

export const DELIVERY_REQUIREMENT_OPTIONS = [
  'Before June 2027 Reopening',
  'Other Specific Date',
  'Not Yet Decided',
] as const;

export const schoolEnquirySchema = z
  .object({
    schoolName: z
      .string()
      .trim()
      .min(2, 'Please enter your school name.')
      .max(200, 'School name is too long.'),
    contactPerson: z
      .string()
      .trim()
      .min(2, 'Please enter the contact person and designation.')
      .max(200, 'Contact person & designation is too long.'),
    mobileNumber: z
      .string()
      .trim()
      .refine(
        (val) => {
          const digits = val.replace(/\D/g, '');
          return (
            (digits.length === 10 && /^[6-9]/.test(digits)) ||
            (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2)))
          );
        },
        { message: 'Please enter a valid 10-digit Indian mobile number.' }
      ),
    cityDistrict: z
      .string()
      .trim()
      .min(2, 'Please enter your city or district.')
      .max(120, 'City / District is too long.'),
    uniformRequirements: z
      .array(z.string())
      .min(1, 'Please select at least one uniform requirement.'),
    studentStrength: z
      .string()
      .trim()
      .min(1, 'Please select the approximate student strength.'),
    currentChallenges: z.array(z.string()),
    otherChallenge: z
      .string()
      .trim()
      .max(300, 'Specific challenge description cannot exceed 300 characters.')
      .optional(),
    deliveryRequirement: z
      .string()
      .trim()
      .min(1, 'Please select a delivery requirement.'),
    specificDeliveryDate: z.string().trim().optional(),
    submissionToken: z.string().min(8),
    website: z.string().max(0).optional(),
  })
  .superRefine((data, ctx) => {
    if (
      data.currentChallenges.includes('Other') &&
      (!data.otherChallenge || data.otherChallenge.trim().length < 2)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['otherChallenge'],
        message: 'Please specify your challenge.',
      });
    }

    if (data.deliveryRequirement === 'Other Specific Date') {
      if (!data.specificDeliveryDate || !/^\d{4}-\d{2}-\d{2}$/.test(data.specificDeliveryDate)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['specificDeliveryDate'],
          message: 'Please choose a specific delivery date.',
        });
      }
    }
  });

export type SchoolEnquirySchemaInput = z.infer<typeof schoolEnquirySchema>;
