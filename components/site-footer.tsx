import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"
import { COMPANY, NAV_LINKS, SERVICES } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-base font-bold text-primary-foreground">
              VX
            </span>
            <span className="text-base font-bold tracking-tight">{COMPANY.name} Corporate Solutions</span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-background/70">
            Your trusted partner for manpower supply, recruitment, staffing, BPO support and corporate solutions
            across India.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-background/90">Company</h3>
          <ul className="mt-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-background/70 transition-colors hover:text-background">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-background/90">Services</h3>
          <ul className="mt-4 space-y-3">
            {SERVICES.slice(0, 5).map((service) => (
              <li key={service.title}>
                <Link href="/services" className="text-sm text-background/70 transition-colors hover:text-background">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-background/90">Get in touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-background/70">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{COMPANY.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-primary" />
              <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="hover:text-background">
                {COMPANY.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-background">
                {COMPANY.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-background/60 sm:flex-row sm:px-6 lg:px-8">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </p>
          <p>Privacy Policy &middot; Terms of Service</p>
        </div>
      </div>
    </footer>
  )
}
