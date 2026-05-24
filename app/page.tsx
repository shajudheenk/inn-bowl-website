import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturesSection } from "@/components/home/features-section"
import { WhyUsSection } from "@/components/home/why-us-section"
import { CtaSection } from "@/components/home/cta-section"
import { LocationIdeationSection } from "@/components/home/location-ideation-section"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <LocationIdeationSection />
        <WhyUsSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
