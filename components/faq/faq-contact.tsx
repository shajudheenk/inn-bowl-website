import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Mail, MessageCircle } from "lucide-react"

export function FaqContact() {
  return (
    <section className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="rounded-2xl bg-secondary p-8 text-center md:p-12">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <MessageCircle className="h-8 w-8" />
          </div>
          <h2 className="mb-4 text-2xl font-bold text-secondary-foreground md:text-3xl">Still Have Questions?</h2>
          <p className="mx-auto mb-8 max-w-lg text-secondary-foreground/80">
            We&apos;re here to help. Get in touch with our team and we&apos;ll get back to you as soon as possible.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <Link href="mailto:franchising@innbowl.com">
                <Mail className="mr-2 h-5 w-5" />
                franchising@innbowl.com
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
