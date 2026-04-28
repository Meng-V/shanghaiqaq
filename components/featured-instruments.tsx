import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type Instrument = {
  id: string
  name: string
  application: string
  standards: string[]
}

const instruments: Instrument[] = [
  {
    id: "bursting",
    name: "Fully Automatic Corrugated Cardboard Bursting Strength Tester",
    application: "Tests bursting strength of paperboard, corrugated cardboard, and cartons.",
    standards: ["QB/T 1057", "GB/T 6545", "GB/T 1539"],
  },
  {
    id: "compression",
    name: "Corrugated Box Compression and Stacking Strength Tester",
    application: "Tests compression strength and stacking strength of corrugated boxes and transport packages.",
    standards: ["GB/T 4857.4", "GB/T 4857.3", "QB/T 1048", "ISO 2872", "ISO 2874"],
  },
  {
    id: "water-absorption",
    name: "Water Absorption Tester for Paper and Board",
    application: "Measures water absorption and water resistance using the Cobb method.",
    standards: ["GB/T 1540", "ISO 535", "QB/T 1668"],
  },
  {
    id: "tensile",
    name: "Tensile Tester for Paper and Board",
    application: "Measures tensile strength, elongation, breaking length, and tensile energy absorption.",
    standards: ["GB/T 453", "GB/T 12914", "ISO 1924.2"],
  },
  {
    id: "stiffness",
    name: "Static Bending Stiffness Tester",
    application:
      "Measures bending stiffness of paper, paperboard, films, plastics, and flexible materials.",
    standards: ["GB/T 22364", "GB/T 2679.3", "ISO 2493", "ISO 5628", "QB/T 1051"],
  },
  {
    id: "folding",
    name: "Paper & Board Folding Endurance Tester",
    application: "Tests folding resistance of paper, board, fiber materials, metal foils, films, and composites.",
    standards: ["GB/T 457", "ISO 5626", "TAPPI T 511", "ASTM D2176"],
  },
  {
    id: "ink-adhesion",
    name: "Liquid Ink Adhesion Fastness Tester",
    application: "Evaluates abrasion resistance and rub fastness of printed materials.",
    standards: ["GB/T 7706", "ASTM D5264", "TAPPI-UM486", "JIS 5071-1"],
  },
  {
    id: "moisture",
    name: "Halogen Moisture Tester",
    application: "Rapid moisture detection using halogen heating and thermogravimetric measurement.",
    standards: ["GB/T 25203", "ASTM T569"],
  },
  {
    id: "thickness",
    name: "Thickness Tester for Plastics and Paper",
    application: "Measures thickness of paper, paperboard, non-woven fabrics, films, and composites.",
    standards: ["GB/T 6672", "GB/T 451.3", "QB/T 1055", "ISO 534", "GB/T 6547"],
  },
  {
    id: "grammage",
    name: "Grammage Tester",
    application: "Measures basis weight / grammage of paper, paperboard, films, textiles, and sheet materials.",
    standards: ["GB/T 451.2", "ISO 536", "QB/T 1671"],
  },
  {
    id: "color",
    name: "Paper and Board Color Tester",
    application:
      "Measures whiteness, yellowness, color, color difference, opacity, transparency, and light scattering.",
    standards: ["ISO 2469", "ISO 2470", "ISO 2471", "ISO 9416", "GB/T 7973", "GB/T 7974"],
  },
  {
    id: "smoothness",
    name: "Fully Automatic Smoothness Tester",
    application: "Measures smoothness of paper and paperboard using the Bekk-type smoothness principle.",
    standards: ["GB/T 456", "JJG62", "ISO 5627"],
  },
]

export function FeaturedInstruments() {
  return (
    <section id="featured" className="border-b border-border bg-secondary/30">
      <div className="container py-20 md:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
              Featured Testing Instruments
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Calibrated instruments for paper, board, and packaging laboratories
            </h2>
          </div>
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            A focused selection from our most-requested testing instruments, with applications and the international
            and Chinese standards each instrument complies with.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {instruments.map((inst) => (
            <Card
              key={inst.id}
              className="group flex h-full flex-col border-border/80 bg-background transition-all hover:border-primary/40 hover:shadow-md"
            >
              <CardContent className="flex flex-1 flex-col gap-4 p-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {String(instruments.indexOf(inst) + 1).padStart(2, "0")} · Testing Instrument
                  </span>
                </div>
                <h3 className="text-balance text-lg font-semibold leading-snug tracking-tight text-foreground">
                  {inst.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{inst.application}</p>

                <div className="mt-auto pt-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Standards
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {inst.standards.map((std) => (
                      <Badge key={std} variant="outline" className="font-mono text-[11px] font-medium">
                        {std}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button asChild variant="ghost" className="mt-2 -ml-3 w-fit text-primary hover:bg-primary/5">
                  <Link href="#contact">
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
