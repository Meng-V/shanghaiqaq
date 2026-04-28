"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, FlaskConical, ScanSearch, Package, Layers, Scissors, Star } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type Category = {
  id: string
  label: string
  icon: typeof FlaskConical
  featured?: boolean
  description: string
  image: string
  items: { name: string; note?: string }[]
}

const categories: Category[] = [
  {
    id: "testing-equipment",
    label: "Testing Equipment",
    icon: FlaskConical,
    featured: true,
    description:
      "Paper, board, corrugated cardboard, printing, and packaging testing instruments for laboratory and quality-control use.",
    image: "/images/instrument-tensile.jpg",
    items: [
      { name: "Fully Automatic Corrugated Cardboard Bursting Strength Tester" },
      { name: "PN-CSTF Crease Stiffness Tester" },
      { name: "Corrugated Box Compression and Stacking Strength Tester" },
      { name: "Water Absorption Tester for Paper and Board (Cobb Method)" },
      { name: "Tensile Tester for Paper and Board – Vertical Tensile" },
      { name: "Tensile Tester for Paper and Board – Horizontal Tensile" },
      { name: "Static Bending Stiffness Tester" },
      { name: "Paper & Board Folding Endurance Tester" },
      { name: "Liquid Ink Adhesion Fastness Tester" },
      { name: "Halogen Moisture Tester" },
      { name: "Thickness Tester for Plastics and Paper" },
      { name: "Grammage Tester" },
      { name: "Paper and Board Color Tester" },
      { name: "Fully Automatic Smoothness Tester" },
    ],
  },
  {
    id: "ai-inspection",
    label: "AI Visual Inspection",
    icon: ScanSearch,
    description:
      "Inspection and detection systems for production quality control, defect recognition, and process improvement.",
    image: "/images/ai-inspection.jpg",
    items: [
      { name: "AI Defect Inspection" },
      { name: "Production Line Visual Inspection" },
      { name: "Quality Data Support" },
      { name: "Custom Inspection Solutions" },
    ],
  },
  {
    id: "consumables",
    label: "Consumables",
    icon: Package,
    description:
      "Consumable products and supporting materials for packaging, printing, paper, and quality-control workflows.",
    image: "/images/consumables.jpg",
    items: [
      { name: "Testing Consumables" },
      { name: "Packaging Consumables" },
      { name: "Printing-Related Consumables" },
      { name: "Sample Preparation Materials" },
    ],
  },
  {
    id: "pe-paper",
    label: "PE-Coated Paper",
    icon: Layers,
    description:
      "PE-coated paper and related paper-based materials for packaging and industrial use.",
    image: "/images/pe-coated-paper.jpg",
    items: [
      { name: "Single-Side PE-Coated Paper" },
      { name: "Double-Side PE-Coated Paper" },
      { name: "Food Packaging Paper" },
      { name: "Custom Paper Material Supply" },
    ],
  },
  {
    id: "die-making",
    label: "Die Making Materials",
    icon: Scissors,
    description:
      "Materials and tools for die making, cutting, packaging production, and converting applications.",
    image: "/images/die-making.jpg",
    items: [
      { name: "Die Board Materials" },
      { name: "Cutting Rules" },
      { name: "Creasing Rules" },
      { name: "Supporting Die-Making Supplies" },
    ],
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="border-b border-border bg-background">
      <div className="container py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
            Product Categories
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Five product lines covering paper, packaging, and inspection
          </h2>
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            From laboratory testing instruments to production-line inspection systems and supply materials — explore
            the complete Q &amp; Q product portfolio.
          </p>
        </div>

        <Tabs defaultValue={categories[0].id} className="mt-12 w-full">
          <TabsList className="mx-auto flex w-full max-w-5xl flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <TabsTrigger key={cat.id} value={cat.id} className="gap-2">
                <cat.icon className="h-4 w-4" />
                {cat.label}
                {cat.featured && (
                  <span className="ml-1 rounded-sm bg-accent px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-accent-foreground">
                    Featured
                  </span>
                )}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id}>
              <Card className="overflow-hidden border-border/80">
                <div className="grid gap-0 lg:grid-cols-12">
                  <div className="relative lg:col-span-5">
                    <div className="aspect-[4/3] w-full lg:h-full">
                      <Image
                        src={cat.image || "/placeholder.svg"}
                        alt={`${cat.label} — Q & Q product category`}
                        width={900}
                        height={700}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {cat.featured && (
                      <Badge variant="accent" className="absolute left-4 top-4 gap-1.5 px-2.5 py-1">
                        <Star className="h-3 w-3 fill-current" />
                        Featured Category
                      </Badge>
                    )}
                  </div>

                  <CardContent className="flex flex-col p-7 sm:p-10 lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/5 text-primary ring-1 ring-primary/10">
                        <cat.icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-2xl font-semibold tracking-tight text-foreground">{cat.label}</h3>
                    </div>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">{cat.description}</p>

                    <div className="mt-6">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Product Examples
                      </p>
                      <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                        {cat.items.map((item) => (
                          <li
                            key={item.name}
                            className="flex items-start gap-2 text-sm leading-relaxed text-foreground"
                          >
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            {item.name}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      {cat.id === "testing-equipment" ? (
                        <>
                          <Button asChild>
                            <Link href="/products/testing-equipment">
                              View Testing Equipment
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button asChild variant="outline">
                            <Link href="/products">Browse All Products</Link>
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button asChild>
                            <Link href="/products">
                              View Details
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button asChild variant="outline">
                            <Link href="/#contact">Ask About This Category</Link>
                          </Button>
                        </>
                      )}
                    </div>
                  </CardContent>
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
