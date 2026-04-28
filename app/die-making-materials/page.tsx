import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CategoryOverview } from "@/components/category-overview"
import { getCategory } from "@/lib/data/site"

const SLUG = "die-making-materials"

export const metadata: Metadata = {
  title: "Die Making Materials | Q & Q",
  description:
    "Rotary dies and die-making consumables for label, packaging, and converting applications.",
}

export default function DieMakingPage() {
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
