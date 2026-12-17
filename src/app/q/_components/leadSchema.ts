import { z } from 'zod';

export const leadSchema = z.object({
  website: z
    .string()
    .min(1, 'Website is required')
    .refine((val) => val.startsWith('https://'), {
      message: 'Website must start with https://',
    }),

  location: z.string().min(1, 'Target location is required'),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian phone number'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .refine((val) => val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: 'Invalid email address',
    }),
  description: z.string().min(10, 'Description must be at least 10 characters'),
});

export type LeadFormValues = z.infer<typeof leadSchema>;
