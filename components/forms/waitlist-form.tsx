'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { waitlistSchema, type WaitlistFormData } from '@/lib/validations'
import { submitWaitlist } from '@/app/actions'

export function WaitlistForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<WaitlistFormData>({
    resolver: zodResolver(waitlistSchema),
  })

  const onSubmit = async (data: WaitlistFormData) => {
    setIsSubmitting(true)
    const formData = new FormData()
    formData.append('email', data.email)

    const result = await submitWaitlist(formData)

    setIsSubmitting(false)

    if (result.success) {
      setIsSuccess(true)
      reset()
    }
  }

  if (isSuccess) {
    return (
      <div className="rounded-sm border border-foreground/10 bg-accent/50 p-6 text-center">
        <p className="font-medium">Welcome to the list.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          You will receive updates on new releases and exhibitions.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="waitlist-email">Email</Label>
        <Input
          id="waitlist-email"
          type="email"
          placeholder="your@email.com"
          {...register('email')}
          disabled={isSubmitting}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-destructive">{errors.email.message}</p>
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

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Joining...' : 'Join the List'}
      </Button>
    </form>
  )
}
