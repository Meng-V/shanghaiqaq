import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Download, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const trustBadges = [
  "Paper & Board Testing",
  "Packaging Quality Control",
  "AI Visual Inspection",
  "Industrial Supply",
  "Technical Consulting",
]

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-border bg-background">
      <div className="container relative grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <div className="lg:col-span-6 lg:pr-6">
          <Badge variant="accent" className="mb-6 gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Industrial Supply &amp; Testing Solutions
          </Badge>
          <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Packaging, Paper, and Quality Testing Solutions
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Q &amp; Q supplies testing instruments, packaging materials, AI visual inspection systems, and technical
            solutions for paper, packaging, printing, and quality-control applications.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="#products">
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#catalogue">
                <Download className="h-4 w-4" />
                Download Catalogue
              </Link>
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-muted-foreground">
            <ShieldCheck className="h-5 w-5 text-primary" />
            Compliant with ISO, GB/T, TAPPI &amp; ASTM testing standards
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-xl border border-border bg-secondary shadow-sm">
            <div className="aspect-[4/3] w-full">
              <Image
                src="/images/hero-lab.jpg"
                alt="Modern paper and packaging quality testing laboratory with precision instruments"
                width={1200}
                height={900}
                priority
                className="h-full w-full object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-primary/15 to-transparent" />
          </div>

          <div className="absolute -bottom-6 left-6 hidden rounded-lg border border-border bg-background p-4 shadow-md sm:block lg:left-auto lg:right-6">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent/15">
                <span className="font-mono text-sm font-semibold text-accent-foreground">14+</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Featured testing instruments</p>
                <p className="text-xs text-muted-foreground">Calibrated for industry standards</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-secondary/40">
        <div className="container flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5 text-xs font-medium uppercase tracking-wider text-muted-foreground sm:text-sm">
          {trustBadges.map((label, i) => (
            <div key={label} className="flex items-center gap-3">
              <span className="text-foreground">{label}</span>
              {i < trustBadges.length - 1 && (
                <span className="hidden h-1 w-1 rounded-full bg-border sm:inline-block" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
