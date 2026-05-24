import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CareersHero } from "@/components/careers/careers-hero"
import { WhyJoinUs } from "@/components/careers/why-join-us"
import { JobOpenings } from "@/components/careers/job-openings"
import { WhoWeLookFor } from "@/components/careers/who-we-look-for"
import { HowToApply } from "@/components/careers/how-to-apply"

export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <CareersHero />
        <WhyJoinUs />
        <JobOpenings />
        <WhoWeLookFor />
        <HowToApply />
      </main>
      <Footer />
    </div>
  )
}
