import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Sparkles, Flame } from "lucide-react"

const menuItems = [
  {
    name: "GREEN GLORY",
    description: "Moringa Leaf Bowl",
    category: "Leafy & Green",
    dietary: ["Vegan", "Superfood"],
  },
  {
    name: "SATTVA SPICE",
    description: "Drumstick Leaf Bowl",
    category: "Leafy & Green",
    dietary: ["Vegan", "High Protein"],
  },
  {
    name: "CURRY LEAF CHRONICLES",
    description: "Karuveppilai Bowl",
    category: "Leafy & Green",
    dietary: ["Vegan", "Aromatic"],
  },
  {
    name: "CORIANDER CARNIVAL",
    description: "Kothamalli Rice Bowl",
    category: "Leafy & Green",
    dietary: ["Vegan", "Fresh Herbs"],
  },
  {
    name: "MINT MAHAL",
    description: "Pudina Rice Bowl",
    category: "Aromatic & Spiced",
    dietary: ["Vegan", "Refreshing"],
  },
  {
    name: "JEERA JAZZ",
    description: "Cumin-Infused Bowl",
    category: "Aromatic & Spiced",
    dietary: ["Vegan", "Digestive"],
  },
  {
    name: "GOLDEN HARMONY",
    description: "Turmeric Cinnamon Rice",
    category: "Aromatic & Spiced",
    dietary: ["Vegan", "Anti-inflammatory"],
  },
  {
    name: "RUSTIC EMBER",
    description: "Garlic & Ghee Rice Bowl",
    category: "Aromatic & Spiced",
    dietary: ["Vegetarian", "Comfort Food"],
  },
  {
    name: "ZEST EXPRESS",
    description: "Lemon Rice Bowl",
    category: "Tangy & Vibrant",
    dietary: ["Vegan", "Zesty"],
  },
  {
    name: "SPICE STREET RED",
    description: "Tomato Rice Bowl",
    category: "Tangy & Vibrant",
    dietary: ["Vegan", "Rich"],
  },
  {
    name: "TANGY TRAIL",
    description: "Tamarind Rice Bowl",
    category: "Tangy & Vibrant",
    dietary: ["Vegan", "Tangy"],
  },
  {
    name: "MANGO MUSE",
    description: "Raw Mango Rice Bowl",
    category: "Tangy & Vibrant",
    dietary: ["Vegan", "Tropical"],
  },
  {
    name: "RUBY ROOT BOWL",
    description: "Beetroot Masala Rice",
    category: "Tangy & Vibrant",
    dietary: ["Vegan", "Nutritious"],
  },
  {
    name: "BLUE BLOSSOM",
    description: "Butterfly Pea Flower Bowl",
    category: "Premium & Exotic",
    dietary: ["Vegan", "Antioxidant"],
  },
  {
    name: "EBONY ESSENCE",
    description: "Black Sesame Rice Bowl",
    category: "Premium & Exotic",
    dietary: ["Vegan", "Calcium Rich"],
  },
  {
    name: "ROYAL BLOOM",
    description: "Rose Saffron Bowl",
    category: "Premium & Exotic",
    dietary: ["Vegan", "Luxurious"],
  },
  {
    name: "KASHMIR SILK",
    description: "Dry Fruit & Saffron Bowl",
    category: "Premium & Exotic",
    dietary: ["Vegan", "Premium"],
  },
]

const categories = [
  {
    title: "Leafy & Green",
    icon: Leaf,
    color: "text-primary",
  },
  {
    title: "Aromatic & Spiced",
    icon: Flame,
    color: "text-orange",
  },
  {
    title: "Tangy & Vibrant",
    icon: Sparkles,
    color: "text-red",
  },
  {
    title: "Premium & Exotic",
    icon: Sparkles,
    color: "text-orange",
  },
]

export function MenuContent() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Browse Our <span className="text-primary">Menu</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            All our bowls are prepared fresh daily with authentic ingredients and traditional recipes, reimagined for
            the modern palate
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((category, index) => {
            const Icon = category.icon
            const categoryItems = menuItems.filter((item) => item.category === category.title)

            return (
              <div key={index} className="space-y-6">
                <div className="flex items-center gap-3">
                  <Icon className={`h-6 w-6 ${category.color}`} />
                  <h3 className="text-2xl font-bold">{category.title}</h3>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {categoryItems.map((item, itemIndex) => (
                    <Card key={itemIndex} className="group transition-shadow hover:shadow-lg">
                      <CardContent className="p-6">
                        <h4 className="mb-2 text-lg font-semibold group-hover:text-primary transition-colors">
                          {item.name}
                        </h4>
                        <p className="mb-4 text-sm text-muted-foreground">{item.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {item.dietary.map((diet, dietIndex) => (
                            <Badge key={dietIndex} variant="secondary" className="text-xs">
                              {diet}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 rounded-2xl bg-muted p-8 text-center">
          <h3 className="mb-2 text-xl font-bold">Custom Orders Available</h3>
          <p className="text-muted-foreground">
            Have specific dietary requirements or preferences? We're happy to customize any bowl to meet your needs.
            Contact us to discuss your requirements.
          </p>
        </div>
      </div>
    </section>
  )
}
