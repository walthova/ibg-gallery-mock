'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  galleryInquirySchema,
  type GalleryInquiryFormData,
} from '@/lib/validations'
import { submitGalleryInquiry } from '@/app/actions'
import Link from 'next/link'

export function GalleryInquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<GalleryInquiryFormData>({
    resolver: zodResolver(galleryInquirySchema),
  })

  const onSubmit = async (data: GalleryInquiryFormData) => {
    setIsSubmitting(true)
    const formData = new FormData()
    Object.entries(data).forEach(([key, value]) => {
      if (value) formData.append(key, value)
    })

    const result = await submitGalleryInquiry(formData)

    setIsSubmitting(false)

    if (result.success) {
      setIsSuccess(true)
      reset()
    }
  }

  if (isSuccess) {
    return (
      <div className="rounded-sm border border-foreground/10 bg-background p-8 text-center">
        <h3 className="mb-2 text-xl font-semibold">Inquiry Received</h3>
        <p className="mb-6 text-muted-foreground">
          Thank you for your interest in partnering with IBG Collection. We will review
          your inquiry and respond within 48 hours.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/relics">
            <Button variant="outline">View Collection</Button>
          </Link>
          <Link href="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            {...register('name')}
            disabled={isSubmitting}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            {...register('email')}
            disabled={isSubmitting}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            type="tel"
            {...register('phone')}
            disabled={isSubmitting}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-destructive">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="city">City *</Label>
          <Input
            id="city"
            {...register('city')}
            disabled={isSubmitting}
          />
          {errors.city && (
            <p className="mt-1 text-sm text-destructive">{errors.city.message}</p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          rows={6}
          placeholder="Tell us about your venue, timeline, and exhibition concept..."
          {...register('message')}
          disabled={isSubmitting}
        />
        {errors.message && (
          <p className="mt-1 text-sm text-destructive">{errors.message.message}</p>
        )}
      </div>

      {/* Honeypot field */}
      <input
        type="text"
        {...register('honeypot')}
        style={{ position: 'absolute', left: '-9999px' }}
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
      />

      <Button type="submit" disabled={isSubmitting} size="lg" className="w-full">
        {isSubmitting ? 'Submitting...' : 'Submit Partnership Inquiry'}
      </Button>
    </form>
  )
}
