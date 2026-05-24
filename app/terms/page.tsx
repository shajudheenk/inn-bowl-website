import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedGlow } from "@/components/ui/animated-glow"
import { CurvedDivider } from "@/components/ui/curved-divider"
import {
  Scale,
  FileText,
  UserCheck,
  ShieldAlert,
  AlertTriangle,
  Ban,
  Copyright,
  Gavel,
  RefreshCw,
  Mail,
  Globe,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Terms of Service | Inn Bowl by HABEAT",
  description:
    "Read the Terms of Service for Inn Bowl by HABEAT. Understand your rights and responsibilities when using our website and services.",
}

export default function TermsOfServicePage() {
  const lastUpdated = "30 November 2025"

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-secondary py-16 md:py-24">
          <AnimatedGlow />
          <div className="relative mx-auto max-w-4xl px-4 text-center md:px-6">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Scale className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-secondary-foreground md:text-4xl lg:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-4 text-lg text-secondary-foreground/70">
              Please read these terms carefully before using our website and services.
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
                  Welcome to Inn Bowl by HABEAT. These Terms of Service (&quot;Terms&quot;) govern your access to and
                  use of our website located at innbowl.com (the &quot;Website&quot;) and any related services provided
                  by Inn Bowl by HABEAT (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). By accessing or using our
                  Website, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use
                  our Website.
                </p>
              </div>

              {/* Agreement to Terms */}
              <div className="mb-8">
                <h2 className="flex items-center gap-3 text-xl font-semibold text-foreground">
                  <UserCheck className="h-5 w-5 text-primary" />
                  Agreement to Terms
                </h2>
                <p className="text-muted-foreground">By accessing or using our Website, you confirm that:</p>
                <ul className="text-muted-foreground">
                  <li>You are at least 18 years of age or have the consent of a parent or guardian</li>
                  <li>You have the legal capacity to enter into a binding agreement</li>
                  <li>You will comply with these Terms and all applicable laws and regulations</li>
                  <li>
                    You have read and understood our{" "}
                    <Link href="/privacy" className="text-primary hover:underline">
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link href="/cookies" className="text-primary hover:underline">
                      Cookie Policy
                    </Link>
                  </li>
                </ul>
                <p className="text-muted-foreground">
                  If you are entering into these Terms on behalf of a business or other legal entity, you represent that
                  you have the authority to bind that entity to these Terms.
                </p>
              </div>

              {/* User Responsibilities */}
              <div className="mb-8">
                <h2 className="flex items-center gap-3 text-xl font-semibold text-foreground">
                  <ShieldAlert className="h-5 w-5 text-primary" />
                  User Responsibilities
                </h2>
                <p className="text-muted-foreground">When using our Website and services, you agree to:</p>
                <ul className="text-muted-foreground">
                  <li>
                    <strong>Provide Accurate Information:</strong> Ensure that all information you provide to us,
                    including through enquiry forms or scheduling tools, is accurate, current, and complete
                  </li>
                  <li>
                    <strong>Maintain Confidentiality:</strong> Keep any login credentials or account information secure
                    and confidential, and notify us immediately of any unauthorised use
                  </li>
                  <li>
                    <strong>Respect Others:</strong> Conduct yourself professionally and respectfully in all
                    interactions with our staff and representatives
                  </li>
                  <li>
                    <strong>Comply with Laws:</strong> Use our Website and services only for lawful purposes and in
                    compliance with all applicable UK and international laws
                  </li>
                  <li>
                    <strong>Report Issues:</strong> Promptly report any technical issues, security vulnerabilities, or
                    suspicious activity you discover on our Website
                  </li>
                </ul>
              </div>

              {/* Acceptable Use Policy */}
              <div className="mb-8 rounded-xl border border-red/20 bg-red/5 p-6">
                <h2 className="mt-0 flex items-center gap-3 text-xl font-semibold text-foreground">
                  <Ban className="h-5 w-5 text-red" />
                  Acceptable Use Policy
                </h2>
                <p className="text-muted-foreground">You are prohibited from using our Website or services to:</p>
                <ul className="text-muted-foreground">
                  <li>Violate any applicable laws, regulations, or third-party rights</li>
                  <li>
                    Transmit any material that is unlawful, harmful, threatening, abusive, harassing, defamatory,
                    vulgar, obscene, or otherwise objectionable
                  </li>
                  <li>
                    Impersonate any person or entity, or falsely state or misrepresent your affiliation with any person
                    or entity
                  </li>
                  <li>
                    Interfere with or disrupt the operation of our Website, servers, or networks connected to the
                    Website
                  </li>
                  <li>
                    Attempt to gain unauthorised access to any portion of the Website, other accounts, computer systems,
                    or networks
                  </li>
                  <li>
                    Use any automated means, including bots, scrapers, or spiders, to access or collect data from our
                    Website without our express written permission
                  </li>
                  <li>
                    Introduce viruses, trojans, worms, or other malicious code that may damage or interfere with our
                    systems
                  </li>
                  <li>
                    Engage in any activity that could damage, disable, or impair the functioning of our Website or
                    interfere with any other party&apos;s use of the Website
                  </li>
                  <li>
                    Use our Website for any commercial purpose without our prior written consent, except as expressly
                    permitted
                  </li>
                </ul>
                <p className="mb-0 text-muted-foreground">
                  We reserve the right to investigate and take appropriate legal action against anyone who violates
                  these prohibitions, including reporting violations to law enforcement authorities.
                </p>
              </div>

              {/* Intellectual Property Rights */}
              <div className="mb-8">
                <h2 className="flex items-center gap-3 text-xl font-semibold text-foreground">
                  <Copyright className="h-5 w-5 text-primary" />
                  Intellectual Property Rights
                </h2>
                <p className="text-muted-foreground">
                  All content on our Website, including but not limited to text, graphics, logos, images, audio clips,
                  video clips, data compilations, and software, is the property of Inn Bowl by HABEAT or its content
                  suppliers and is protected by UK and international copyright, trademark, and other intellectual
                  property laws.
                </p>

                <h3 className="text-lg font-medium text-foreground">Our Trademarks</h3>
                <p className="text-muted-foreground">
                  The Inn Bowl name, logo, and all related names, logos, product and service names, designs, and slogans
                  are trademarks of Inn Bowl by HABEAT or its affiliates. You may not use these marks without our prior
                  written permission.
                </p>

                <h3 className="text-lg font-medium text-foreground">Limited Licence</h3>
                <p className="text-muted-foreground">
                  We grant you a limited, non-exclusive, non-transferable, revocable licence to access and use our
                  Website for personal, non-commercial purposes. This licence does not include:
                </p>
                <ul className="text-muted-foreground">
                  <li>Any resale or commercial use of our Website or its contents</li>
                  <li>Any collection and use of product listings, descriptions, or prices</li>
                  <li>Any derivative use of our Website or its contents</li>
                  <li>Any downloading or copying of account information for the benefit of another party</li>
                  <li>Any use of data mining, robots, or similar data gathering and extraction tools</li>
                </ul>

                <h3 className="text-lg font-medium text-foreground">User-Submitted Content</h3>
                <p className="text-muted-foreground">
                  If you submit any content to us (such as through enquiry forms or communications), you grant us a
                  non-exclusive, royalty-free, perpetual, irrevocable right to use, reproduce, modify, and distribute
                  that content in connection with our business operations.
                </p>
              </div>

              {/* Franchise Information */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Franchise Enquiries and Information</h2>
                <p className="text-muted-foreground">
                  Our Website provides general information about franchise opportunities with Inn Bowl by HABEAT. Please
                  note:
                </p>
                <ul className="text-muted-foreground">
                  <li>
                    All franchise information on our Website is for general informational purposes only and does not
                    constitute an offer to sell or a solicitation of an offer to buy a franchise
                  </li>
                  <li>
                    Franchise offerings are made only through our official Franchise Disclosure Document and franchise
                    agreement
                  </li>
                  <li>We reserve the right to refuse franchise applications at our sole discretion</li>
                  <li>
                    Investment amounts, returns, and other financial information are estimates and may vary based on
                    numerous factors
                  </li>
                  <li>
                    Prospective franchisees are encouraged to conduct their own due diligence and seek independent legal
                    and financial advice
                  </li>
                </ul>
              </div>

              {/* Third-Party Links */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Third-Party Links and Services</h2>
                <p className="text-muted-foreground">
                  Our Website may contain links to third-party websites or services, including but not limited to
                  Calendly for appointment scheduling. These links are provided for your convenience only.
                </p>
                <ul className="text-muted-foreground">
                  <li>We do not control, endorse, or assume responsibility for any third-party websites or services</li>
                  <li>
                    Your use of third-party websites and services is governed by their respective terms and privacy
                    policies
                  </li>
                  <li>
                    We encourage you to review the terms and privacy policies of any third-party websites you visit
                  </li>
                </ul>
              </div>

              {/* Disclaimers */}
              <div className="mb-8 rounded-xl border border-orange/20 bg-orange/5 p-6">
                <h2 className="mt-0 flex items-center gap-3 text-xl font-semibold text-foreground">
                  <AlertTriangle className="h-5 w-5 text-orange" />
                  Disclaimers
                </h2>
                <p className="text-muted-foreground">
                  <strong>
                    THE WEBSITE AND ALL CONTENT, MATERIALS, AND SERVICES PROVIDED THROUGH IT ARE PROVIDED &quot;AS
                    IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT ANY WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.
                  </strong>
                </p>
                <p className="text-muted-foreground">
                  To the fullest extent permitted by applicable law, we disclaim all warranties, including but not
                  limited to:
                </p>
                <ul className="text-muted-foreground">
                  <li>Implied warranties of merchantability, fitness for a particular purpose, and non-infringement</li>
                  <li>Warranties that the Website will be uninterrupted, timely, secure, or error-free</li>
                  <li>Warranties regarding the accuracy, reliability, or completeness of any content on the Website</li>
                  <li>
                    Warranties that defects will be corrected or that the Website or servers are free of viruses or
                    other harmful components
                  </li>
                </ul>
                <p className="mb-0 text-muted-foreground">
                  We do not warrant or make any representations regarding the use or results of the use of the materials
                  on our Website in terms of their correctness, accuracy, reliability, or otherwise.
                </p>
              </div>

              {/* Limitation of Liability */}
              <div className="mb-8">
                <h2 className="flex items-center gap-3 text-xl font-semibold text-foreground">
                  <ShieldAlert className="h-5 w-5 text-primary" />
                  Limitation of Liability
                </h2>
                <p className="text-muted-foreground">To the fullest extent permitted by applicable law:</p>
                <ul className="text-muted-foreground">
                  <li>
                    <strong>Exclusion of Damages:</strong> In no event shall Inn Bowl by HABEAT, its directors,
                    employees, partners, agents, suppliers, or affiliates be liable for any indirect, incidental,
                    special, consequential, or punitive damages, including without limitation loss of profits, data,
                    use, goodwill, or other intangible losses
                  </li>
                  <li>
                    <strong>Cap on Liability:</strong> Our total liability to you for all claims arising out of or
                    relating to these Terms or your use of the Website shall not exceed the greater of £100 or the
                    amount you have paid us in the twelve (12) months preceding the claim
                  </li>
                  <li>
                    <strong>Basis of the Bargain:</strong> The limitations of liability set forth above are fundamental
                    elements of the basis of the agreement between you and us
                  </li>
                </ul>
                <p className="text-muted-foreground">
                  Some jurisdictions do not allow the exclusion or limitation of liability for consequential or
                  incidental damages, so the above limitations may not apply to you. In such cases, our liability will
                  be limited to the greatest extent permitted by law.
                </p>
              </div>

              {/* Indemnification */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Indemnification</h2>
                <p className="text-muted-foreground">
                  You agree to defend, indemnify, and hold harmless Inn Bowl by HABEAT and its officers, directors,
                  employees, contractors, agents, licensors, suppliers, successors, and assigns from and against any
                  claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees (including
                  reasonable legal fees) arising out of or relating to:
                </p>
                <ul className="text-muted-foreground">
                  <li>Your violation of these Terms</li>
                  <li>Your use of the Website</li>
                  <li>Your violation of any rights of a third party</li>
                  <li>Any content you submit or transmit through the Website</li>
                </ul>
              </div>

              {/* Termination */}
              <div className="mb-8">
                <h2 className="flex items-center gap-3 text-xl font-semibold text-foreground">
                  <RefreshCw className="h-5 w-5 text-primary" />
                  Termination
                </h2>
                <p className="text-muted-foreground">
                  We may terminate or suspend your access to our Website immediately, without prior notice or liability,
                  for any reason whatsoever, including without limitation if you breach these Terms.
                </p>
                <p className="text-muted-foreground">Upon termination:</p>
                <ul className="text-muted-foreground">
                  <li>Your right to use the Website will immediately cease</li>
                  <li>
                    All provisions of these Terms which by their nature should survive termination shall survive,
                    including ownership provisions, warranty disclaimers, indemnity, and limitations of liability
                  </li>
                </ul>
              </div>

              {/* Governing Law */}
              <div className="mb-8 rounded-xl border border-primary/20 bg-primary/5 p-6">
                <h2 className="mt-0 flex items-center gap-3 text-xl font-semibold text-foreground">
                  <Gavel className="h-5 w-5 text-primary" />
                  Governing Law and Jurisdiction
                </h2>
                <p className="text-muted-foreground">
                  These Terms shall be governed by and construed in accordance with the laws of England and Wales,
                  without regard to its conflict of law provisions.
                </p>
                <p className="text-muted-foreground">
                  Any disputes arising out of or relating to these Terms or your use of the Website shall be subject to
                  the exclusive jurisdiction of the courts of England and Wales.
                </p>
                <p className="mb-0 text-muted-foreground">
                  If you are a consumer residing in another part of the United Kingdom, you may also bring proceedings
                  in your local courts.
                </p>
              </div>

              {/* Dispute Resolution */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Dispute Resolution</h2>
                <p className="text-muted-foreground">
                  Before initiating any formal legal proceedings, you agree to first contact us at{" "}
                  <a href="mailto:legal@innbowl.com" className="text-primary hover:underline">
                    legal@innbowl.com
                  </a>{" "}
                  to attempt to resolve any dispute informally. We will endeavour to resolve the dispute through good
                  faith negotiations within 30 days.
                </p>
                <p className="text-muted-foreground">
                  If we are unable to resolve the dispute informally, either party may pursue formal legal proceedings
                  in accordance with the governing law and jurisdiction provisions above.
                </p>
              </div>

              {/* Severability */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Severability</h2>
                <p className="text-muted-foreground">
                  If any provision of these Terms is held to be invalid, illegal, or unenforceable by a court of
                  competent jurisdiction, such provision shall be modified to the minimum extent necessary to make it
                  valid, legal, and enforceable. If modification is not possible, the provision shall be deemed severed
                  from these Terms. The invalidity of any provision shall not affect the validity and enforceability of
                  the remaining provisions.
                </p>
              </div>

              {/* Waiver */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Waiver</h2>
                <p className="text-muted-foreground">
                  No waiver of any term or condition set out in these Terms shall be deemed a further or continuing
                  waiver of such term or condition or a waiver of any other term or condition. Our failure to assert a
                  right or provision under these Terms shall not constitute a waiver of such right or provision.
                </p>
              </div>

              {/* Entire Agreement */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Entire Agreement</h2>
                <p className="text-muted-foreground">
                  These Terms, together with our{" "}
                  <Link href="/privacy" className="text-primary hover:underline">
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link href="/cookies" className="text-primary hover:underline">
                    Cookie Policy
                  </Link>
                  , constitute the entire agreement between you and Inn Bowl by HABEAT regarding your use of the Website
                  and supersede all prior and contemporaneous agreements, proposals, or representations, written or
                  oral, concerning the subject matter.
                </p>
              </div>

              {/* Changes to Terms */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Changes to These Terms</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify or replace these Terms at any time at our sole discretion. If a
                  revision is material, we will provide at least 30 days&apos; notice prior to any new terms taking
                  effect.
                </p>
                <p className="text-muted-foreground">
                  What constitutes a material change will be determined at our sole discretion. By continuing to access
                  or use our Website after any revisions become effective, you agree to be bound by the revised Terms.
                </p>
              </div>

              {/* Contact */}
              <div className="rounded-xl border border-border bg-muted/30 p-6">
                <h2 className="mt-0 flex items-center gap-3 text-xl font-semibold text-foreground">
                  <Mail className="h-5 w-5 text-primary" />
                  Contact Us
                </h2>
                <p className="text-muted-foreground">
                  If you have any questions about these Terms of Service, please contact us:
                </p>
                <ul className="mb-0 list-none space-y-2 pl-0 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-primary" />
                    <strong>Email:</strong>{" "}
                    <a href="mailto:legal@innbowl.com" className="text-primary hover:underline">
                      legal@innbowl.com
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-primary" />
                    <strong>Address:</strong> United Kingdom
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
