import Link from "next/link"
import Image from "next/image"
import { ArrowRight, FileText, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { PageHero } from "@/components/page-hero"
import { CtaBlock } from "@/components/cta-block"
import type { Category, Subcategory, Product } from "@/lib/data/site"

interface ProductDetailViewProps {
  category: Category
  sub: Subcategory
  product: Product
}

export function ProductDetailView({ category, sub, product }: ProductDetailViewProps) {
  const image =
    sub.image ||
    product.image ||
    `/placeholder.svg?height=600&width=800&query=${encodeURIComponent(product.name)}`

  // Sibling products in this category, excluding the current one.
  const siblings = category.subcategories
    .filter((s) => s.slug !== sub.slug)
    .slice(0, 4)

  return (
    <>
      <PageHero
        eyebrow={category.navLabel}
        title={product.name}
        subtitle={product.shortDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: category.name, href: `/${category.slug}` },
          { label: product.name },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={`/contact?interest=${encodeURIComponent(category.name)}&product=${encodeURIComponent(product.name)}`}>
              Ask About This Product
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={`/contact?interest=${encodeURIComponent(category.name)}&product=${encodeURIComponent(product.name)}`}>
              <FileText className="h-4 w-4" />
              Request Datasheet
            </Link>
          </Button>
        </div>
      </PageHero>

      {/* Detail body */}
      <section className="border-b border-border bg-background">
        <div className="container py-16 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-xl border border-border bg-secondary">
                <div className="aspect-[4/3] w-full">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={product.name}
                    width={1000}
                    height={750}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              {product.application && (
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Application
                  </p>
                  <p className="mt-2 text-base text-foreground">{product.application}</p>
                </div>
              )}

              {product.materials && product.materials.length > 0 && (
                <div className="mt-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Suitable Materials
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {product.materials.map((m) => (
                      <Badge key={m} variant="secondary" className="text-[11px]">
                        {m}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {product.standards && product.standards.length > 0 && (
                <div className="mt-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Standards
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {product.standards.map((s) => (
                      <Badge key={s} variant="accent" className="text-[11px]">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {product.specs && product.specs.length > 0 && (
                <div className="mt-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Specifications
                  </p>
                  <ul className="mt-2 flex flex-col gap-2 text-sm text-foreground">
                    {product.specs.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.features && product.features.length > 0 && (
                <div className="mt-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Key Features
                  </p>
                  <ul className="mt-2 flex flex-col gap-2 text-sm text-foreground">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Card className="mt-8 border-border/80 bg-secondary/30">
                <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary ring-1 ring-primary/15">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Need a quote or a full datasheet?
                      </p>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        Send us your application details and we&apos;ll respond with full technical information.
                      </p>
                    </div>
                  </div>
                  <Button asChild size="sm">
                    <Link href={`/contact?interest=${encodeURIComponent(category.name)}&product=${encodeURIComponent(product.name)}`}>
                      Contact Us
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {siblings.length > 0 && (
        <section className="border-b border-border bg-secondary/30">
          <div className="container py-16 md:py-20">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                Related in {category.navLabel}
              </p>
              <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
                Explore other products in this family
              </h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {siblings.map((s) => (
                <Link
                  key={s.slug}
                  href={`/${category.slug}/${s.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-border bg-background p-5 transition-colors hover:border-primary/40 hover:bg-background"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {category.navLabel}
                  </p>
                  <p className="mt-2 text-base font-semibold leading-tight text-foreground">{s.name}</p>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  <div className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-medium text-primary transition-colors group-hover:gap-2">
                    View
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBlock />
    </>
  )
}
