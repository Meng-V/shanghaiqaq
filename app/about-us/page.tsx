import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Boxes, Microscope, Truck, Headset, ShieldCheck } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHero } from "@/components/page-hero"
import { CtaBlock } from "@/components/cta-block"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { categories, company } from "@/lib/data/site"

export const metadata: Metadata = {
  title: "About Us | Q & Q",
  description:
    "Shanghai Q & Q Business Consulting Co. Ltd. — industrial supply for the paper and packaging industries.",
}

const values = [
  {
    icon: Boxes,
    title: "Packaging and Paper Industry Focus",
    description:
      "A focused product portfolio for paper, packaging, printing, and converting — not a generalist supplier.",
  },
  {
    icon: Microscope,
    title: "Testing and Quality-Control Knowledge",
    description:
      "Practical understanding of laboratory testing, standards compliance, and inline visual inspection.",
  },
  {
    icon: Truck,
    title: "Practical Product Sourcing",
    description:
      "Sourcing matched to your application, board grade, line speed, and standards — not generic catalogue picks.",
  },
  {
    icon: Headset,
    title: "Long-Term Supply Support",
    description:
      "Long-term partnerships built on consistent supply, technical guidance, and after-sales support.",
  },
]

export default function AboutUsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="About Q & Q"
          title="Industrial supply for the paper and packaging industries"
          subtitle="Shanghai Q & Q Business Consulting Co. Ltd. supplies consumables, AI visual inspection systems, testing equipment, PE-coated paper, and die-making materials for packaging, paper, printing, and converting applications."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        />

        {/* Story */}
        <section className="border-b border-border bg-background">
          <div className="container py-16 md:py-20">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                  Our Focus
                </p>
                <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                  A focused industrial supplier — not a generalist trading company
                </h2>
                <div className="mt-6 flex flex-col gap-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                  <p>
                    Q &amp; Q works with manufacturers, laboratories, and quality-control teams across China and
                    international export markets. We focus on practical, reliable supply, clear technical guidance,
                    and long-term partnerships.
                  </p>
                  <p>
                    Our portfolio spans five core families: die-cutting consumables, AI visual inspection systems,
                    laboratory testing equipment, PE-coated paper grades, and die-making materials. Each line is
                    selected and configured for the specific demands of paper and packaging operations.
                  </p>
                  <p>
                    We are a small, technically focused team. That means quick answers, clear specifications, and
                    direct contact — without layers of sales handoffs.
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  Compliant with ISO, GB/T, TAPPI &amp; ASTM testing standards
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-xl border border-border bg-secondary">
                  <div className="aspect-[4/3] w-full">
                    <Image
                      src="/images/about-shanghai.jpg"
                      alt="Q & Q showroom and warehouse environment"
                      width={1000}
                      height={750}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="border-b border-border bg-secondary/30">
          <div className="container py-16 md:py-20">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                What We Bring
              </p>
              <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                A practical approach to industrial supply
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {values.map(({ icon: Icon, title, description }) => (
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

        {/* Product families summary */}
        <section className="border-b border-border bg-background">
          <div className="container py-16 md:py-20">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                Product Families
              </p>
              <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                Five lines for the paper and packaging industries
              </h2>
            </div>
            <div className="mt-10 grid gap-3">
              {categories.map((c, i) => (
                <Link
                  key={c.slug}
                  href={`/${c.slug}`}
                  className="group flex items-center justify-between gap-6 rounded-lg border border-border bg-background px-5 py-5 transition-colors hover:border-primary/40 hover:bg-secondary/30"
                >
                  <div className="flex items-start gap-5">
                    <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-base font-semibold text-foreground">{c.name}</p>
                      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        {c.shortDescription}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="hidden h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary sm:block" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Company card */}
        <section className="border-b border-border bg-secondary/30">
          <div className="container py-16 md:py-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                  Company
                </p>
                <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                  Get in touch with Q &amp; Q
                </h2>
                <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                  Send your application, country, and required standards in your inquiry. We respond directly with
                  technical details and supply availability.
                </p>
                <div className="mt-6">
                  <Button asChild>
                    <Link href="/contact">
                      Contact Us
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-7">
                <Card className="border-border/80 bg-background">
                  <CardContent className="grid gap-5 p-7 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Company
                      </p>
                      <p className="mt-1 text-sm font-semibold text-foreground">{company.name}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Email
                      </p>
                      <a
                        href={`mailto:${company.email}`}
                        className="mt-1 block text-sm font-semibold text-foreground hover:text-primary"
                      >
                        {company.email}
                      </a>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Address
                      </p>
                      <p className="mt-1 text-sm text-foreground">
                        {company.address.street}, {company.address.district},
                        <br />
                        {company.address.city}, {company.address.country}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        LinkedIn
                      </p>
                      <a
                        href={company.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 block break-all text-sm font-semibold text-foreground hover:text-primary"
                      >
                        Q &amp; Q on LinkedIn
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <CtaBlock showDownload={false} />
      </main>
      <SiteFooter />
    </div>
  )
}
