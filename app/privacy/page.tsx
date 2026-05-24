import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedGlow } from "@/components/ui/animated-glow"
import { CurvedDivider } from "@/components/ui/curved-divider"
import { Shield, Mail, FileText, UserCheck, Clock, Globe } from "lucide-react"

export const metadata: Metadata = {
  title: "Privacy Policy | Inn Bowl by HABEAT",
  description:
    "Learn how Inn Bowl by HABEAT collects, uses, and protects your personal data in compliance with UK GDPR.",
}

export default function PrivacyPolicyPage() {
  const lastUpdated = "30 November 2025"

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-secondary py-16 md:py-24">
          <AnimatedGlow />
          <div className="relative mx-auto max-w-4xl px-4 text-center md:px-6">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-secondary-foreground md:text-4xl lg:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-lg text-secondary-foreground/70">
              Your privacy is important to us. This policy explains how we handle your data.
            </p>
            <p className="mt-2 text-sm text-secondary-foreground/50">Last updated: {lastUpdated}</p>
          </div>
          <CurvedDivider />
        </section>

        {/* Content */}
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <div className="prose prose-neutral max-w-none">
              {/* Introduction */}
              <div className="mb-12 rounded-xl border border-border bg-muted/30 p-6">
                <h2 className="mt-0 flex items-center gap-3 text-xl font-semibold text-foreground">
                  <FileText className="h-5 w-5 text-primary" />
                  Introduction
                </h2>
                <p className="mb-0 text-muted-foreground">
                  Inn Bowl by HABEAT (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting
                  your personal data and respecting your privacy. This Privacy Policy explains how we collect, use,
                  disclose, and safeguard your information when you visit our website or interact with our services.
                  This policy complies with the UK General Data Protection Regulation (UK GDPR) and the Data Protection
                  Act 2018.
                </p>
              </div>

              {/* Data Controller */}
              <div className="mb-8">
                <h2 className="flex items-center gap-3 text-xl font-semibold text-foreground">
                  <UserCheck className="h-5 w-5 text-primary" />
                  Data Controller
                </h2>
                <p className="text-muted-foreground">
                  Inn Bowl by HABEAT is the data controller responsible for your personal data. If you have any
                  questions about this Privacy Policy or our data practices, please contact us at:
                </p>
                <ul className="list-none space-y-2 pl-0 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-primary" />
                    <strong>Email:</strong>{" "}
                    <a href="mailto:privacy@innbowl.com" className="text-primary hover:underline">
                      privacy@innbowl.com
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-primary" />
                    <strong>Address:</strong> United Kingdom
                  </li>
                </ul>
              </div>

              {/* Information We Collect */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Information We Collect</h2>
                <p className="text-muted-foreground">We may collect the following types of personal data:</p>

                <h3 className="text-lg font-medium text-foreground">Information You Provide</h3>
                <ul className="text-muted-foreground">
                  <li>Name and contact details (email address, phone number)</li>
                  <li>Business information for franchise enquiries</li>
                  <li>Communication preferences</li>
                  <li>Any other information you choose to provide when contacting us</li>
                </ul>

                <h3 className="text-lg font-medium text-foreground">Information Collected Automatically</h3>
                <ul className="text-muted-foreground">
                  <li>Device information (browser type, operating system)</li>
                  <li>IP address and approximate location</li>
                  <li>Pages visited and interactions with our website</li>
                  <li>Referring website addresses</li>
                  <li>Date and time of visits</li>
                </ul>
              </div>

              {/* How We Use Your Information */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">How We Use Your Information</h2>
                <p className="text-muted-foreground">We use your personal data for the following purposes:</p>
                <ul className="text-muted-foreground">
                  <li>
                    <strong>Franchise Enquiries:</strong> To process and respond to your franchise application or
                    enquiry
                  </li>
                  <li>
                    <strong>Communication:</strong> To send you information about our services, updates, and marketing
                    communications (with your consent)
                  </li>
                  <li>
                    <strong>Website Improvement:</strong> To analyse website usage and improve our services using Vercel
                    Analytics
                  </li>
                  <li>
                    <strong>Legal Compliance:</strong> To comply with legal obligations and protect our rights
                  </li>
                </ul>
              </div>

              {/* Legal Basis */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Legal Basis for Processing</h2>
                <p className="text-muted-foreground">
                  Under UK GDPR, we process your personal data on the following legal bases:
                </p>
                <ul className="text-muted-foreground">
                  <li>
                    <strong>Consent:</strong> Where you have given clear consent for us to process your personal data
                    for specific purposes (e.g., marketing communications, analytics cookies)
                  </li>
                  <li>
                    <strong>Contract:</strong> Where processing is necessary to perform a contract with you or take
                    steps prior to entering a contract
                  </li>
                  <li>
                    <strong>Legitimate Interests:</strong> Where processing is necessary for our legitimate business
                    interests, provided these are not overridden by your rights
                  </li>
                  <li>
                    <strong>Legal Obligation:</strong> Where processing is necessary to comply with a legal obligation
                  </li>
                </ul>
              </div>

              {/* Data Sharing */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Data Sharing and Transfers</h2>
                <p className="text-muted-foreground">We may share your personal data with:</p>
                <ul className="text-muted-foreground">
                  <li>
                    <strong>Service Providers:</strong> Third-party companies that help us operate our website and
                    services (e.g., Vercel for hosting and analytics, Calendly for appointment scheduling)
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> When required by law or to protect our rights
                  </li>
                  <li>
                    <strong>Business Transfers:</strong> In connection with any merger, sale, or acquisition
                  </li>
                </ul>
                <p className="text-muted-foreground">
                  Where data is transferred outside the UK, we ensure appropriate safeguards are in place in accordance
                  with UK GDPR requirements.
                </p>
              </div>

              {/* Data Retention */}
              <div className="mb-8">
                <h2 className="flex items-center gap-3 text-xl font-semibold text-foreground">
                  <Clock className="h-5 w-5 text-primary" />
                  Data Retention
                </h2>
                <p className="text-muted-foreground">
                  We retain your personal data only for as long as necessary to fulfil the purposes for which it was
                  collected, including to satisfy any legal, accounting, or reporting requirements. The retention period
                  depends on the type of data and the purpose of processing:
                </p>
                <ul className="text-muted-foreground">
                  <li>Franchise enquiry data: Up to 3 years after last contact</li>
                  <li>Marketing consent records: Duration of consent plus 2 years</li>
                  <li>Website analytics data: Up to 26 months</li>
                </ul>
              </div>

              {/* Your Rights */}
              <div className="mb-8 rounded-xl border border-primary/20 bg-primary/5 p-6">
                <h2 className="mt-0 text-xl font-semibold text-foreground">Your Rights Under UK GDPR</h2>
                <p className="text-muted-foreground">You have the following rights regarding your personal data:</p>
                <ul className="text-muted-foreground">
                  <li>
                    <strong>Right of Access:</strong> Request a copy of the personal data we hold about you
                  </li>
                  <li>
                    <strong>Right to Rectification:</strong> Request correction of inaccurate or incomplete data
                  </li>
                  <li>
                    <strong>Right to Erasure:</strong> Request deletion of your personal data in certain circumstances
                  </li>
                  <li>
                    <strong>Right to Restrict Processing:</strong> Request limitation of processing in certain
                    circumstances
                  </li>
                  <li>
                    <strong>Right to Data Portability:</strong> Receive your data in a structured, machine-readable
                    format
                  </li>
                  <li>
                    <strong>Right to Object:</strong> Object to processing based on legitimate interests or for direct
                    marketing
                  </li>
                  <li>
                    <strong>Right to Withdraw Consent:</strong> Withdraw consent at any time where processing is based
                    on consent
                  </li>
                </ul>
                <p className="mb-0 text-muted-foreground">
                  To exercise any of these rights, please contact us at{" "}
                  <a href="mailto:privacy@innbowl.com" className="text-primary hover:underline">
                    privacy@innbowl.com
                  </a>
                  . You also have the right to lodge a complaint with the Information Commissioner&apos;s Office (ICO)
                  at{" "}
                  <a
                    href="https://ico.org.uk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    ico.org.uk
                  </a>
                  .
                </p>
              </div>

              {/* Cookies */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Cookies</h2>
                <p className="text-muted-foreground">
                  We use cookies and similar technologies to enhance your experience on our website. For detailed
                  information about the cookies we use and how to manage your preferences, please see our{" "}
                  <Link href="/cookies" className="text-primary hover:underline">
                    Cookie Policy
                  </Link>
                  .
                </p>
              </div>

              {/* Security */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Security</h2>
                <p className="text-muted-foreground">
                  We implement appropriate technical and organisational measures to protect your personal data against
                  unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over
                  the Internet is 100% secure, and we cannot guarantee absolute security.
                </p>
              </div>

              {/* Changes */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Changes to This Policy</h2>
                <p className="text-muted-foreground">
                  We may update this Privacy Policy from time to time. Any changes will be posted on this page with an
                  updated revision date. We encourage you to review this policy periodically.
                </p>
              </div>

              {/* Contact */}
              <div className="rounded-xl border border-border bg-muted/30 p-6">
                <h2 className="mt-0 text-xl font-semibold text-foreground">Contact Us</h2>
                <p className="mb-0 text-muted-foreground">
                  If you have any questions about this Privacy Policy or wish to exercise your rights, please contact us
                  at{" "}
                  <a href="mailto:privacy@innbowl.com" className="text-primary hover:underline">
                    privacy@innbowl.com
                  </a>
                  .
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
