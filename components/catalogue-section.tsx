import { Download, FileText, Layers, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const techDetails = [
  {
    q: "Which industries does the catalogue cover?",
    a: "The catalogue focuses on paper, paperboard, corrugated packaging, printing, and quality-control laboratories — including manufacturer QC labs, third-party testing labs, and converting plants.",
  },
  {
    q: "What standards do the instruments comply with?",
    a: "Instruments are designed to comply with applicable GB/T, ISO, TAPPI, ASTM, and JIS standards. Specific standards for each instrument are listed on the corresponding product card.",
  },
  {
    q: "Can instruments be customized for specific test conditions?",
    a: "Yes. We support custom fixtures, sample sizes, software output formats, and integration with existing laboratory data systems. Contact us with your test requirements.",
  },
  {
    q: "Do you support installation and after-sales service?",
    a: "We provide installation guidance, operator training materials, and ongoing technical support. Service availability for international markets is confirmed at the inquiry stage.",
  },
]

export function CatalogueSection() {
  return (
    <section id="catalogue" className="border-b border-border bg-background">
      <div className="container py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
              Download Product Catalogue
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Explore Q &amp; Q&apos;s packaging and paper testing instruments in the product catalogue.
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Detailed specifications, applications, and standards compliance for our most-requested testing
              instruments — formatted for procurement, lab managers, and technical buyers.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg">
                <Download className="h-4 w-4" />
                Download Catalogue PDF
              </Button>
              <Button size="lg" variant="outline">
                <FileText className="h-4 w-4" />
                Request Printed Copy
              </Button>
            </div>

            <div className="mt-12">
              <h3 className="text-base font-semibold text-foreground">Catalogue Details</h3>
              <Accordion type="single" collapsible className="mt-2">
                {techDetails.map((d, i) => (
                  <AccordionItem key={i} value={`item-${i}`}>
                    <AccordionTrigger>{d.q}</AccordionTrigger>
                    <AccordionContent>{d.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="overflow-hidden border-border/80 bg-secondary/40">
              <div className="border-b border-border bg-primary p-6 text-primary-foreground">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                  <Layers className="h-3.5 w-3.5" />
                  Q &amp; Q · 2025 Edition
                </div>
                <h3 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight">
                  Packaging and Paper Testers Catalogue
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">
                  Testing instruments for paper, board, corrugated packaging, printing, and quality-control
                  applications.
                </p>
              </div>

              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Format
                    </p>
                    <p className="mt-1 font-medium text-foreground">PDF · A4</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Sections
                    </p>
                    <p className="mt-1 font-medium text-foreground">14+ Instruments</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Languages
                    </p>
                    <p className="mt-1 font-medium text-foreground">English / Chinese</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Standards
                    </p>
                    <p className="mt-1 font-medium text-foreground">ISO · GB/T · TAPPI</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 rounded-md border border-dashed border-border bg-background p-4">
                  <BookOpen className="h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Need a specific instrument datasheet? Contact us for individual technical sheets.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
