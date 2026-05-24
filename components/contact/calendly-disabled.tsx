import { Calendar, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CalendlyDisabled() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <h2 className="mb-2 text-2xl font-bold text-card-foreground">Book a Consultation</h2>
      <p className="mb-6 text-muted-foreground">Get in touch with our franchise team to discuss your opportunity.</p>

      {/* Placeholder message */}
      <div className="mb-8 rounded-xl border border-orange/20 bg-orange/5 p-6">
        <div className="mb-3 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-orange" />
          <h3 className="font-semibold text-card-foreground">Schedule a Call</h3>
        </div>
        <p className="mb-4 text-sm text-muted-foreground">
          Our online booking system will be available soon. In the meantime, please reach out to us directly using the
          contact information provided, and we'll arrange a convenient time for your consultation.
        </p>
      </div>

      {/* Alternative contact methods */}
      <div className="space-y-4">
        <h3 className="font-semibold text-card-foreground">Contact Us Directly</h3>

        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
            <Mail className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-card-foreground">Email Us</p>
            <a href="mailto:franchise@innbowl.co.uk" className="text-sm text-primary hover:underline">
              franchise@innbowl.co.uk
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
            <Phone className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-card-foreground">Call Us</p>
            <a href="tel:+442012345678" className="text-sm text-primary hover:underline">
              +44 20 1234 5678
            </a>
          </div>
        </div>
      </div>

      {/* CTA to general contact */}
      <div className="mt-8 border-t border-border pt-6">
        <p className="mb-4 text-sm text-muted-foreground">
          Prefer to send us a message? Use our contact information to get in touch.
        </p>
        <Button asChild className="w-full bg-transparent" variant="outline">
          <a href="mailto:franchise@innbowl.co.uk">Send Email</a>
        </Button>
      </div>
    </div>
  )
}
