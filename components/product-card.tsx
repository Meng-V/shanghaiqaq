import Link from "next/link"
import Image from "next/image"
import { ArrowRight, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/data/site"

interface ProductCardProps {
  product: Product
  href?: string
  index?: number
  detailed?: boolean
}

export function ProductCard({ product, href, index, detailed = false }: ProductCardProps) {
  const image =
    product.image ||
    `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(product.name)}`

  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border/80 bg-background transition-all hover:border-primary/40 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
        <Image
          src={image || "/placeholder.svg"}
          alt={product.name}
          width={600}
          height={400}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        {typeof index === "number" && (
          <div className="absolute left-3 top-3 rounded-md bg-background/95 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-foreground shadow-sm backdrop-blur">
            {String(index).padStart(2, "0")}
          </div>
        )}
      </div>

      <CardContent className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="text-base font-semibold leading-snug text-foreground">{product.name}</h3>
          {product.shortDescription && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {product.shortDescription}
            </p>
          )}
        </div>

        {product.application && (
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Application
            </p>
            <p className="mt-1 text-sm text-foreground">{product.application}</p>
          </div>
        )}

        {detailed && product.materials && product.materials.length > 0 && (
          <div>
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
          <div>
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

        {detailed && product.features && product.features.length > 0 && (
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Key Features
            </p>
            <ul className="mt-2 flex flex-col gap-1.5">
              {product.features.slice(0, 4).map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-2 sm:flex-row">
          <Button asChild size="sm" className="flex-1">
            <Link href={`/contact?product=${encodeURIComponent(product.name)}`}>
              Request Information
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
          {href && (
            <Button asChild size="sm" variant="outline" className="flex-1">
              <Link href={href}>
                <FileText className="h-3.5 w-3.5" />
                View Details
              </Link>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
