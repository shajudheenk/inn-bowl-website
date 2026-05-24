import { AnimatedGlow } from "@/components/ui/animated-glow"
import { CurvedDivider } from "@/components/ui/curved-divider"

export function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-secondary py-16 md:py-24">
      <AnimatedGlow />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary">
            Get In Touch
          </span>
          <h1 className="mb-6 text-balance text-4xl font-bold text-secondary-foreground md:text-5xl lg:text-6xl">
            Start Your <span className="text-primary">Franchise Journey</span>
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-secondary-foreground/80">
            Ready to join the Inn Bowl family? Book a consultation below and our team will guide you through the
            process.
          </p>
        </div>
      </div>

      <CurvedDivider />
    </section>
  )
}
