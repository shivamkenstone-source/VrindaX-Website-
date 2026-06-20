import { STATS } from "@/lib/site"

export function StatsBand() {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-primary-foreground/10 lg:grid-cols-4">
      {STATS.map((stat) => (
        <div key={stat.label} className="bg-primary px-6 py-8 text-center text-primary-foreground">
          <div className="text-3xl font-bold tracking-tight sm:text-4xl">{stat.value}</div>
          <div className="mt-1 text-sm text-primary-foreground/80">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
