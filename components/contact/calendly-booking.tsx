"use client"

import { useEffect } from "react"
import { Calendar, Clock, Video } from "lucide-react"

export function CalendlyBooking() {
  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement("script")
    script.src = "https://assets.calendly.com/assets/external/widget.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector(
        'script[src="https://assets.calendly.com/assets/external/widget.js"]',
      )
      if (existingScript) {
        existingScript.remove()
      }
    }
  }, [])

  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <h2 className="mb-2 text-2xl font-bold text-card-foreground">Book a Consultation</h2>
      <p className="mb-6 text-muted-foreground">
        Schedule a free 30-minute call with our franchise team to discuss your opportunity.
      </p>

      {/* Benefits of booking */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
            <Calendar className="h-4 w-4 text-primary" />
          </div>
          <span className="text-sm text-muted-foreground">Choose a time that works for you</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
            <Video className="h-4 w-4 text-primary" />
          </div>
          <span className="text-sm text-muted-foreground">Video or phone call options available</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
            <Clock className="h-4 w-4 text-primary" />
          </div>
          <span className="text-sm text-muted-foreground">30-minute no-obligation consultation</span>
        </div>
      </div>

      {/* Calendly inline widget */}
      <div
        className="calendly-inline-widget w-full overflow-hidden rounded-xl border border-border"
        data-url="https://calendly.com/innbowl-info/franchise-consultation?hide_gdpr_banner=1&background_color=1a1a1a&text_color=ffffff&primary_color=f5c518"
        style={{ minWidth: "280px", height: "700px" }}
      />

      {/* Fallback link */}
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Having trouble with the calendar?{" "}
        <a
          href="https://calendly.com/innbowl-info/franchise-consultation"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline hover:text-primary/80"
        >
          Open Calendly directly
        </a>
      </p>
    </div>
  )
}
