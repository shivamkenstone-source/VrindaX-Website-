import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function CtaSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center sm:px-12 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, var(--color-primary-foreground) 1px, transparent 0)",
              backgroundSize: "26px 26px",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance text-2xl font-bold tracking-tight text-primary-foreground sm:text-3xl md:text-4xl">
              Ready to build a stronger workforce?
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-primary-foreground/80 md:text-lg">
              Partner with VrindaX for manpower, staffing and corporate solutions tailored to your business. Let&apos;s
              talk about your hiring goals.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={cn(buttonVariants({ size: "lg", variant: "secondary" }), "px-5")}
              >
                Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-primary-foreground/30 bg-transparent px-5 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
                )}
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
