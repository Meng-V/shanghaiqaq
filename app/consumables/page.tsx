import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CategoryOverview } from "@/components/category-overview"
import { getCategory } from "@/lib/data/site"
import { notFound } from "next/navigation"

const SLUG = "consumables"

export const metadata: Metadata = {
  title: "Consumables | Q & Q",
  description:
    "Die-cutting consumables: creasing matrix, ejection rubber, and patching materials for paperboard and corrugated converting.",
}

export default function ConsumablesPage() {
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
