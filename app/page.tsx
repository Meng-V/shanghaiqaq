import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProductsSection } from "@/components/products-section"
import { FeaturedInstruments } from "@/components/featured-instruments"
import { CatalogueSection } from "@/components/catalogue-section"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <FeaturedInstruments />
        <CatalogueSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}
