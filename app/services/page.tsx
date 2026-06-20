import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { SectionHeading } from "@/components/section-heading"
import { ServicesGrid } from "@/components/services-grid"
import { CtaSection } from "@/components/cta-section"

export const metadata: Metadata = {
  title: "Services | VrindaX Corporate Solutions LLP",
  description:
    "Explore VrindaX services: manpower supply, recruitment, staffing solutions, BPO support, corporate solutions and payroll & compliance.",
}

const PROCESS = [
  { step: "01", title: "Understand", description: "We map your roles, volumes, timelines and compliance needs." },
  { step: "02", title: "Source", description: "We tap verified talent pools and screen for skill and culture fit." },
  { step: "03", title: "Deploy", description: "We onboard, deploy and handle payroll and statutory compliance." },
  { step: "04", title: "Support", description: "We manage performance and scale your workforce as you grow." },
]

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        breadcrumb="Services"
        eyebrow="Our Services"
        title="End-to-end staffing and corporate solutions"
        description="From sourcing a single specialist to deploying large-scale teams, VrindaX delivers the workforce solutions your business needs."
      />

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServicesGrid />
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How we work"
            title="A simple, proven process"
            description="A transparent four-step approach that keeps you informed at every stage."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((item) => (
              <div key={item.step} className="rounded-xl border border-border bg-card p-7">
                <span className="text-3xl font-bold text-primary/30">{item.step}</span>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  )
}
