import { Mail, Phone, MapPin, Clock } from "lucide-react"

const contactDetails = [
  {
    icon: Mail,
    title: "Email Us",
    content: "franchising@innbowl.com",
    href: "mailto:franchising@innbowl.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    content: "+44 (0) 7741 005395",
    href: "tel:+447741005395",
  },
  {
    icon: MapPin,
    title: "Location",
    content: "116 Yardley Road, Acocks Green, Birmingham, England, B27 6LG",
    href: null,
  },
  {
    icon: Clock,
    title: "Response Time",
    content: "24-48 hours",
    href: null,
  },
]

export function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="mb-4 text-2xl font-bold text-foreground">Contact Information</h2>
        <p className="text-muted-foreground">
          Have questions about the Inn Bowl franchise opportunity? We&apos;re here to help. Reach out through any of the
          following channels.
        </p>
      </div>

      <div className="space-y-4">
        {contactDetails.map((detail) => (
          <div key={detail.title} className="flex items-start gap-4 rounded-xl border border-border bg-card p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <detail.icon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-card-foreground">{detail.title}</h3>
              {detail.href ? (
                <a href={detail.href} className="text-muted-foreground transition-colors hover:text-primary">
                  {detail.content}
                </a>
              ) : (
                <p className="text-muted-foreground">{detail.content}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="rounded-xl border border-border bg-muted p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Setup Timeline</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-primary" />
            <span className="text-sm text-muted-foreground">
              <strong className="text-foreground">Minimum:</strong> 3 months
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-primary" />
            <span className="text-sm text-muted-foreground">
              <strong className="text-foreground">Maximum:</strong> 4 months
            </span>
          </div>
        </div>
      </div>

      {/* Email CTA */}
      <div className="rounded-xl bg-secondary p-6 text-center">
        <p className="mb-2 text-sm text-secondary-foreground/80">Prefer email?</p>
        <a href="mailto:franchising@innbowl.com" className="text-lg font-semibold text-primary hover:underline">
          franchising@innbowl.com
        </a>
      </div>
    </div>
  )
}
