import Image from "next/image"

export function OurStory() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
            <Image src="/chef-preparing-fresh-bowl-food-with-colorful-ingre.jpg" alt="Inn Bowl Kitchen" fill className="object-cover" />
          </div>

          {/* Content */}
          <div>
            <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
              Combining <span className="text-primary">Convenience</span> with{" "}
              <span className="text-primary">Quality</span>
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="leading-relaxed">
                Inn Bowl combines convenience with quality. From handcrafted sauces and soups to premium meats, vibrant
                vegetables, and flavour-packed rice, every bowl is designed to offer a balanced, satisfying meal on the
                go.
              </p>
              <p className="leading-relaxed">
                Our menu is versatile, event-friendly, and suitable for both corporate and public locations. Whether
                it&apos;s a busy lunch crowd or a weekend festival, Inn Bowl delivers consistent quality every time.
              </p>
              <p className="leading-relaxed">
                With our strong operational background, standardized menu, and complete support model, Inn Bowl offers
                aspiring entrepreneurs a trusted and profitable franchise opportunity across the UK.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
