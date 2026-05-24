import { AnimatedGlow } from "@/components/ui/animated-glow"
import { CurvedDivider } from "@/components/ui/curved-divider"

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-secondary py-16 md:py-24">
      <AnimatedGlow />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary">
            About Us
          </span>
          <h1 className="mb-6 text-balance text-4xl font-bold text-secondary-foreground md:text-5xl lg:text-6xl">
            The Story Behind <span className="text-primary">Inn Bowl</span>
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-secondary-foreground/80">
            With many successful years of experience in the food business, HABEAT proudly introduces Inn Bowl — a modern
            food-truck concept designed to deliver fresh, flavourful meals.
          </p>
        </div>
      </div>

      <CurvedDivider />
    </section>
  )
}
