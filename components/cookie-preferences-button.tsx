"use client"

import { Button } from "@/components/ui/button"
import { Settings2 } from "lucide-react"
import { useCookieConsent } from "@/lib/cookie-consent"

export function CookiePreferencesButton() {
  const { setShowBanner } = useCookieConsent()

  return (
    <Button
      onClick={() => setShowBanner(true)}
      variant="outline"
      className="gap-2 border-white/30 bg-white/10 text-white hover:border-primary hover:bg-primary hover:text-secondary"
    >
      <Settings2 className="h-4 w-4" />
      Manage Cookie Preferences
    </Button>
  )
}
