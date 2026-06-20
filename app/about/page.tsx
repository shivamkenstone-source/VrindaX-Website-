import type { Metadata } from "next"
import Image from "next/image"
import { Target, Eye, Gem } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { SectionHeading } from "@/components/section-heading"
import { StatsBand } from "@/components/stats-band"
import { WhyChooseUs } from "@/components/why-choose-us"
import { CtaSection } from "@/components/cta-section"

export const metadata: Metadata = {
  title: "About Us | VrindaX Corporate Solutions LLP",
  description:
    "Learn about VrindaX Corporate Solutions LLP — our mission, vision and values in manpower supply, staffing and corporate solutions.",
}

const VALUES = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To empower businesses with dependable, compliant and scalable workforce solutions that drive measurable growth.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be India's most trusted staffing and corporate solutions partner, connecting great talent with great organisations.",
  },
  {
    icon: Gem,
    title: "Our Values",
    description:
      "Integrity, transparency and a people-first mindset guide every placement, partnership and process we deliver.",
  },
]

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        breadcrumb="About"
        eyebrow="About VrindaX"
        title="A people-first partner for your workforce needs"
        description="We help organisations across India hire, deploy and manage talent with speed, compliance and care."
      />

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
            <Image
              src="/images/cta-handshake.png"
              alt="Business handshake representing a VrindaX partnership"
              width={680}
              height={520}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who we are"
              title="Connecting businesses with the right people since day one"
              description="VrindaX Corporate Solutions LLP was founded on a simple belief: that the right people transform organisations. Today we provide end-to-end manpower supply, recruitment, staffing, BPO support and corporate solutions to companies of every size."
            />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Our experienced consultants combine industry knowledge with rigorous screening and full statutory
              compliance, so you get reliable talent without the operational burden. From a single hire to a 500-strong
              workforce, we scale with you.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {VALUES.map((value) => {
              const Icon = value.icon
              return (
                <div key={value.title} className="rounded-xl border border-border bg-card p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StatsBand />
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why choose us"
            title="What sets VrindaX apart"
            description="The principles that make us a reliable long-term workforce partner."
          />
          <div className="mt-12">
            <WhyChooseUs />
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  )
}
