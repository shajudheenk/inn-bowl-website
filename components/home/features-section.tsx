import { Truck, ChefHat, Leaf, HeartHandshake, Award, Clock } from "lucide-react"

const features = [
  {
    icon: ChefHat,
    title: "Handcrafted Quality",
    description: "Premium meats, handcrafted sauces, and vibrant vegetables in every bowl.",
    color: "bg-primary/10 text-primary group-hover:bg-primary",
  },
  {
    icon: Leaf,
    title: "Fresh & Nutritious",
    description: "Balanced, wholesome meals designed to satisfy and nourish.",
    color: "bg-orange/10 text-orange group-hover:bg-orange",
  },
  {
    icon: Truck,
    title: "Plug & Play Setup",
    description: "We provide everything — a fully equipped food truck ready for operation.",
    color: "bg-red/10 text-red group-hover:bg-red",
  },
  {
    icon: HeartHandshake,
    title: "Complete Support",
    description: "From training to marketing, we support you every step of the way.",
    color: "bg-primary/10 text-primary group-hover:bg-primary",
  },
  {
    icon: Award,
    title: "Trusted Brand",
    description: "Backed by HABEAT's years of successful experience in the food business.",
    color: "bg-orange/10 text-orange group-hover:bg-orange",
  },
  {
    icon: Clock,
    title: "Quick Setup",
    description: "From agreement to delivery in as little as 3 to 4 months.",
    color: "bg-red/10 text-red group-hover:bg-red",
  },
]

export function FeaturesSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Section Header */}
        <div className="mb-12 text-center md:mb-16">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Why Choose <span className="text-orange">Inn Bowl</span>?
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            We combine convenience with quality, offering aspiring entrepreneurs a trusted and profitable franchise
            opportunity.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-orange hover:shadow-lg"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg transition-colors group-hover:text-white ${feature.color}`}
              >
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-card-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
