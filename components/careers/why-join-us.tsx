import { GraduationCap, Lightbulb, Store } from "lucide-react"

export function WhyJoinUs() {
  const benefits = [
    {
      icon: GraduationCap,
      title: "Comprehensive Training & Professional Growth",
      description:
        "All team members receive structured, hands-on training led by the Inn-Bowl leadership team. Whether you are entering the industry or advancing your career, we equip you with the knowledge, skills, and tools to succeed.",
    },
    {
      icon: Lightbulb,
      title: "A Culture of Innovation",
      description:
        "We believe great ideas come from people who love what they do. At Inn-Bowl, you will be part of a workplace that values creativity, discipline, and continuous improvement.",
    },
    {
      icon: Store,
      title: "Expanding Franchise Opportunities",
      description:
        "As we scale across the UK, trained staff may also be deployed to our franchise locations—offering varied experiences, leadership pathways, and greater career exposure.",
    },
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Why Build Your Career With <span className="text-primary">Inn-Bowl?</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            As we expand our operations and franchise network, we are seeking passionate, skilled, and forward-thinking
            professionals to join our growing team.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="rounded-xl border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-card-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
