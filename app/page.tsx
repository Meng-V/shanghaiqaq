import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HeroSection } from "@/components/hero-section"
import { HomeAbout } from "@/components/home-about"
import { HomeProductFamilies } from "@/components/home-product-families"
import { HomeWhy } from "@/components/home-why"
import { CtaBlock } from "@/components/cta-block"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <HomeAbout />
        <HomeProductFamilies />
        <HomeWhy />
        <CtaBlock />
      </main>
      <SiteFooter />
    </div>
  )
}
