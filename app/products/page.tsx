import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Star } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHero } from "@/components/page-hero"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { productCategories, productComparison } from "@/lib/data/products"

export const metadata: Metadata = {
  title: "Products | Shanghai Q & Q",
  description:
    "Q & Q supplies testing instruments, AI inspection systems, consumables, PE-coated paper, and die-making materials for packaging and paper industry applications.",
}

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Product Catalogue"
          title="Products for Packaging, Paper, Printing, and Quality Control"
          subtitle="Q & Q supplies testing instruments, AI inspection systems, consumables, PE-coated paper, and die-making materials for packaging and paper industry applications."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Products" },
          ]}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/products/testing-equipment">
                View Testing Equipment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#contact">Request Information</Link>
            </Button>
          </div>
        </PageHero>

        {/* Category cards */}
        <section className="border-b border-border bg-background">
          <div className="container py-16 md:py-20">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                  Major Product Categories
                </p>
                <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                  Five product lines covering paper, packaging, and inspection
                </h2>
              </div>
              <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
                Each line is supplied with technical product selection support, standards-oriented matching, and
                long-term supply communication.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {productCategories.map((cat) => (
                <Card
                  key={cat.id}
                  className="group flex h-full flex-col overflow-hidden border-border/80 bg-background transition-all hover:border-primary/40 hover:shadow-md"
                >
                  <div className="relative">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-secondary">
                      <Image
                        src={cat.image || "/placeholder.svg"}
                        alt={`${cat.name} — Q & Q product category`}
                        width={800}
                        height={500}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    {cat.featured && (
                      <Badge
                        variant="accent"
                        className="absolute left-3 top-3 gap-1.5 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
                      >
                        <Star className="h-3 w-3 fill-current" />
                        Featured Product Line
                      </Badge>
                    )}
                  </div>

                  <CardContent className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">{cat.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cat.description}</p>

                    <div className="mt-5">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Example Products
                      </p>
                      <ul className="mt-2 flex flex-col gap-1.5">
                        {cat.examples.slice(0, 6).map((ex) => (
                          <li
                            key={ex}
                            className="flex items-start gap-2 text-sm leading-relaxed text-foreground"
                          >
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            {ex}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                      {cat.href ? (
                        <Button asChild variant="default" size="sm">
                          <Link href={cat.href}>
                            View Details
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      ) : (
                        <Button asChild variant="outline" size="sm">
                          <Link href="/#contact">
                            Inquire
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Product Lines at a Glance */}
        <section className="border-b border-border bg-secondary/30">
          <div className="container py-16 md:py-20">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                Comparison
              </p>
              <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                Product Lines at a Glance
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                Quick reference for typical users, application areas, and example products across all five Q &amp; Q
                product lines.
              </p>
            </div>

            {/* Desktop table */}
            <div className="mt-10 hidden overflow-hidden rounded-lg border border-border bg-background lg:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-primary text-primary-foreground">
                  <tr>
                    <th className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider">
                      Product Line
                    </th>
                    <th className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider">
                      Typical Users
                    </th>
                    <th className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider">
                      Application
                    </th>
                    <th className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider">
                      Example Products
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {productComparison.map((row, i) => (
                    <tr
                      key={row.productLine}
                      className={i % 2 === 0 ? "bg-background" : "bg-secondary/50"}
                    >
                      <td className="border-t border-border px-5 py-4 align-top font-semibold text-foreground">
                        {row.productLine}
                      </td>
                      <td className="border-t border-border px-5 py-4 align-top text-muted-foreground">
                        {row.typicalUsers}
                      </td>
                      <td className="border-t border-border px-5 py-4 align-top text-muted-foreground">
                        {row.application}
                      </td>
                      <td className="border-t border-border px-5 py-4 align-top text-muted-foreground">
                        {row.exampleProducts}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile/tablet card grid */}
            <div className="mt-10 grid gap-4 lg:hidden">
              {productComparison.map((row) => (
                <Card key={row.productLine} className="border-border/80 bg-background">
                  <CardContent className="p-5">
                    <h3 className="text-base font-semibold tracking-tight text-foreground">
                      {row.productLine}
                    </h3>
                    <dl className="mt-3 grid gap-2 text-sm">
                      <div>
                        <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Typical Users
                        </dt>
                        <dd className="mt-0.5 text-foreground">{row.typicalUsers}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Application
                        </dt>
                        <dd className="mt-0.5 text-foreground">{row.application}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Example Products
                        </dt>
                        <dd className="mt-0.5 text-foreground">{row.exampleProducts}</dd>
                      </div>
                    </dl>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-b border-border bg-primary text-primary-foreground">
          <div className="container py-14 md:py-16">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  Need help choosing the right product?
                </h2>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                  Tell us about your material, application, and standards — we&apos;ll match the right instrument or
                  supply line for your operation.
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
