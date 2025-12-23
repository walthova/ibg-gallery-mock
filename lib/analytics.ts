import { env } from './env'

type AnalyticsEvent =
  | 'inquiry_submit'
  | 'waitlist_submit'
  | 'viewing_submit'
  | 'relic_view'

interface EventProperties {
  [key: string]: string | number | boolean | undefined
}

export function trackEvent(
  event: AnalyticsEvent,
  properties?: EventProperties
) {
  if (!env.NEXT_PUBLIC_ANALYTICS_ID) {
    return
  }

  if (typeof window === 'undefined') {
    return
  }

  // Placeholder for analytics implementation
  console.log('Analytics event:', event, properties)
}
