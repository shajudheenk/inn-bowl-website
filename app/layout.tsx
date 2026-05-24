import type React from "react"
import type { Metadata, Viewport } from "next"
import { Poppins } from "next/font/google"
import { CookieConsentProvider } from "@/lib/cookie-consent"
import { CookieConsentBanner } from "@/components/cookie-consent"
import { AnalyticsWrapper } from "@/components/analytics-wrapper"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: "Inn Bowl by HABEAT | Premium Food Truck Franchise UK",
  description:
    "Inn Bowl - A modern, customizable food-truck franchise delivering fresh, flavourful, and wholesome meals in a bowl. Join the UK's leading bowl-based food-truck brand.",
  keywords: ["food truck", "franchise", "UK food business", "bowl food", "HABEAT", "Inn Bowl"],
  authors: [{ name: "HABEAT" }],
  creator: "Inn Bowl by HABEAT",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Inn Bowl by HABEAT | Premium Food Truck Franchise UK",
    description: "Fresh, flavourful, and wholesome meals in a bowl. Join the UK's leading bowl-based food-truck brand.",
    type: "website",
    images: ["/favicon.png"],
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#F5C518",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <CookieConsentProvider>
          {children}
          <CookieConsentBanner />
          <AnalyticsWrapper />
        </CookieConsentProvider>
      </body>
    </html>
  )
}
