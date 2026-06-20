import type { Metadata } from "next"
import { Mail, Phone, MapPin, Clock } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { ContactForm } from "@/components/contact-form"
import { COMPANY } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact Us | VrindaX Corporate Solutions LLP",
  description:
    "Get in touch with VrindaX Corporate Solutions LLP for manpower, staffing, recruitment and corporate solutions enquiries.",
}

const CONTACT_DETAILS = [
  { icon: Phone, label: "Phone", value: COMPANY.phone, href: `tel:${COMPANY.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  { icon: MapPin, label: "Office", value: COMPANY.address },
  { icon: Clock, label: "Working hours", value: COMPANY.hours },
]

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        breadcrumb="Contact"
        eyebrow="Get in touch"
        title="Let's discuss your workforce needs"
        description="Tell us about your hiring goals and our team will respond within one business day."
      />

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Contact information</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Reach out through any of the channels below, or send us a message using the form and we&apos;ll get back
              to you shortly.
            </p>
            <ul className="mt-8 space-y-5">
              {CONTACT_DETAILS.map((detail) => {
                const Icon = detail.icon
                return (
                  <li key={detail.label} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{detail.label}</p>
                      {detail.href ? (
                        <a href={detail.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                          {detail.value}
                        </a>
                      ) : (
                        <p className="text-sm text-muted-foreground">{detail.value}</p>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}
