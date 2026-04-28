import { Boxes, Microscope, Truck, Headset } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const valueCards = [
  {
    icon: Boxes,
    title: "Packaging and Paper Industry Focus",
    description:
      "Dedicated to the paper, packaging, printing, and converting industries — with a deep, focused product portfolio.",
  },
  {
    icon: Microscope,
    title: "Testing and Quality-Control Knowledge",
    description:
      "Practical expertise in laboratory testing, standards compliance, and inline visual inspection.",
  },
  {
    icon: Truck,
    title: "Practical Product Sourcing",
    description:
      "Reliable sourcing of consumables, instruments, and materials — matched to your application and standards.",
  },
  {
    icon: Headset,
    title: "Long-Term Supply Support",
    description:
      "Ongoing supply support, technical guidance, and partnerships built for production-line stability.",
  },
]

export function HomeWhy() {
  return (
    <section className="border-b border-border bg-background">
      <div className="container py-20 md:py-24">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
            Why Q &amp; Q
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            What we bring to packaging and paper operations
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {valueCards.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="group h-full border-border/80 bg-background transition-all hover:border-primary/40 hover:shadow-md"
            >
              <CardContent className="flex h-full flex-col gap-4 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/5 text-primary ring-1 ring-primary/10 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-foreground">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
