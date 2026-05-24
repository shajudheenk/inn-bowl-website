import { MapPin, Search, Users, Building2, BarChart3 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const locationFeatures = [
  {
    icon: Search,
    title: "Strategic Site Selection",
    description: "Expert analysis to identify high-potential locations tailored to your market.",
  },
  {
    icon: BarChart3,
    title: "Foot Traffic Analysis",
    description: "Data-driven insights on customer flow patterns and peak hours.",
  },
  {
    icon: Building2,
    title: "Venue Partnerships",
    description: "Established relationships with prime venues across the UK.",
  },
  {
    icon: Users,
    title: "Market Research",
    description: "Comprehensive demographics and competition assessment.",
  },
]

export function LocationIdeationSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Two Column Layout */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left - Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Location Services</span>
            </div>

            <h2 className="mb-4 text-3xl font-bold leading-tight text-foreground md:text-4xl">
              We Provide Complete <span className="text-primary">Location Ideation</span>
            </h2>

            <p className="mb-8 text-lg text-muted-foreground">
              Finding the right spot is crucial for success. We handle everything from site selection to foot traffic
              analysis, so you can focus on serving great food.
            </p>

            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              <Link href="/contact">Discuss Your Location</Link>
            </Button>
          </div>

          {/* Right - Feature Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {locationFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary hover:shadow-md"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-1.5 font-semibold text-card-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
