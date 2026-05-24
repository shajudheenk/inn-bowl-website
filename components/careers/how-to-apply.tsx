import { Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HowToApply() {
  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-3xl font-bold text-secondary-foreground md:text-4xl">
            Ready to <span className="text-orange">Join Our Team?</span>
          </h2>
          <p className="mb-8 text-lg text-secondary-foreground/80">
            If you're ready to be part of a dynamic, mission-driven brand, we encourage you to connect with us.
          </p>

          <div className="mb-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="mailto:info@innbowl.co.uk" className="group">
              <Button
                size="lg"
                className="gap-2 bg-orange font-semibold text-orange-foreground hover:bg-red hover:text-red-foreground"
              >
                <Mail className="h-5 w-5" />
                Email Us
              </Button>
            </a>
            <a href="tel:+447445367649" className="group">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                <Phone className="h-5 w-5" />
                Call Us
              </Button>
            </a>
          </div>

          <div className="space-y-2 text-secondary-foreground/70">
            <p className="flex items-center justify-center gap-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:info@innbowl.co.uk" className="hover:text-primary hover:underline">
                info@innbowl.co.uk
              </a>
            </p>
            <p className="flex items-center justify-center gap-2">
              <Phone className="h-4 w-4" />
              <span>+44 7445 367649 / +44 7741 005395</span>
            </p>
          </div>

          <div className="mt-12 rounded-xl border border-primary/20 bg-primary/5 p-6">
            <p className="text-lg font-medium text-secondary-foreground">
              Join Inn-Bowl and help us shape the future of healthy dining—
              <span className="text-primary">one innovative bowl at a time.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
