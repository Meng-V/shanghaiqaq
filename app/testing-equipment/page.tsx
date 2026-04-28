import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CategoryOverview } from "@/components/category-overview"
import { getCategory } from "@/lib/data/site"

const SLUG = "testing-equipment"

export const metadata: Metadata = {
  title: "Testing Equipment | Q & Q",
  description:
    "Testing instruments for paper, paperboard, corrugated, and packaging quality control. Compliant with GB/T, ISO, TAPPI, ASTM standards.",
}

export default function TestingEquipmentPage() {
  const category = getCategory(SLUG)
  if (!category) notFound()
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <CategoryOverview category={category} />
      </main>
      <SiteFooter />
    </div>
  )
}
