import Image from "next/image"
import { Check } from "lucide-react"

const benefits = [
  "Complete branding and marketing support",
  "Comprehensive training provided",
  "Standardized menu for quality consistency",
  "Core raw materials supplied",
  "End-to-end food truck setup",
  "Financial assistance available",
  "Location viability analysis",
  "Ongoing operational support",
]

export function WhyUsSection() {
  return (
    <section className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image Side */}
          <div className="relative">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary">
              <Image
                src="/images/attachments-gen-images-v0-image-2.png"
                alt="Inn Bowl Food Truck"
                fill
                className="object-cover"
              />
              {/* Overlay Card */}
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-background/95 p-4 backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                    <Image
                      src="/images/innbowl-final.png"
                      alt="Inn Bowl"
                      width={40}
                      height={40}
                      className="h-10 w-10 object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">By HABEAT</p>
                    <p className="text-sm text-muted-foreground">Trusted Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Your Partner in <span className="text-primary">Food Truck Success</span>
            </h2>
            <p className="mb-6 text-lg text-muted-foreground">
              HABEAT proudly introduces Inn Bowl — a modern, customizable food-truck concept designed to deliver fresh,
              flavourful, and wholesome meals. With our strong operational background, we offer aspiring entrepreneurs a
              trusted franchise opportunity.
            </p>

            {/* Benefits List */}
            <ul className="grid gap-3 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3 w-3" />
                  </div>
                  <span className="text-sm text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
