import { Target, Eye } from "lucide-react"

export function MissionVision() {
  return (
    <section className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Mission */}
          <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Target className="h-7 w-7" />
            </div>
            <h3 className="mb-4 text-2xl font-bold text-card-foreground">Our Mission</h3>
            <p className="leading-relaxed text-muted-foreground">
              To provide accessible, nutritious, and flavour-rich meals while empowering entrepreneurs through a fully
              supported, flexible food-truck business model rooted in quality, consistency, and customer satisfaction.
            </p>
          </div>

          {/* Vision */}
          <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <Eye className="h-7 w-7" />
            </div>
            <h3 className="mb-4 text-2xl font-bold text-card-foreground">Our Vision</h3>
            <p className="leading-relaxed text-muted-foreground">
              To become a leading bowl-based food-truck brand known for innovation, taste, and reliability—expanding
              across cities and communities, while maintaining our commitment to freshness, flavour, and franchise
              success.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
