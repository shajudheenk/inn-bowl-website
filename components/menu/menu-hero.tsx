import { AnimatedGlow } from "@/components/ui/animated-glow"
import { CurvedDivider } from "@/components/ui/curved-divider"
import { Utensils } from "lucide-react"

export function MenuHero() {
  return (
    <section className="relative overflow-hidden bg-secondary py-16 text-secondary-foreground md:py-24">
      <AnimatedGlow />

      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center md:px-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-sm font-medium text-primary">
          <Utensils className="h-4 w-4" />
          Our Menu
        </div>
        <h1 className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl">Delicious Bowl Creations</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl">
          Discover our range of fresh, high-quality bowl meals crafted with care
        </p>
      </div>

      <CurvedDivider />
    </section>
  )
}
