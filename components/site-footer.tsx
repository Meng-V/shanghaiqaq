import Link from "next/link"
import { Mail, MessageCircle, MapPin } from "lucide-react"

const productLinks = [
  { label: "Testing Equipment", href: "/products/testing-equipment" },
  { label: "AI Visual Inspection Systems", href: "/products" },
  { label: "Consumables", href: "/products" },
  { label: "PE-Coated Paper", href: "/products" },
  { label: "Die Making Materials", href: "/products" },
]

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Products", href: "/products" },
  { label: "Testing Equipment", href: "/products/testing-equipment" },
  { label: "Services", href: "/services" },
  { label: "Catalogue", href: "/#catalogue" },
  { label: "Contact", href: "/#contact" },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center gap-3" aria-label="Q & Q home">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <span className="font-mono text-sm font-semibold tracking-tight">Q&amp;Q</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-base font-semibold">Shanghai Q &amp; Q</span>
                <span className="text-xs text-primary-foreground/70">Business Consulting Co. Ltd.</span>
              </div>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-primary-foreground/75">
              Practical industrial solutions for packaging, paper, printing, and quality-control applications —
              testing equipment, AI inspection systems, PE-coated paper, and die-making materials.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Product Categories
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {productLinks.map((p) => (
                <li key={p.label}>
                  <Link
                    href={p.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Navigate</p>
            <ul className="mt-5 flex flex-col gap-3">
              {navLinks.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Contact</p>
            <ul className="mt-5 flex flex-col gap-4 text-sm">
              <li>
                <a
                  href="mailto:tonyqu@vip.sina.com"
                  className="flex items-start gap-2 text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="break-all">tonyqu@vip.sina.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/8613811431360"
                  className="flex items-start gap-2 text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  +86 138 1143 1360
                </a>
              </li>
              <li className="flex items-start gap-2 text-primary-foreground/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  No.98, Qiubai Road,
                  <br />
                  Songjiang, Shanghai, China
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container flex flex-col items-start justify-between gap-3 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} Shanghai Q &amp; Q Business Consulting Co. Ltd. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-wider">Packaging · Paper · Inspection · Supply</p>
        </div>
      </div>
    </footer>
  )
}
