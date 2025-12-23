'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { viewingSchema, type ViewingFormData } from '@/lib/validations'
import { submitViewing } from '@/app/actions'
import Link from 'next/link'

export function ViewingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<ViewingFormData>({
    resolver: zodResolver(viewingSchema),
  })

  const onSubmit = async (data: ViewingFormData) => {
    setIsSubmitting(true)
    const formData = new FormData()
    Object.entries(data).forEach(([key, value]) => {
      if (value) formData.append(key, value)
    })

    const result = await submitViewing(formData)

    setIsSubmitting(false)

    if (result.success) {
      setIsSuccess(true)
      reset()
    }
  }

  if (isSuccess) {
    return (
      <div className="rounded-sm border border-foreground/10 bg-background p-8 text-center">
        <h3 className="mb-2 text-xl font-semibold">Viewing Request Received</h3>
        <p className="mb-6 text-muted-foreground">
          Thank you for your interest in viewing IBG Collection works. We will contact you
          within 24 hours to confirm your appointment details.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/relics">
            <Button variant="outline">Browse Relics</Button>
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
          <Input id="name" {...register('name')} disabled={isSubmitting} />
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
          <Label htmlFor="city">City *</Label>
          <Input id="city" {...register('city')} disabled={isSubmitting} />
          {errors.city && (
            <p className="mt-1 text-sm text-destructive">{errors.city.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="budget_range">Budget Range</Label>
          <Select
            onValueChange={(value) => setValue('budget_range', value)}
            disabled={isSubmitting}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select a range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="entry">Entry Tier ($950 - $1,500)</SelectItem>
              <SelectItem value="collector">Collector Tier ($2,500+)</SelectItem>
              <SelectItem value="exploring">Just exploring</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Tell us about your preferred timing, format (in-person or virtual), and any specific works you are interested in..."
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
        {isSubmitting ? 'Submitting...' : 'Request Viewing'}
      </Button>
    </form>
  )
}
