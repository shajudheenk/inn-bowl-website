import { AnimatedGlow } from "@/components/ui/animated-glow"
import { CurvedDivider } from "@/components/ui/curved-divider"

export function CareersHero() {
  return (
    <section className="relative overflow-hidden bg-secondary py-16 text-secondary-foreground md:py-24">
      <AnimatedGlow />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary">
            Careers
          </span>
          <h1 className="mb-6 text-balance text-4xl font-bold md:text-5xl lg:text-6xl">
            Join a Purpose-Driven <span className="text-orange">Food Innovation</span>{" "}
            <span className="text-primary">Brand</span>
          </h1>
          <p className="mx-auto max-w-3xl text-pretty text-lg text-muted-foreground">
            At Inn-Bowl, we are committed to transforming the way people experience healthy food. Our mission is to
            combine nutrition, creativity, and culinary excellence to deliver fresh, balanced, and flavour-forward meals
            across all our outlets.
          </p>
        </div>
      </div>

      <CurvedDivider />
    </section>
  )
}
