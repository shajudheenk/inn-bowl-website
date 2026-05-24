"use client"

import Image from "next/image"
import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react"
import { TikTokIcon } from "@/components/icons/tiktok-icon"
import { CookiePreferencesButton } from "@/components/cookie-preferences-button"
import { SmoothLink } from "@/components/smooth-link"

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
]

const socialLinks = [
  { href: "https://www.facebook.com/people/Inn-bowl/61584917887954/", icon: Facebook, label: "Facebook" },
  { href: "https://instagram.com/innbowlfranchise", icon: Instagram, label: "Instagram" },
  { href: "https://www.tiktok.com/@innbowl", icon: TikTokIcon, label: "TikTok" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-background p-1">
                <Image
                  src="/images/innbowl-final.png"
                  alt="Inn Bowl Logo"
                  width={64}
                  height={64}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            <p className="text-sm leading-relaxed text-secondary-foreground/80">
              Fresh, flavourful, and wholesome meals in a bowl.
            </p>
            <p className="text-sm leading-relaxed text-secondary-foreground/80">
              Registration: Inn Bowl is the trading name of In-Bowl Limited incorporated in the United Kingdom as a
              limited liability company. Reg.No. 16824961.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-orange">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <SmoothLink
                    href={link.href}
                    className="text-sm text-secondary-foreground/80 transition-colors hover:text-orange"
                  >
                    {link.label}
                  </SmoothLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-orange">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                <a
                  href="mailto:franchising@innbowl.com"
                  className="text-sm text-secondary-foreground/80 transition-colors hover:text-orange"
                >
                  franchising@innbowl.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                <span className="text-sm text-secondary-foreground/80">+44 (0) 7741 005395</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                <span className="text-sm text-secondary-foreground/80">United Kingdom</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-orange">Follow Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-foreground/10 text-secondary-foreground transition-colors hover:bg-orange hover:text-orange-foreground"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-secondary-foreground/60">
              Stay connected for updates, locations, and franchise opportunities.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-secondary-foreground/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <p className="text-sm text-secondary-foreground/60">
              © {new Date().getFullYear()} In-Bowl Limited. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <SmoothLink
                href="/privacy"
                className="text-sm text-secondary-foreground/60 transition-colors hover:text-orange"
              >
                Privacy Policy
              </SmoothLink>
              <SmoothLink
                href="/cookies"
                className="text-sm text-secondary-foreground/60 transition-colors hover:text-orange"
              >
                Cookie Policy
              </SmoothLink>
              <SmoothLink
                href="/terms"
                className="text-sm text-secondary-foreground/60 transition-colors hover:text-orange"
              >
                Terms of Service
              </SmoothLink>
            </div>
          </div>
          <div className="mt-6 flex flex-col items-center gap-4">
            <CookiePreferencesButton />
            <p className="text-sm text-secondary-foreground/50">
              Developed and maintained by{" "}
              <a
                href="https://www.dhivinora.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-foreground/70 underline underline-offset-2 transition-colors hover:text-orange"
              >
                Dhivinora Limited
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
