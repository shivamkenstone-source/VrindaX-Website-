import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { HomeHero } from "@/components/home-hero"
import { SectionHeading } from "@/components/section-heading"
import { ServicesGrid } from "@/components/services-grid"
import { WhyChooseUs } from "@/components/why-choose-us"
import { StatsBand } from "@/components/stats-band"
import { CtaSection } from "@/components/cta-section"

const ABOUT_POINTS = [
  "Dedicated account management for every client",
  "Transparent, compliance-first operations",
  "Talent pools across 12+ industries",
]

export default function HomePage() {
  return (
    <main>
      <HomeHero />

      {/* About Company */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
              <Image
                src="/images/about-office.png"
                alt="VrindaX consultants reviewing candidate profiles"
                width={680}
                height={520}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="About VrindaX"
              title="Your trusted workforce and corporate solutions partner"
              description="VrindaX Corporate Solutions LLP is a people-first staffing company helping businesses find, deploy and manage the right talent. From manpower supply to complete BPO support, we handle the workforce so you can focus on growth."
            />
            <ul className="mt-6 space-y-3">
              {ABOUT_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className={cn(buttonVariants({ variant: "outline" }), "mt-8 px-4")}
            >
              Learn more about us <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we do"
            title="Comprehensive corporate solutions"
            description="A full suite of staffing and outsourcing services built to scale with your business."
          />
          <div className="mt-12">
            <ServicesGrid />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-background pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StatsBand />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why choose us"
            title="Built on trust, speed and compliance"
            description="We combine deep recruitment expertise with reliable processes to deliver workforce solutions you can count on."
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
