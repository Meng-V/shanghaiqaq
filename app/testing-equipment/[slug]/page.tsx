import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SubcategoryListView } from "@/components/subcategory-list-view"
import { ProductDetailView } from "@/components/product-detail-view"
import { getCategory, getSubcategory } from "@/lib/data/site"

const CATEGORY = "testing-equipment"

export function generateStaticParams() {
  const cat = getCategory(CATEGORY)
  return cat?.subcategories.map((s) => ({ slug: s.slug })) ?? []
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const data = getSubcategory(CATEGORY, slug)
  if (!data) return {}
  return {
    title: `${data.sub.name} | Testing Equipment | Q & Q`,
    description: data.sub.description,
  }
}

export default async function TestingSubPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const data = getSubcategory(CATEGORY, slug)
  if (!data) notFound()
  const { category, sub } = data

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        {sub.layout === "product" ? (
          <ProductDetailView category={category} sub={sub} product={sub.products[0]} />
        ) : (
          <SubcategoryListView category={category} sub={sub} detailedCards />
        )}
      </main>
      <SiteFooter />
    </div>
  )
}
