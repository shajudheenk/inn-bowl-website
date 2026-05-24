import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Utensils } from "lucide-react"
import { AnimatedGlow } from "@/components/ui/animated-glow"
import { CurvedDivider } from "@/components/ui/curved-divider"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-secondary py-16 md:py-24 lg:py-32">
      <AnimatedGlow />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-orange/20 px-4 py-2 text-sm font-medium text-orange">
            <Utensils className="h-4 w-4" />
            <span>Premium Food Truck Franchise</span>
          </div>

          <h1 className="mb-6 max-w-4xl text-balance text-4xl font-bold tracking-tight text-secondary-foreground md:text-5xl lg:text-6xl xl:text-7xl">
            Fresh Bowls, <span className="text-orange">Endless</span> <span className="text-primary">Flavours</span>
          </h1>

          {/* Subheading */}
          <p className="mb-8 max-w-2xl text-pretty text-lg text-secondary-foreground/80 md:text-xl">
            Inn Bowl delivers handcrafted, nutritious meals in a bowl — from vibrant vegetables to premium meats and
            flavour-packed rice. Join the UK&apos;s leading food-truck franchise.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-orange text-orange-foreground hover:bg-red hover:text-red-foreground"
            >
              <Link href="/contact">
                Become a Franchisee
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <Link href="/about">Learn More</Link>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
            {[
              { value: "11+", label: "Years Experience", color: "text-primary" },
              { value: "100%", label: "Support Provided", color: "text-orange" },
              { value: "UK & EU", label: "Wide Coverage", color: "text-red" },
              { value: "Plug & Play", label: "Ready Setup", color: "text-primary" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className={`text-3xl font-bold md:text-4xl ${stat.color}`}>{stat.value}</div>
                <div className="mt-1 text-sm text-secondary-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CurvedDivider />
    </section>
  )
}
