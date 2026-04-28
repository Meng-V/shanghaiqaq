import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  Search,
  FlaskConical,
  ShieldCheck,
  ScanSearch,
  Settings2,
  FileText,
  Wrench,
  Handshake,
  Building2,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHero } from "@/components/page-hero"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { services, workflowSteps, typicalCustomers } from "@/lib/data/services"

export const metadata: Metadata = {
  title: "Services | Shanghai Q & Q",
  description:
    "Q & Q supports customers with product sourcing, technical product selection, testing equipment matching, AI visual inspection solutions, documentation, and long-term supply coordination.",
}

const iconMap = {
  search: Search,
  flask: FlaskConical,
  shield: ShieldCheck,
  scan: ScanSearch,
  settings: Settings2,
  fileText: FileText,
  wrench: Wrench,
  handshake: Handshake,
} as const

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Services & Support"
          title="Services and Technical Support"
          subtitle="Q & Q supports customers with product sourcing, technical product selection, testing equipment matching, AI visual inspection solutions, documentation, and long-term supply coordination."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services" },
          ]}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/#contact">
                Contact Q &amp; Q
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/products">Browse Products</Link>
            </Button>
          </div>
        </PageHero>

        {/* Service cards */}
        <section className="border-b border-border bg-background">
          <div className="container py-16 md:py-20">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                What We Help With
              </p>
              <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                Service Categories
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                We focus on practical, technical, end-to-end support for customers in packaging, paper,
                printing, and quality-control operations.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => {
                const Icon = iconMap[s.icon]
                return (
                  <Card
                    key={s.id}
                    className="group flex h-full flex-col border-border/80 bg-background transition-all hover:border-primary/40 hover:shadow-md"
                  >
                    <CardContent className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/5 text-primary ring-1 ring-primary/10">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Service {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-semibold leading-snug tracking-tight text-foreground">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {s.description}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* How We Work */}
        <section className="border-b border-border bg-secondary/40">
          <div className="container py-16 md:py-20">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                Process
              </p>
              <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                How We Work
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                A practical four-step engagement that takes your project from initial application discussion
                through delivery and long-term support.
              </p>
            </div>

            <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {workflowSteps.map((step, i) => (
                <li key={step.step} className="relative">
                  <Card className="h-full border-border/80 bg-background">
                    <CardContent className="flex h-full flex-col p-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground font-mono text-sm font-semibold">
                          {step.step}
                        </span>
                        {i < workflowSteps.length - 1 && (
                          <ArrowRight
                            className="hidden h-5 w-5 text-border lg:block"
                            aria-hidden
                          />
                        )}
                      </div>
                      <h3 className="mt-4 text-base font-semibold leading-snug tracking-tight text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Typical Customers */}
        <section className="border-b border-border bg-background">
          <div className="container py-16 md:py-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                  Who We Serve
                </p>
                <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                  Typical Customers
                </h2>
                <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                  Our products and services are used across paper production, packaging manufacturing, printing,
                  and quality-control workflows worldwide.
                </p>
              </div>

              <div className="lg:col-span-7">
                <ul className="grid gap-3 sm:grid-cols-2">
                  {typicalCustomers.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-3 rounded-lg border border-border bg-secondary/40 p-4"
                    >
                      <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span className="text-sm font-medium leading-snug text-foreground">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary text-primary-foreground">
          <div className="container py-14 md:py-16">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  Need help choosing the right product?
                </h2>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                  Tell us about your application — we&apos;ll match instruments, accessories, and supply support
                  to your operation.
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
                  <Link href="/#catalogue">Request Catalogue</Link>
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
