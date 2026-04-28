import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { categories } from "@/lib/data/site"

export function HomeProductFamilies() {
  return (
    <section id="product-lines" className="border-b border-border bg-background">
      <div className="container py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
              Product Lines
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Five product families for the packaging and paper industries
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Browse each category for full product lists, applications, and standards. Detailed specifications live
              on the dedicated category pages.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <Card
              key={cat.slug}
              className={`group flex h-full flex-col overflow-hidden border-border/80 bg-background transition-all hover:border-primary/40 hover:shadow-md ${
                i === 0 ? "lg:col-span-2 lg:row-span-1" : ""
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
                <Image
                  src={cat.image || "/placeholder.svg"}
                  alt={cat.name}
                  width={1200}
                  height={750}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-md bg-background/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-foreground shadow-sm backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  {String(i + 1).padStart(2, "0")} · Family
                </div>
              </div>

              <CardContent className="flex flex-1 flex-col gap-5 p-6">
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-foreground">{cat.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cat.shortDescription}</p>
                </div>

                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Example Products
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {cat.examples.slice(0, 5).map((p) => (
                      <li
                        key={p}
                        className="rounded-md border border-border bg-secondary/40 px-2 py-1 text-[11px] font-medium text-foreground"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                  <Button asChild size="sm">
                    <Link href={`/${cat.slug}`}>
                      View {cat.navLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {cat.subcategories.length}{" "}
                    {cat.subcategories.length === 1 ? "subcategory" : "subcategories"}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
