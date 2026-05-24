import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact/contact-hero"
import { CalendlyBooking } from "@/components/contact/calendly-booking"
import { ContactInfo } from "@/components/contact/contact-info"
import { CalendlyDisabled } from "@/components/contact/calendly-disabled"

export default function ContactPage() {
  const isCalendlyEnabled = process.env.NEXT_PUBLIC_ENABLE_CALENDLY === "true"

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <ContactHero />
        <section className="bg-background py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2">
              {isCalendlyEnabled ? <CalendlyBooking /> : <CalendlyDisabled />}
              <ContactInfo />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
