import { CheckCircle2 } from "lucide-react"

export function WhoWeLookFor() {
  const qualities = [
    "Passionate about food, health, and innovation",
    "Energetic, motivated, and committed to excellence",
    "Experienced in the food, hospitality, wellness, or service industries",
    "Strong team players with a problem-solving mindset",
    "Ready to grow with a fast-expanding organisation",
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Who We're <span className="text-primary">Looking For</span>
            </h2>
            <p className="text-lg text-muted-foreground">We are seeking individuals who embody these qualities</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-8 md:p-12">
            <div className="grid gap-6 md:grid-cols-2">
              {qualities.map((quality, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-primary" />
                  <p className="text-lg text-card-foreground">{quality}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
