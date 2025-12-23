import { z } from 'zod'

export const waitlistSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  honeypot: z.string().max(0).optional(),
})

export const inquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
  relic_slug: z.string().optional(),
  honeypot: z.string().max(0).optional(),
})

export const galleryInquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
  city: z.string().min(2, 'City must be at least 2 characters'),
  honeypot: z.string().max(0).optional(),
})

export const viewingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  city: z.string().min(2, 'City must be at least 2 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
  budget_range: z.string().optional(),
  honeypot: z.string().max(0).optional(),
})

export type WaitlistFormData = z.infer<typeof waitlistSchema>
export type InquiryFormData = z.infer<typeof inquirySchema>
export type GalleryInquiryFormData = z.infer<typeof galleryInquirySchema>
export type ViewingFormData = z.infer<typeof viewingSchema>
