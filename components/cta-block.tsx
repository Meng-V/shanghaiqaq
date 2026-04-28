import Link from "next/link"
import { ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CtaBlockProps {
  title?: string
  subtitle?: string
  primaryHref?: string
  primaryLabel?: string
  secondaryHref?: string
  secondaryLabel?: string
  showDownload?: boolean
}

export function CtaBlock({
  title = "Need product information or technical specifications?",
  subtitle = "Our team responds with technical details, standards information, and supply availability.",
  primaryHref = "/contact",
  primaryLabel = "Request Information",
  secondaryHref = "/contact",
  secondaryLabel = "Download Catalogue",
  showDownload = true,
}: CtaBlockProps) {
  return (
    <section className="border-t border-border bg-primary text-primary-foreground">
      <div className="container py-16 md:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Get in Touch
            </p>
            <h2 className="mt-3 text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-primary-foreground/80">
                {subtitle}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <Button asChild size="lg" variant="accent">
              <Link href={primaryHref}>
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            {showDownload && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Link href={secondaryHref}>
                  <Download className="h-4 w-4" />
                  {secondaryLabel}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
