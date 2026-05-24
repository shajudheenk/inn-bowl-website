import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FaqHero } from "@/components/faq/faq-hero"
import { FaqAccordion } from "@/components/faq/faq-accordion"
import { FaqContact } from "@/components/faq/faq-contact"

export default function FaqPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <FaqHero />
        <FaqAccordion />
        <FaqContact />
      </main>
      <Footer />
    </div>
  )
}
