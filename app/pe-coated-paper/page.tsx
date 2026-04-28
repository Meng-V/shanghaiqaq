import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CategoryOverview } from "@/components/category-overview"
import { getCategory } from "@/lib/data/site"

const SLUG = "pe-coated-paper"

export const metadata: Metadata = {
  title: "PE-Coated Paper | Q & Q",
  description:
    "PE-coated kraft grades for food contact, premium packaging, cup base, and laminating applications.",
}

export default function PeCoatedPaperPage() {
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
