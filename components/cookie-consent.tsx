"use client"

import { useState } from "react"
import Link from "next/link"
import { X, Cookie, ChevronDown, ChevronUp, Shield, BarChart3, Settings2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { useCookieConsent, type CookiePreferences } from "@/lib/cookie-consent"

export function CookieConsentBanner() {
  const { preferences, isLoading, showBanner, setShowBanner, acceptAll, rejectNonEssential, savePreferences } =
    useCookieConsent()

  const [showPreferences, setShowPreferences] = useState(false)
  const [localPrefs, setLocalPrefs] = useState<CookiePreferences>(preferences)

  if (isLoading || !showBanner) return null

  const handleSavePreferences = () => {
    savePreferences(localPrefs)
  }

  const cookieCategories = [
    {
      id: "essential" as const,
      name: "Essential Cookies",
      description:
        "These cookies are necessary for the website to function and cannot be switched off. They are usually set in response to actions you take such as setting your privacy preferences or filling in forms.",
      icon: Shield,
      required: true,
    },
    {
      id: "analytics" as const,
      name: "Analytics Cookies",
      description:
        "These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. We use Vercel Analytics to understand how visitors interact with our website.",
      icon: BarChart3,
      required: false,
    },
    {
      id: "functional" as const,
      name: "Functional Cookies",
      description:
        "These cookies enable the website to provide enhanced functionality and personalisation. They may be set by us or by third party providers whose services we have added to our pages.",
      icon: Settings2,
      required: false,
    },
  ]

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4 md:p-6">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
        {/* Main Banner */}
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Cookie className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-foreground">We Value Your Privacy</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                We use cookies to enhance your browsing experience, analyse site traffic, and personalise content. By
                clicking &quot;Accept All&quot;, you consent to our use of cookies. Read our{" "}
                <Link href="/cookies" className="text-primary underline underline-offset-2 hover:text-primary/80">
                  Cookie Policy
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-primary underline underline-offset-2 hover:text-primary/80">
                  Privacy Policy
                </Link>{" "}
                to learn more.
              </p>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="shrink-0 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Close cookie banner"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              onClick={() => setShowPreferences(!showPreferences)}
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {showPreferences ? (
                <>
                  <ChevronUp className="h-4 w-4" />
                  Hide Preferences
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" />
                  Manage Preferences
                </>
              )}
            </button>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button variant="outline" onClick={rejectNonEssential} className="order-2 sm:order-1 bg-transparent">
                Reject Non-Essential
              </Button>
              <Button onClick={acceptAll} className="order-1 sm:order-2">
                Accept All Cookies
              </Button>
            </div>
          </div>
        </div>

        {/* Preferences Panel */}
        {showPreferences && (
          <div className="border-t border-border bg-muted/30 p-6">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Cookie Preferences
            </h3>
            <div className="space-y-4">
              {cookieCategories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-start gap-4 rounded-lg border border-border bg-background p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <category.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="font-medium text-foreground">{category.name}</h4>
                      {category.required ? (
                        <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                          Always Active
                        </span>
                      ) : (
                        <Switch
                          checked={localPrefs[category.id]}
                          onCheckedChange={(checked) => setLocalPrefs((prev) => ({ ...prev, [category.id]: checked }))}
                          aria-label={`Toggle ${category.name}`}
                        />
                      )}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <Button onClick={handleSavePreferences}>Save Preferences</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
