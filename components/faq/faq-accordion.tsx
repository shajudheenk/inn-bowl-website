"use client"

import { useState, useMemo } from "react"
import { Search, X } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"

const faqs = [
  {
    question: "Why Choose Inn Bowl?",
    answer:
      "Inn Bowl combines convenience, quality, and profitability in a modern food-truck franchise model. With a strong brand identity, standardized operations, and lower overheads, we make it easier for entrepreneurs to launch and scale successfully. Our bowl-based menu ensures fast service, consistent taste, and controlled costs, while our end-to-end franchise support helps you grow with confidence.",
  },
  {
    question: "Do you provide branding, marketing, and promotional support?",
    answer:
      "Yes. full branding, POP materials, launch marketing templates, and guidance on local promotions. Ongoing campaign templates and event kits are available.",
  },
  {
    question: "Do franchisees pay a franchise fee?",
    answer: "Yes. a one-time franchise fee is charged to cover onboarding, training, and initial brand licensing.",
  },
  {
    question: "What are the royalty and marketing fees?",
    answer:
      "Royalty of 8%–10% of gross sales (depending on location). Marketing contribution: a small percentage or fixed monthly fee to support national or regional campaigns.",
  },
  {
    question: "What initial investment is required?",
    answer:
      "Investment varies by model (food truck, kiosk, or small unit). Figures include truck/equipment, fit-out, initial inventory, licence fees, and working capital. We provide a detailed cost sheet for franchises.",
  },
  {
    question: "Do you offer financing or introduce lenders?",
    answer:
      "We don't provide financing directly, but we can introduce vetted lending partners and provide an investment pack to support loan applications.",
  },
  {
    question: "What is included in the support package?",
    answer:
      "Site selection guidance, truck sourcing and fit-out, operations manual, supply-chain onboarding, POS setup, staff training, and opening-day support.",
  },
  {
    question: "Do you supply raw materials and ingredients?",
    answer:
      "Yes. Core items and proprietary sauces/seasonings are supplied centrally. We also share approved supplier lists for local sourcing.",
  },
  {
    question: "Can franchisees change the menu?",
    answer:
      "We do not permit any major modifications to the main menu to maintain consistency. Only limited localised additions or seasonal specials may be approved.",
  },
  {
    question: "Do you provide training? For how long and where?",
    answer:
      "Yes. Mandatory classroom and on-truck training covering operations, food safety, menu prep, and customer service. Training length varies but typically includes an initial 1–2 week program plus on-site opening support.",
  },
  {
    question: "How long does setup take from agreement to launch?",
    answer:
      "The typical timeline ranges from 6 to 12 weeks, depending on truck build, permits, and local approvals. Fast-track options are also available.",
  },
  {
    question: "What permits and approvals are required?",
    answer:
      "Typical permits include food business registration, health & safety inspections, trade/road permits (for trucks), and local municipal approvals. We advise and assist through the process.",
  },
  {
    question: "What territory rights are offered?",
    answer: "Territory exclusivity is available in select packages and negotiated in the franchise agreement.",
  },
  {
    question: "What is the franchise agreement length and renewal terms?",
    answer: "Standard term: 5 years (negotiable). Renewal options and fees are defined in the agreement.",
  },
  {
    question: "What are termination and transfer policies?",
    answer:
      "Termination and transfer clauses are in the franchise contract; transfers require franchisor approval and may include transfer fees.",
  },
  {
    question: "What ongoing operational oversight do you provide?",
    answer: "Regular reporting, remote support, periodic audits for quality control, and seasonal menu updates.",
  },
  {
    question: "Do you provide POS systems and reporting tools?",
    answer:
      "Yes. we provide an integrated POS with sales reporting, inventory tracking, and basic accounting integrations.",
  },
  {
    question: "How do you ensure food quality and consistency?",
    answer:
      "Standardised recipes, central supply of key ingredients, staff training, quality audits, and a digital recipe/manual system.",
  },
  {
    question: "What health and safety standards are enforced?",
    answer:
      "All outlets must follow local food-safety laws; we provide HACCP-based procedures and training to meet regulatory standards.",
  },
  {
    question: "Are allergens and dietary requirements handled?",
    answer:
      "Yes. menus include allergen flags and vegetarian/vegan options. Training covers cross-contamination prevention.",
  },
  {
    question: "What are the staffing requirements?",
    answer:
      "Typical team composition involves 2 to 4 staff members per shift, depending on sales volume. We furnish detailed role descriptions, job specifications, and comprehensive training modules.",
  },
  {
    question: "Do you help with recruitment and HR policies?",
    answer: "Yes. Sample job ads, interview guides, onboarding checklists, and basic HR policy templates are supplied.",
  },
  {
    question: "How is pricing decided?",
    answer:
      "Pricing is set to balance local market competitiveness and brand-wide margin guidelines. Franchisees can adjust within approved ranges.",
  },
  {
    question: "What are the expected sales and ROI?",
    answer:
      "Sales depend on location, hours, and local demand. We provide financial projections and benchmark data from existing units to build realistic ROI scenarios.",
  },
  {
    question: "What are the minimum working capital and inventory requirements?",
    answer:
      "We recommend a minimum working capital buffer (typically 4–8 weeks of operating expenses). Exact numbers vary by model and location.",
  },
  {
    question: "Do you support events, catering, and corporate bookings?",
    answer:
      "Yes. We have event kits and special menus. Franchisees can participate in catering and event contracts with franchisor assistance.",
  },
  {
    question: "Can the truck be rebranded for special events?",
    answer: "Yes. Temporary design/decoration adjustments for events are allowed within brand guidelines.",
  },
  {
    question: "Who handles repairs and maintenance for trucks/equipment?",
    answer:
      "Franchisees manage routine maintenance; we offer recommended service partners and guidance for repairs and replacement parts.",
  },
  {
    question: "Is insurance required? Do you assist?",
    answer:
      "Yes. Commercial liability, vehicle, and workers' comp (where applicable) are required. We provide insurance checklists and provider references.",
  },
  {
    question: "How do you handle complaints and customer service issues?",
    answer:
      "We provide a complaint-handling policy, escalation paths, and training to resolve issues promptly and protect brand reputation.",
  },
  {
    question: "How do you manage supply chain disruptions?",
    answer:
      "We maintain alternative suppliers and provide contingency plans. Franchisees are trained to manage stock alerts and substitutions.",
  },
  {
    question: "Are sustainability and waste-reduction practices included?",
    answer:
      "Yes. Guidance on packaging, portion control, and recycling programs is provided. Optional sustainable packaging options are available.",
  },
  {
    question: "What ongoing innovation and menu development are offered?",
    answer:
      "We run periodic R&D and seasonal menu launches; franchisees receive new items, training, and rollout plans.",
  },
  {
    question: "Will you audit financials and operations?",
    answer:
      "Yes. We conduct periodic audits to ensure compliance with brand standards and support performance improvements.",
  },
  {
    question: "What KPIs should franchisees track?",
    answer:
      "Weekly sales, average order value, food cost %, labour cost %, customer satisfaction score, and inventory turnover.",
  },
  {
    question: "How do you handle promotions and discounts?",
    answer:
      "Franchisor provides campaign templates and rules. Local promotions must be approved to protect brand pricing and margins.",
  },
  {
    question: "What support is provided post-opening?",
    answer:
      "Regular check-ins, refresher training, marketing toolkits, and a franchisee portal with operational resources.",
  },
  {
    question: "Who do I contact for franchise inquiries?",
    answer:
      "Contact our Franchise Development Team at franchise@innbowl.com (or the phone number on the prospectus). We'll send the franchise pack and investment calculator.",
  },
  {
    question: "What makes INN BOWL different from other food-truck brands?",
    answer:
      "Our focus on customizable bowl meals, global flavours, healthier options, and a fully standardized supply chain sets us apart. We deliver gourmet food fast and mobile.",
  },
  {
    question: "Is there a renewal fee after the franchise term?",
    answer: "Yes. A modest renewal fee applies for continued brand rights and refreshed system access.",
  },
  {
    question: "Can multiple trucks be operated under the same franchisee?",
    answer: "Yes. Multi-unit franchising options are available for eligible partners with a structured growth plan.",
  },
  {
    question: "Are international franchises available?",
    answer: "Yes. International master franchise and area development rights are open for select regions.",
  },
  {
    question: "Are franchisees allowed to run external businesses simultaneously?",
    answer: "Yes. As long as those businesses don't conflict with INN BOWL or violate agreement conditions.",
  },
  {
    question: "Will there be a franchisee onboarding orientation?",
    answer: "Yes. Induction includes brand culture, business model, tech tools, and launch planning.",
  },
  {
    question: "Can franchisees participate in menu R&D or innovation?",
    answer: "Yes. Feedback from franchisees is considered during periodic product development cycles.",
  },
  {
    question: "Do you assist with digital ordering and delivery platforms?",
    answer: "Yes. We support onboarding onto major delivery apps and help optimize menu listings and pricing.",
  },
  {
    question: "What are the operating hours requirements?",
    answer: "Recommended lunchtime + dinnertime windows based on market patterns. Event-based adjustments are allowed.",
  },
  {
    question: "How long is staff training and who trains them?",
    answer: "We train staff initially during onboarding and provide refresher modules for new hires via LMS support.",
  },
  {
    question: "Will the franchisor conduct surprise inspections?",
    answer: "Yes. Occasional unannounced audits ensure compliance, hygiene, and brand reputation protection.",
  },
  {
    question: "What is the expected profit margin?",
    answer:
      "Margins vary by location and volume, but our bowls are built with a healthy food cost structure to maximize profitability.",
  },
  {
    question: "Can franchisees introduce localized pricing?",
    answer: "Minor localized adaptations are allowed with franchisor approval — brand value must be protected.",
  },
  {
    question: "Are uniforms mandatory?",
    answer: "Yes. Standard uniforms must be worn to maintain professional and hygienic presentation.",
  },
  {
    question: "Are loyalty programs or digital rewards offered?",
    answer: "Yes. we are rolling out an app-enabled rewards system for returning customers.",
  },
  {
    question: "Are food trucks allowed to operate in multiple zones or cities?",
    answer: "Yes, with the necessary permits. Our model supports mobility and event-based operations.",
  },
  {
    question: "What happens in case of poor performance?",
    answer: "We implement improvement plans, training refreshers, and marketing assistance before any escalations.",
  },
  {
    question: "Is there a seasonal menu strategy?",
    answer:
      "Yes. We introduce seasonal bowls, festival specials, and event-based offerings while keeping the core menu stable.",
  },
  {
    question: "What brand colours and truck theme are used?",
    answer:
      "A bold, recognizable red and white theme with premium minimal design — signage, uniforms, and interiors follow strict brand identity.",
  },
  {
    question: "Are recyclable or eco-friendly packaging options available?",
    answer: "Yes. Sustainability is a key initiative, and recommended suppliers are provided.",
  },
  {
    question: "Who decides food costs and vendor pricing?",
    answer: "The franchisor negotiates national pricing to ensure bulk-cost advantages for franchisees.",
  },
  {
    question: "How is customer data handled?",
    answer: "POS integrates customer analytics securely. Compliance with data protection laws is mandatory.",
  },
  {
    question: "Do you provide business reviews and benchmarking?",
    answer: "Yes. monthly or quarterly business reviews measure performance versus brand standards.",
  },
  {
    question: "How do emergency situations or breakdowns get managed?",
    answer: "We provide a crisis response SOP and a list of approved roadside/technical support vendors.",
  },
  {
    question: "Can franchisees relocate their truck?",
    answer: "Yes. Relocations need franchisor approval based on territory agreements and feasibility checks.",
  },
  {
    question: "How are special events and catering charges decided?",
    answer:
      "Franchisees can negotiate with clients using recommended pricing guidelines — high-margin event sales encouraged.",
  },
  {
    question: "What digital marketing support do franchisees get?",
    answer: "Social media templates, brand campaigns, menu updates, influencer partnerships, and festival promotions.",
  },
  {
    question: "Will there be exclusive launch marketing for new franchisees?",
    answer: "Yes. Launch plans include promotional offers, event partnerships, and social push.",
  },
  {
    question: "Are inventory audits required?",
    answer: "Yes. Weekly checks help prevent wastage, theft, and stockouts.",
  },
  {
    question: "Do you provide monthly performance scorecards?",
    answer: "Yes, including KPIs, food cost variance, customer reviews, and improvement suggestions.",
  },
  {
    question: "Are there team motivational and reward programs?",
    answer: "Yes. We share HR recognition templates and brand-level incentive programs.",
  },
  {
    question: "What happens if the franchisee wants to exit?",
    answer:
      "Exit and transfer rules are clearly outlined in the agreement. We assist in locating an approved buyer if required.",
  },
  {
    question: "Are there expansion incentives for successful operators?",
    answer: "Yes. Top-performing franchisees may qualify for discounted fees on second or third units.",
  },
]

export function FaqAccordion() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return faqs

    const query = searchQuery.toLowerCase()
    return faqs.filter((faq) => faq.question.toLowerCase().includes(query) || faq.answer.toLowerCase().includes(query))
  }, [searchQuery])

  const clearSearch = () => setSearchQuery("")

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-14 rounded-xl border-border bg-card pl-12 pr-12 text-base shadow-sm transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
          {searchQuery && (
            <p className="mt-3 text-sm text-muted-foreground">
              {filteredFaqs.length === 0 ? (
                "No results found. Try a different search term."
              ) : (
                <>
                  Found <span className="font-medium text-foreground">{filteredFaqs.length}</span>{" "}
                  {filteredFaqs.length === 1 ? "result" : "results"} for &quot;{searchQuery}&quot;
                </>
              )}
            </p>
          )}
        </div>

        {filteredFaqs.length > 0 ? (
          <Accordion type="single" collapsible className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <AccordionItem
                key={`${faq.question}-${index}`}
                value={`item-${index}`}
                className="rounded-xl border border-border bg-card px-6 data-[state=open]:border-primary"
              >
                <AccordionTrigger className="py-5 text-left text-base font-medium text-card-foreground hover:text-primary hover:no-underline md:text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-muted/50 py-16 text-center">
            <Search className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
            <h3 className="mb-2 text-lg font-medium text-foreground">No FAQs found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or{" "}
              <button onClick={clearSearch} className="text-primary underline hover:no-underline">
                clear the search
              </button>
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
