import { WHY_CHOOSE_US } from "@/lib/site"

export function WhyChooseUs() {
  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {WHY_CHOOSE_US.map((item) => {
        const Icon = item.icon
        return (
          <div key={item.title} className="bg-card p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </div>
        )
      })}
    </div>
  )
}
