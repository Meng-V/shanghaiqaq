import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { TestingEquipmentView } from "@/components/testing-equipment-view"

export const metadata: Metadata = {
  title: "Testing Equipment | Shanghai Q & Q",
  description:
    "Q & Q supplies testing instruments for strength, stiffness, absorption, printability, moisture, thickness, grammage, color, and smoothness testing of paper, board, corrugated packaging, and printing.",
}

export default function TestingEquipmentPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Featured Product Line"
          title="Testing Equipment for Paper, Board, Corrugated Packaging, and Printing"
          subtitle="Q & Q supplies testing instruments for strength, stiffness, absorption, printability, moisture, thickness, grammage, color, and smoothness testing."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: "Testing Equipment" },
          ]}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/#contact">
                Request Information
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#catalogue">Download Catalogue</Link>
            </Button>
          </div>
        </PageHero>

        <TestingEquipmentView />

        {/* CTA */}
        <section className="bg-primary text-primary-foreground">
          <div className="container py-14 md:py-16">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  Looking for a specific instrument datasheet?
                </h2>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                  Tell us your material, test method, and required standards — we&apos;ll send the matching
                  datasheet and discuss configuration options.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" variant="accent">
                  <Link href="/#contact">
                    Contact Q &amp; Q
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <Link href="/services">Explore Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
