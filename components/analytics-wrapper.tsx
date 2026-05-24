"use client"

import { Analytics } from "@vercel/analytics/next"
import { useCookieConsent } from "@/lib/cookie-consent"

export function AnalyticsWrapper() {
  const { preferences, hasConsented } = useCookieConsent()

  // Only load analytics if user has consented and enabled analytics cookies
  if (!hasConsented || !preferences.analytics) {
    return null
  }

  return <Analytics />
}
