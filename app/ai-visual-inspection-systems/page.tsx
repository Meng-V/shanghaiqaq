import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CategoryOverview } from "@/components/category-overview"
import { getCategory } from "@/lib/data/site"

const SLUG = "ai-visual-inspection-systems"

export const metadata: Metadata = {
  title: "AI Visual Inspection Systems | Q & Q",
  description:
    "AI-powered visual inspection for packaging and printing — board sheet counting, plate verification, pouch seal and cap inspection.",
}

export default function AiInspectionPage() {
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
