'use server'

import { createServerClient } from '@/lib/supabase/server'
import {
  waitlistSchema,
  inquirySchema,
  galleryInquirySchema,
  viewingSchema,
} from '@/lib/validations'

export async function submitWaitlist(formData: FormData) {
  const data = {
    email: formData.get('email'),
    honeypot: formData.get('honeypot'),
  }

  const validation = waitlistSchema.safeParse(data)

  if (!validation.success) {
    return { success: false, error: validation.error.errors[0].message }
  }

  if (validation.data.honeypot) {
    return { success: false, error: 'Invalid submission' }
  }

  try {
    const supabase = createServerClient()
    const { error } = await supabase
      .from('waitlist')
      .insert({ email: validation.data.email })

    if (error) {
      if (error.code === '23505') {
        return { success: false, error: 'Email already on waitlist' }
      }
      throw error
    }

    return { success: true }
  } catch (error) {
    console.error('Waitlist error:', error)
    return { success: false, error: 'Failed to join waitlist' }
  }
}

export async function submitInquiry(formData: FormData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    message: formData.get('message'),
    relic_slug: formData.get('relic_slug'),
    honeypot: formData.get('honeypot'),
  }

  const validation = inquirySchema.safeParse(data)

  if (!validation.success) {
    return { success: false, error: validation.error.errors[0].message }
  }

  if (validation.data.honeypot) {
    return { success: false, error: 'Invalid submission' }
  }

  try {
    const supabase = createServerClient()
    const { error } = await supabase.from('inquiries').insert({
      type: 'general',
      name: validation.data.name,
      email: validation.data.email,
      phone: validation.data.phone || null,
      message: validation.data.message,
      relic_slug: validation.data.relic_slug || null,
    })

    if (error) throw error

    return { success: true }
  } catch (error) {
    console.error('Inquiry error:', error)
    return { success: false, error: 'Failed to submit inquiry' }
  }
}

export async function submitGalleryInquiry(formData: FormData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    message: formData.get('message'),
    city: formData.get('city'),
    honeypot: formData.get('honeypot'),
  }

  const validation = galleryInquirySchema.safeParse(data)

  if (!validation.success) {
    return { success: false, error: validation.error.errors[0].message }
  }

  if (validation.data.honeypot) {
    return { success: false, error: 'Invalid submission' }
  }

  try {
    const supabase = createServerClient()
    const { error } = await supabase.from('inquiries').insert({
      type: 'gallery',
      name: validation.data.name,
      email: validation.data.email,
      phone: validation.data.phone || null,
      message: validation.data.message,
      city: validation.data.city,
    })

    if (error) throw error

    return { success: true }
  } catch (error) {
    console.error('Gallery inquiry error:', error)
    return { success: false, error: 'Failed to submit inquiry' }
  }
}

export async function submitViewing(formData: FormData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    city: formData.get('city'),
    message: formData.get('message'),
    budget_range: formData.get('budget_range'),
    honeypot: formData.get('honeypot'),
  }

  const validation = viewingSchema.safeParse(data)

  if (!validation.success) {
    return { success: false, error: validation.error.errors[0].message }
  }

  if (validation.data.honeypot) {
    return { success: false, error: 'Invalid submission' }
  }

  try {
    const supabase = createServerClient()
    const { error } = await supabase.from('inquiries').insert({
      type: 'viewing',
      name: validation.data.name,
      email: validation.data.email,
      message: validation.data.message,
      city: validation.data.city,
      budget_range: validation.data.budget_range || null,
    })

    if (error) throw error

    return { success: true }
  } catch (error) {
    console.error('Viewing error:', error)
    return { success: false, error: 'Failed to submit viewing request' }
  }
}
