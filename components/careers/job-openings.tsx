import { ChefHat, Clipboard, Palette, Users } from "lucide-react"

export function JobOpenings() {
  const jobs = [
    {
      icon: ChefHat,
      title: "Chef",
      description:
        "Create high-quality, nutrient-rich dishes with consistency, innovation, and passion for healthy cuisine.",
    },
    {
      icon: Clipboard,
      title: "Nutritionist",
      description:
        "Design evidence-based meal plans, calorie-accurate menus, and nutritious product concepts aligned with Inn-Bowl's wellness standards.",
    },
    {
      icon: Palette,
      title: "Food Designer",
      description:
        "Develop visually stunning and concept-driven food presentations that elevate our brand identity and customer experience.",
    },
    {
      icon: Users,
      title: "HR Executive / HR Manager",
      description:
        "Lead recruitment, onboarding, HR operations, compliance, and employee engagement across our outlets and franchise network.",
    },
  ]

  return (
    <section className="bg-muted py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Current <span className="text-orange">Job Openings</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Explore exciting opportunities to grow your career with Inn-Bowl
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {jobs.map((job, index) => {
            const Icon = job.icon
            return (
              <div
                key={index}
                className="group rounded-xl border border-border bg-background p-6 transition-all hover:border-orange hover:shadow-lg"
              >
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange/10 transition-colors group-hover:bg-orange">
                    <Icon className="h-6 w-6 text-orange transition-colors group-hover:text-orange-foreground" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold text-foreground">{job.title}</h3>
                    <p className="text-muted-foreground">{job.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
