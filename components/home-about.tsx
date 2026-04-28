import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HomeAbout() {
  return (
    <section className="border-b border-border bg-secondary/30">
      <div className="container py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
              About Q &amp; Q
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Industrial supply for the paper and packaging industries
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Shanghai Q &amp; Q Business Consulting Co. Ltd. supplies consumables, AI visual inspection systems,
              testing equipment, PE-coated paper, and die-making materials for packaging, paper, printing, and
              converting applications.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="outline">
                <Link href="/about-us">
                  Learn more about Q &amp; Q
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
