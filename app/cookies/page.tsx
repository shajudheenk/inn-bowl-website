import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CookiePreferencesButton } from "@/components/cookie-preferences-button"
import { AnimatedGlow } from "@/components/ui/animated-glow"
import { CurvedDivider } from "@/components/ui/curved-divider"
import { Cookie, Shield, BarChart3, Settings2, Info } from "lucide-react"

export const metadata: Metadata = {
  title: "Cookie Policy | Inn Bowl by HABEAT",
  description: "Learn about the cookies used on the Inn Bowl website and how to manage your cookie preferences.",
}

export default function CookiePolicyPage() {
  const lastUpdated = "30 November 2025"

  const cookieTable = [
    {
      category: "Essential",
      cookies: [
        {
          name: "inn-bowl-cookie-consent",
          purpose: "Stores your cookie consent preferences",
          duration: "1 year",
          type: "First-party",
        },
      ],
    },
    {
      category: "Analytics (Vercel)",
      cookies: [
        {
          name: "_vercel_insights_*",
          purpose: "Collects anonymous usage data to help us understand how visitors interact with our website",
          duration: "Session",
          type: "First-party",
        },
      ],
    },
    {
      category: "Functional",
      cookies: [
        {
          name: "calendly_session",
          purpose: "Used by Calendly to manage appointment booking sessions",
          duration: "Session",
          type: "Third-party (Calendly)",
        },
      ],
    },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-secondary py-16 md:py-24">
          <AnimatedGlow />
          <div className="relative mx-auto max-w-4xl px-4 text-center md:px-6">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Cookie className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-secondary-foreground md:text-4xl lg:text-5xl">
              Cookie Policy
            </h1>
            <p className="mt-4 text-lg text-secondary-foreground/70">
              Understanding how we use cookies to improve your experience.
            </p>
            <p className="mt-2 text-sm text-secondary-foreground/50">Last updated: {lastUpdated}</p>
          </div>
          <CurvedDivider />
        </section>

        {/* Content */}
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <div className="prose prose-neutral max-w-none">
              {/* What Are Cookies */}
              <div className="mb-12 rounded-xl border border-border bg-muted/30 p-6">
                <h2 className="mt-0 flex items-center gap-3 text-xl font-semibold text-foreground">
                  <Info className="h-5 w-5 text-primary" />
                  What Are Cookies?
                </h2>
                <p className="mb-0 text-muted-foreground">
                  Cookies are small text files that are placed on your device when you visit a website. They are widely
                  used to make websites work more efficiently, provide a better user experience, and give website owners
                  information about how their site is being used. This Cookie Policy explains what cookies we use, why
                  we use them, and how you can control them.
                </p>
              </div>

              {/* Cookie Categories */}
              <div className="mb-12">
                <h2 className="text-xl font-semibold text-foreground">Types of Cookies We Use</h2>

                {/* Essential */}
                <div className="mb-6 rounded-xl border border-border p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="mt-0 text-lg font-medium text-foreground">Essential Cookies</h3>
                      <p className="mb-2 text-muted-foreground">
                        These cookies are strictly necessary for the website to function properly. They enable core
                        functionality such as security, network management, and storing your cookie preferences. You
                        cannot opt out of these cookies as the website cannot function properly without them.
                      </p>
                      <span className="inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                        Always Active
                      </span>
                    </div>
                  </div>
                </div>

                {/* Analytics */}
                <div className="mb-6 rounded-xl border border-border p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <BarChart3 className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="mt-0 text-lg font-medium text-foreground">Analytics Cookies</h3>
                      <p className="mb-2 text-muted-foreground">
                        We use Vercel Analytics to collect anonymous information about how visitors use our website.
                        This helps us understand which pages are most popular, how visitors navigate the site, and
                        identify areas for improvement. The data collected is aggregated and anonymous, meaning it
                        cannot be used to identify individual users.
                      </p>
                      <p className="mb-2 text-sm text-muted-foreground">
                        <strong>Provider:</strong> Vercel Inc.
                        <br />
                        <strong>Purpose:</strong> Website analytics and performance monitoring
                        <br />
                        <strong>Data Collected:</strong> Page views, device type, browser, country (approximate)
                      </p>
                      <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        Requires Consent
                      </span>
                    </div>
                  </div>
                </div>

                {/* Functional */}
                <div className="rounded-xl border border-border p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Settings2 className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="mt-0 text-lg font-medium text-foreground">Functional Cookies</h3>
                      <p className="mb-2 text-muted-foreground">
                        These cookies enable enhanced functionality and personalisation, such as appointment booking
                        through Calendly. They may be set by us or by third-party providers whose services we have
                        integrated into our website.
                      </p>
                      <p className="mb-2 text-sm text-muted-foreground">
                        <strong>Provider:</strong> Calendly LLC
                        <br />
                        <strong>Purpose:</strong> Appointment scheduling functionality
                      </p>
                      <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        Requires Consent
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cookie Table */}
              <div className="mb-12">
                <h2 className="text-xl font-semibold text-foreground">Detailed Cookie Information</h2>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="p-4 text-left text-sm font-semibold text-foreground">Cookie Name</th>
                        <th className="p-4 text-left text-sm font-semibold text-foreground">Purpose</th>
                        <th className="p-4 text-left text-sm font-semibold text-foreground">Duration</th>
                        <th className="p-4 text-left text-sm font-semibold text-foreground">Type</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cookieTable.map((category) =>
                        category.cookies.map((cookie, index) => (
                          <tr key={cookie.name} className="border-b border-border">
                            {index === 0 && (
                              <td
                                rowSpan={category.cookies.length}
                                className="bg-muted/30 p-4 text-sm font-medium text-foreground"
                              >
                                {category.category}
                              </td>
                            )}
                            <td className="p-4 text-sm text-muted-foreground">{cookie.name}</td>
                            <td className="p-4 text-sm text-muted-foreground">{cookie.purpose}</td>
                            <td className="p-4 text-sm text-muted-foreground">{cookie.duration}</td>
                            <td className="p-4 text-sm text-muted-foreground">{cookie.type}</td>
                          </tr>
                        )),
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Managing Cookies */}
              <div className="mb-12 rounded-xl border border-primary/20 bg-primary/5 p-6">
                <h2 className="mt-0 text-xl font-semibold text-foreground">Managing Your Cookie Preferences</h2>
                <p className="text-muted-foreground">
                  You can manage your cookie preferences at any time using the button below. You can also control
                  cookies through your browser settings:
                </p>
                <ul className="text-muted-foreground">
                  <li>
                    <strong>Chrome:</strong> Settings → Privacy and security → Cookies and other site data
                  </li>
                  <li>
                    <strong>Firefox:</strong> Options → Privacy & Security → Cookies and Site Data
                  </li>
                  <li>
                    <strong>Safari:</strong> Preferences → Privacy → Cookies and website data
                  </li>
                  <li>
                    <strong>Edge:</strong> Settings → Cookies and site permissions
                  </li>
                </ul>
                <p className="text-muted-foreground">
                  Please note that blocking certain cookies may affect the functionality of our website.
                </p>
                <div className="mt-6">
                  <CookiePreferencesButton />
                </div>
              </div>

              {/* Third-Party Cookies */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Third-Party Cookies</h2>
                <p className="text-muted-foreground">
                  Some cookies on our website are set by third-party services. We use:
                </p>
                <ul className="text-muted-foreground">
                  <li>
                    <strong>Vercel Analytics:</strong> For website analytics. See{" "}
                    <a
                      href="https://vercel.com/docs/analytics/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      Vercel&apos;s Privacy Policy
                    </a>
                  </li>
                  <li>
                    <strong>Calendly:</strong> For appointment scheduling. See{" "}
                    <a
                      href="https://calendly.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      Calendly&apos;s Privacy Policy
                    </a>
                  </li>
                </ul>
              </div>

              {/* Legal Basis */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Legal Basis</h2>
                <p className="text-muted-foreground">
                  In accordance with the UK GDPR and the Privacy and Electronic Communications Regulations (PECR), we
                  obtain your consent before placing non-essential cookies on your device. Essential cookies do not
                  require consent as they are strictly necessary for the website to function.
                </p>
              </div>

              {/* Updates */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Changes to This Policy</h2>
                <p className="text-muted-foreground">
                  We may update this Cookie Policy from time to time to reflect changes in our practices or for
                  operational, legal, or regulatory reasons. Please check this page periodically for updates.
                </p>
              </div>

              {/* Contact */}
              <div className="rounded-xl border border-border bg-muted/30 p-6">
                <h2 className="mt-0 text-xl font-semibold text-foreground">Contact Us</h2>
                <p className="mb-0 text-muted-foreground">
                  If you have any questions about our use of cookies, please contact us at{" "}
                  <a href="mailto:privacy@innbowl.com" className="text-primary hover:underline">
                    privacy@innbowl.com
                  </a>{" "}
                  or see our{" "}
                  <Link href="/privacy" className="text-primary hover:underline">
                    Privacy Policy
                  </Link>{" "}
                  for more information.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
