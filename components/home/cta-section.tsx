import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Mail } from "lucide-react"

export function CtaSection() {
  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-primary p-8 md:p-12 lg:p-16">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-orange" />
            <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-red" />
          </div>

          <div className="relative flex flex-col items-center text-center">
            <h2 className="mb-4 max-w-2xl text-balance text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
              Ready to Start Your Food Truck Journey?
            </h2>
            <p className="mb-8 max-w-xl text-pretty text-primary-foreground/80 md:text-lg">
              Join Inn Bowl and become part of the UK&apos;s growing bowl-based food-truck franchise. We provide
              everything you need to succeed.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-red hover:text-red-foreground"
              >
                <Link href="/contact">
                  Apply for Franchise
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground bg-transparent text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
              >
                <Link href="mailto:franchising@innbowl.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Email Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
