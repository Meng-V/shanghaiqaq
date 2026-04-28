import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PageHero } from "@/components/page-hero"
import { CtaBlock } from "@/components/cta-block"
import { ProductCard } from "@/components/product-card"
import type { Category } from "@/lib/data/site"
import { categories } from "@/lib/data/site"

interface CategoryOverviewProps {
  category: Category
}

export function CategoryOverview({ category }: CategoryOverviewProps) {
  const related = categories.filter((c) => c.slug !== category.slug).slice(0, 3)

  // For categories where every subcategory IS a product page, show a flat product grid.
  const allProductLayout = category.subcategories.every((s) => s.layout === "product")

  return (
    <>
      <PageHero
        eyebrow={category.navLabel}
        title={category.name}
        subtitle={category.shortDescription}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: category.name }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={`/contact?interest=${encodeURIComponent(category.name)}`}>
              Request Information
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </PageHero>

      {/* Intro + image */}
      <section className="border-b border-border bg-background">
        <div className="container py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                Category Overview
              </p>
              <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                {category.shortDescription}
              </h2>
              <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                {category.longDescription}
              </p>
              <div className="mt-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Example Products
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {category.examples.map((p) => (
                    <Badge key={p} variant="secondary" className="text-[11px]">
                      {p}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-xl border border-border bg-secondary">
                <div className="aspect-[4/3] w-full">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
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

      {/* Subcategories OR flat product grid */}
      <section className="border-b border-border bg-secondary/30">
        <div className="container py-16 md:py-20">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
              {allProductLayout ? "Products" : "Subcategories"}
            </p>
            <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
              {allProductLayout
                ? `Browse ${category.name.toLowerCase()}`
                : `Explore ${category.name.toLowerCase()} subcategories`}
            </h2>
          </div>

          {allProductLayout ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {category.subcategories.map((sub) => (
                <ProductCard
                  key={sub.slug}
                  product={{ ...sub.products[0], image: sub.image || sub.products[0]?.image }}
                  href={`/${category.slug}/${sub.slug}`}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {category.subcategories.map((sub) => (
                <Card
                  key={sub.slug}
                  className="group flex h-full flex-col overflow-hidden border-border/80 bg-background transition-all hover:border-primary/40 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
                    <Image
                      src={sub.image || "/placeholder.svg"}
                      alt={sub.name}
                      width={1000}
                      height={625}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <CardContent className="flex flex-1 flex-col gap-4 p-6">
                    <div>
                      <h3 className="text-lg font-semibold leading-snug text-foreground">{sub.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{sub.description}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Includes
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {sub.products.slice(0, 5).map((p) => (
                          <li
                            key={p.slug}
                            className="rounded-md border border-border bg-secondary/40 px-2 py-1 text-[11px] font-medium text-foreground"
                          >
                            {p.name}
                          </li>
                        ))}
                        {sub.products.length > 5 && (
                          <li className="rounded-md bg-secondary/40 px-2 py-1 text-[11px] font-medium text-muted-foreground">
                            +{sub.products.length - 5} more
                          </li>
                        )}
                      </ul>
                    </div>
                    <div className="mt-auto pt-2">
                      <Button asChild size="sm">
                        <Link href={`/${category.slug}/${sub.slug}`}>
                          View {sub.name}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related */}
      <section className="border-b border-border bg-background">
        <div className="container py-16 md:py-20">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
              Other Product Lines
            </p>
            <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
              Explore the rest of our catalogue
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                className="group flex items-center justify-between rounded-lg border border-border bg-background p-5 transition-colors hover:border-primary/40 hover:bg-secondary/40"
              >
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Product Family
                  </p>
                  <p className="mt-1 text-base font-semibold text-foreground">{c.name}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  )
}
