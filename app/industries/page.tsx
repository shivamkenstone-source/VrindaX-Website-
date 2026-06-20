import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { SectionHeading } from "@/components/section-heading"
import { CtaSection } from "@/components/cta-section"
import { INDUSTRIES } from "@/lib/site"

export const metadata: Metadata = {
  title: "Industries | VrindaX Corporate Solutions LLP",
  description:
    "VrindaX serves manufacturing, IT, healthcare, retail, banking, logistics, hospitality, construction and more with tailored staffing solutions.",
}

export default function IndustriesPage() {
  return (
    <main>
      <PageHeader
        breadcrumb="Industries"
        eyebrow="Industries We Serve"
        title="Workforce solutions across every sector"
        description="Our domain-specialised recruiters understand the unique talent needs of the industries we serve."
      />

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry) => {
              const Icon = industry.icon
              return (
                <article
                  key={industry.title}
                  className="group rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-foreground">{industry.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{industry.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Don't see your industry?"
            title="We adapt to your sector"
            description="Our flexible staffing models work across virtually any industry. Reach out and we'll tailor a workforce solution to your specific requirements."
          />
        </div>
      </section>

      <CtaSection />
    </main>
  )
}
