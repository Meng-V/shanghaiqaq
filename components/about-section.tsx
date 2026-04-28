import { Microscope, Boxes, Headset } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const valueCards = [
  {
    icon: Microscope,
    title: "Technical Product Selection",
    description:
      "Equipment and material recommendations matched to your application, standards, and quality-control objectives.",
  },
  {
    icon: Boxes,
    title: "Packaging & Paper Industry Focus",
    description:
      "Dedicated to the paper, packaging, printing, and converting industries, with a deep product portfolio.",
  },
  {
    icon: Headset,
    title: "Practical Supply and Support",
    description:
      "Direct supply, installation guidance, and ongoing technical support to keep your line and lab running.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="border-b border-border bg-secondary/30">
      <div className="container py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
              About Q &amp; Q
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Practical industrial solutions for the paper and packaging industries
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Shanghai Q &amp; Q Business Consulting Co. Ltd. focuses on practical industrial solutions for packaging,
              paper, printing, and quality-control applications. Our product range covers testing equipment,
              packaging-related materials, AI visual inspection systems, PE-coated paper, die-making materials, and
              related supply support.
            </p>
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              We work with manufacturers, laboratories, and quality-control teams across China and international
              export markets — focusing on reliable supply, clear technical guidance, and long-term partnerships.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {valueCards.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="group border-border/80 bg-background transition-all hover:border-primary/40 hover:shadow-md"
            >
              <CardContent className="flex flex-col gap-4 p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/5 text-primary ring-1 ring-primary/10 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
