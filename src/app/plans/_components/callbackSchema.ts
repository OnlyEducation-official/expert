import { z } from 'zod';
// import { BUDGETS, SERVICES } from './HeroSection';
const SERVICES = [
  'Digital Marketing Services',
  'SEO Services',
  'Campaign Marketing',
  'Brand Promotion',
  'Influencer Marketing',
  'Web Development',
] as const;

const BUDGETS = [
  'Less than 10k',
  '10k to 20k',
  '20k to 50k',
  '50k to 1L',
  '1L to 2L',
  '2L to 5L',
  '5L to 10L',
  'More than 10L',
] as const;
export const callbackSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian phone number'),
  service: z.enum(SERVICES),
  budget: z.enum(BUDGETS),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .refine((val) => val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: 'Invalid email address',
    }),
  robot: z.boolean().refine((val) => val === true, {
    message: 'Please confirm you are not a robot',
  }),
});

export type CallbackFormValues = z.infer<typeof callbackSchema>;
