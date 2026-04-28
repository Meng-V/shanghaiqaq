import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { PageHero } from "@/components/page-hero"
import { CtaBlock } from "@/components/cta-block"
import { ProductCard } from "@/components/product-card"
import type { Category, Subcategory } from "@/lib/data/site"

interface SubcategoryListViewProps {
  category: Category
  sub: Subcategory
  detailedCards?: boolean
}

export function SubcategoryListView({ category, sub, detailedCards = false }: SubcategoryListViewProps) {
  // Build a quick technical accordion from any product specs/standards/features.
  const techItems = sub.products
    .filter((p) => p.standards?.length || p.specs?.length || p.features?.length)
    .slice(0, 6)

  return (
    <>
      <PageHero
        eyebrow={category.navLabel}
        title={sub.name}
        subtitle={sub.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: category.name, href: `/${category.slug}` },
          { label: sub.name },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={`/contact?interest=${encodeURIComponent(category.name)}`}>
              Request Information
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={`/${category.slug}`}>Back to {category.navLabel}</Link>
          </Button>
        </div>
      </PageHero>

      {/* Product grid */}
      <section className="border-b border-border bg-background">
        <div className="container py-16 md:py-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                Products
              </p>
              <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                {sub.products.length} product{sub.products.length === 1 ? "" : "s"} in {sub.name}
              </h2>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sub.products.map((p, i) => (
              <ProductCard key={`${p.slug}-${i}`} product={p} index={i + 1} detailed={detailedCards} />
            ))}
          </div>
        </div>
      </section>

      {/* Technical accordion */}
      {techItems.length > 0 && (
        <section className="border-b border-border bg-secondary/30">
          <div className="container py-16 md:py-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                  Technical Details
                </p>
                <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                  Standards, specifications, and features by product
                </h2>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
                  Reference specifications listed below. Full datasheets are available on request — use the
                  &ldquo;Request Information&rdquo; button on each product card.
                </p>
              </div>
              <div className="lg:col-span-7">
                <Accordion type="single" collapsible className="rounded-lg border border-border bg-background">
                  {techItems.map((p, i) => (
                    <AccordionItem
                      key={`${p.slug}-${i}`}
                      value={`item-${i}`}
                      className="border-b border-border last:border-b-0"
                    >
                      <AccordionTrigger className="px-5">{p.name}</AccordionTrigger>
                      <AccordionContent className="px-5 pb-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                          {p.standards && p.standards.length > 0 && (
                            <div>
                              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                Standards
                              </p>
                              <ul className="mt-2 flex flex-wrap gap-1.5">
                                {p.standards.map((s) => (
                                  <li
                                    key={s}
                                    className="rounded-md bg-accent/15 px-2 py-1 text-[11px] font-medium text-accent-foreground"
                                  >
                                    {s}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {p.materials && p.materials.length > 0 && (
                            <div>
                              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                Suitable Materials
                              </p>
                              <ul className="mt-2 flex flex-wrap gap-1.5">
                                {p.materials.map((m) => (
                                  <li
                                    key={m}
                                    className="rounded-md border border-border bg-secondary/40 px-2 py-1 text-[11px] font-medium text-foreground"
                                  >
                                    {m}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        {p.specs && p.specs.length > 0 && (
                          <div className="mt-5">
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                              Specifications
                            </p>
                            <ul className="mt-2 flex flex-col gap-1.5 text-sm text-foreground">
                              {p.specs.map((s) => (
                                <li key={s} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                                  <span>{s}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {p.features && p.features.length > 0 && (
                          <div className="mt-5">
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                              Features
                            </p>
                            <ul className="mt-2 flex flex-col gap-1.5 text-sm text-foreground">
                              {p.features.map((f) => (
                                <li key={f} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                                  <span>{f}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>
      )}

      <CtaBlock />
    </>
  )
}
