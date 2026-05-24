import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MenuHero } from "@/components/menu/menu-hero"
import { MenuContent } from "@/components/menu/menu-content"

export default function MenuPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <MenuHero />
        <MenuContent />
      </main>
      <Footer />
    </div>
  )
}
