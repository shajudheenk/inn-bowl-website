"use client"

import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { usePathname } from "next/navigation"
import { SmoothLink } from "@/components/smooth-link"

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/menu", label: "Menu" },
  { href: "/careers", label: "Careers" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const lastScrollY = useRef(0)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (!isScrolled && currentScrollY > 60) {
        setIsScrolled(true)
      } else if (isScrolled && currentScrollY < 40) {
        setIsScrolled(false)
      }
      lastScrollY.current = currentScrollY
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isScrolled])

  const closeMobileMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Black Bar */}
      <div className="relative bg-secondary">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6 md:py-4">
          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="text-secondary-foreground hover:bg-secondary-foreground/10"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 bg-secondary p-0">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b border-secondary-foreground/20 p-4">
                  <Image
                    src="/images/innbowl-final.png"
                    alt="Inn Bowl Logo"
                    width={80}
                    height={80}
                    className="h-16 w-16 object-contain"
                  />
                  <SheetClose asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-secondary-foreground hover:bg-secondary-foreground/10"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </SheetClose>
                </div>
                <nav className="flex flex-1 flex-col gap-1 p-4">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <SmoothLink
                        key={item.href}
                        href={item.href}
                        onClick={closeMobileMenu}
                        className={`rounded-lg px-4 py-3 text-lg font-medium transition-colors ${
                          isActive
                            ? "bg-orange text-orange-foreground"
                            : "text-secondary-foreground hover:bg-orange hover:text-orange-foreground"
                        }`}
                      >
                        {item.label}
                      </SmoothLink>
                    )
                  })}
                  <SmoothLink
                    href="/contact"
                    onClick={closeMobileMenu}
                    className="mt-4 rounded-lg bg-orange px-4 py-3 text-center text-lg font-semibold text-orange-foreground transition-colors hover:bg-red hover:text-red-foreground"
                  >
                    Become a Franchisee
                  </SmoothLink>
                </nav>
              </div>
            </SheetContent>
          </Sheet>

          <SmoothLink
            href="/"
            className={`absolute left-1/2 top-0 z-20 hidden -translate-x-1/2 transition-all duration-300 ease-out md:block ${
              isScrolled ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100"
            }`}
          >
            <div className="flex h-36 w-36 items-center justify-center rounded-b-xl bg-background p-4 shadow-lg">
              <Image
                src="/images/innbowl-final.png"
                alt="Inn Bowl Logo"
                width={140}
                height={140}
                className="h-full w-full object-contain"
                priority
              />
            </div>
          </SmoothLink>

          <SmoothLink
            href="/"
            className={`relative z-20 hidden transition-all duration-300 ease-out md:block ${
              isScrolled ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background p-1 shadow-lg">
              <Image
                src="/images/innbowl-final.png"
                alt="Inn Bowl Logo"
                width={40}
                height={40}
                className="h-full w-full object-contain"
                priority
              />
            </div>
          </SmoothLink>

          <SmoothLink
            href="/"
            className={`absolute left-1/2 top-0 z-20 -translate-x-1/2 transition-all duration-300 ease-out md:hidden ${
              isScrolled ? "pointer-events-none opacity-0" : "pointer-events-auto opacity-100"
            }`}
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-b-xl bg-background p-3 shadow-lg">
              <Image
                src="/images/innbowl-final.png"
                alt="Inn Bowl Logo"
                width={140}
                height={140}
                className="h-full w-full object-contain"
                priority
              />
            </div>
          </SmoothLink>

          <SmoothLink
            href="/"
            className={`relative z-20 transition-all duration-300 ease-out md:hidden ${
              isScrolled ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background p-1 shadow-lg">
              <Image
                src="/images/innbowl-final.png"
                alt="Inn Bowl Logo"
                width={40}
                height={40}
                className="h-full w-full object-contain"
                priority
              />
            </div>
          </SmoothLink>

          <nav
            className={`hidden items-center gap-8 transition-all duration-300 ease-out md:flex ${
              isScrolled ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <SmoothLink
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold uppercase tracking-wide transition-colors ${
                    isActive ? "text-orange" : "text-secondary-foreground hover:text-orange"
                  }`}
                >
                  {item.label}
                </SmoothLink>
              )
            })}
          </nav>

          <SmoothLink href="/contact" className="hidden md:block">
            <Button className="bg-orange font-semibold text-orange-foreground hover:bg-red hover:text-red-foreground">
              Become a Franchisee
            </Button>
          </SmoothLink>

          {/* Mobile: Placeholder for balance - always rendered */}
          <div
            className={`w-10 transition-opacity duration-300 md:hidden ${isScrolled ? "opacity-0" : "opacity-100"}`}
          />
        </div>
      </div>

      <div
        className={`hidden overflow-hidden bg-primary transition-all duration-300 ease-out md:block ${
          isScrolled ? "max-h-0 opacity-0" : "max-h-16 opacity-100"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 py-3">
          <nav className="flex items-center justify-center gap-12">
            {/* Left side navigation - 3 items */}
            <div className="flex items-center gap-10">
              <SmoothLink
                href="/"
                className={`text-sm font-semibold uppercase tracking-wide transition-colors ${
                  pathname === "/" ? "text-red" : "text-primary-foreground hover:text-red"
                }`}
              >
                Home
              </SmoothLink>
              <SmoothLink
                href="/about"
                className={`text-sm font-semibold uppercase tracking-wide transition-colors ${
                  pathname === "/about" ? "text-red" : "text-primary-foreground hover:text-red"
                }`}
              >
                About Us
              </SmoothLink>
              <SmoothLink
                href="/menu"
                className={`text-sm font-semibold uppercase tracking-wide transition-colors ${
                  pathname === "/menu" ? "text-red" : "text-primary-foreground hover:text-red"
                }`}
              >
                Menu
              </SmoothLink>
            </div>

            {/* Spacer for centered logo */}
            <div className="w-28" />

            {/* Right side navigation - 3 items */}
            <div className="flex items-center gap-10">
              <SmoothLink
                href="/careers"
                className={`text-sm font-semibold uppercase tracking-wide transition-colors ${
                  pathname === "/careers" ? "text-red" : "text-primary-foreground hover:text-red"
                }`}
              >
                Careers
              </SmoothLink>
              <SmoothLink
                href="/faq"
                className={`text-sm font-semibold uppercase tracking-wide transition-colors ${
                  pathname === "/faq" ? "text-red" : "text-primary-foreground hover:text-red"
                }`}
              >
                FAQ
              </SmoothLink>
              <SmoothLink
                href="/contact"
                className={`text-sm font-semibold uppercase tracking-wide transition-colors ${
                  pathname === "/contact" ? "text-red" : "text-primary-foreground hover:text-red"
                }`}
              >
                Contact
              </SmoothLink>
            </div>
          </nav>
        </div>
      </div>

      <div
        className={`hidden overflow-hidden bg-primary transition-all duration-300 ease-out md:hidden ${
          isScrolled ? "max-h-0" : "max-h-2"
        }`}
      >
        <div className="h-2" />
      </div>
    </header>
  )
}
