"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, FlaskConical, FileDown, MessageSquare } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"
import {
  testingFilters,
  testingProducts,
  testingSubcategories,
  type TestingFilter,
  type TestingProduct,
} from "@/lib/data/testing-equipment"

function ProductCard({ product, index }: { product: TestingProduct; index: number }) {
  const subcategoryLabel =
    testingSubcategories.find((s) => s.id === product.subcategory)?.title ??
    product.subcategory

  return (
    <Card
      id={product.id}
      className="group flex h-full flex-col overflow-hidden border-border/80 bg-background scroll-mt-32"
    >
      <div className="grid gap-0 md:grid-cols-12">
        <div className="md:col-span-4 lg:col-span-3">
          <div className="aspect-[4/3] w-full overflow-hidden bg-secondary md:h-full">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={`${product.name} product photograph`}
              width={600}
              height={500}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <CardContent className="flex flex-1 flex-col p-6 md:col-span-8 md:p-7 lg:col-span-9">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {String(index).padStart(2, "0")}
            </span>
            <Badge variant="secondary" className="font-mono text-[10px] uppercase tracking-wider">
              {subcategoryLabel}
            </Badge>
            {product.tags.includes("sample") && (
              <Badge variant="accent" className="font-mono text-[10px] uppercase tracking-wider">
                Sample Preparation
              </Badge>
            )}
          </div>

          <h3 className="mt-3 text-balance text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
            {product.name}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {product.application}
          </p>

          {product.suitableFor && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Suitable for: </span>
              {product.suitableFor}
            </p>
          )}

          <div className="mt-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Standards
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {product.standards.map((std) => (
                <Badge key={std} variant="outline" className="font-mono text-[11px] font-medium">
                  {std}
                </Badge>
              ))}
            </div>
          </div>

          <Accordion type="multiple" className="mt-5">
            <AccordionItem value="specs">
              <AccordionTrigger className="text-sm font-semibold text-foreground">
                Key Specifications
              </AccordionTrigger>
              <AccordionContent>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {product.keySpecs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            {product.testFunctions && product.testFunctions.length > 0 && (
              <AccordionItem value="functions">
                <AccordionTrigger className="text-sm font-semibold text-foreground">
                  Test Functions
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {product.testFunctions.map((fn) => (
                      <li
                        key={fn}
                        className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{fn}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            )}

            {product.modelExamples && product.modelExamples.length > 0 && (
              <AccordionItem value="models">
                <AccordionTrigger className="text-sm font-semibold text-foreground">
                  Available Models
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-wrap gap-2">
                    {product.modelExamples.map((m) => (
                      <Badge key={m} variant="muted" className="font-mono text-xs">
                        {m}
                      </Badge>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            )}

            {product.optionalAccessories && product.optionalAccessories.length > 0 && (
              <AccordionItem value="accessories">
                <AccordionTrigger className="text-sm font-semibold text-foreground">
                  Optional Accessories
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="flex flex-col gap-2">
                    {product.optionalAccessories.map((a) => (
                      <li
                        key={a}
                        className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            )}
          </Accordion>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Button asChild size="sm">
              <Link href="/#contact">
                <FileDown className="h-4 w-4" />
                Request Datasheet
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href="/#contact">
                <MessageSquare className="h-4 w-4" />
                Ask About This Product
              </Link>
            </Button>
          </div>
        </CardContent>
      </div>
    </Card>
  )
}

export function TestingEquipmentView() {
  const [active, setActive] = useState<TestingFilter>("all")

  const filteredProducts = useMemo(() => {
    if (active === "all") return testingProducts
    return testingProducts.filter((p) => p.tags.includes(active))
  }, [active])

  // Build groups ordered by subcategory list
  const grouped = useMemo(() => {
    return testingSubcategories.map((sub) => ({
      ...sub,
      products: filteredProducts.filter((p) => p.subcategory === sub.id),
    }))
  }, [filteredProducts])

  // For "sample" filter, group accessories under their parent subcategory still works
  const visibleGroups = grouped.filter((g) => g.products.length > 0)

  return (
    <>
      {/* Filter tabs */}
      <section
        aria-label="Testing equipment categories"
        className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75 md:top-20"
      >
        <div className="container py-3">
          <div
            className="flex gap-2 overflow-x-auto py-1"
            role="tablist"
            aria-label="Filter testing equipment"
          >
            {testingFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active === f.id}
                onClick={() => setActive(f.id)}
                className={cn(
                  "shrink-0 rounded-md border px-3.5 py-2 text-sm font-medium transition-colors",
                  active === f.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {f.label}
                <span
                  className={cn(
                    "ml-2 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold",
                    active === f.id
                      ? "bg-primary-foreground/15 text-primary-foreground"
                      : "bg-secondary text-muted-foreground",
                  )}
                >
                  {f.id === "all"
                    ? testingProducts.length
                    : testingProducts.filter((p) => p.tags.includes(f.id)).length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Body with sticky sidebar on desktop */}
      <section className="border-b border-border bg-secondary/20">
        <div className="container grid gap-10 py-12 lg:grid-cols-12 lg:py-16">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-44">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                On This Page
              </p>
              <nav className="mt-4 flex flex-col gap-1.5 border-l border-border pl-4">
                {visibleGroups.map((g) => (
                  <a
                    key={g.id}
                    href={`#section-${g.id}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {g.title}
                  </a>
                ))}
              </nav>

              <div className="mt-8 rounded-lg border border-border bg-background p-5">
                <FlaskConical className="h-5 w-5 text-primary" />
                <p className="mt-3 text-sm font-semibold text-foreground">
                  Need help choosing?
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Share your material type, target standards, and sample size — we&apos;ll suggest the right
                  instrument.
                </p>
                <Button asChild size="sm" className="mt-4 w-full">
                  <Link href="/#contact">
                    Talk to Q &amp; Q
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border bg-background p-10 text-center">
                <p className="text-sm text-muted-foreground">
                  No products in this category yet.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-12">
                {visibleGroups.map((group, gi) => (
                  <div
                    key={group.id}
                    id={`section-${group.id}`}
                    className="scroll-mt-44"
                  >
                    <div className="mb-5 flex flex-col gap-1">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
                        Subcategory {String(gi + 1).padStart(2, "0")}
                      </p>
                      <h2 className="text-balance text-xl font-semibold leading-tight tracking-tight text-foreground sm:text-2xl">
                        {group.title}
                      </h2>
                      <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                        {group.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-5">
                      {group.products.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          index={
                            testingProducts.findIndex((tp) => tp.id === product.id) + 1
                          }
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
