"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { navItems } from "@/lib/data/site"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [openSection, setOpenSection] = React.useState<string | null>(null)
  const pathname = usePathname()

  // Close mobile menu when route changes
  React.useEffect(() => {
    setMobileOpen(false)
    setOpenSection(null)
  }, [pathname])

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Q & Q home">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <span className="font-mono text-sm font-semibold tracking-tight">Q&amp;Q</span>
          </div>
          <div className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-semibold text-foreground">Shanghai Q &amp; Q</span>
            <span className="text-[11px] text-muted-foreground">Business Consulting Co. Ltd.</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {navItems.map((item) => {
              if (!item.children) {
                return (
                  <NavigationMenuItem key={item.href}>
                    <Link href={item.href} legacyBehavior passHref>
                      <NavigationMenuLink
                        className={cn(
                          navigationMenuTriggerStyle(),
                          isActive(item.href) && "bg-secondary text-foreground",
                        )}
                      >
                        {item.label}
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>
                )
              }
              return (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuTrigger
                    className={cn(isActive(item.href) && "bg-secondary text-foreground")}
                  >
                    {item.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[560px] p-2">
                      <div className="grid grid-cols-2 gap-1">
                        {item.children.map((child, i) => (
                          <NavigationMenuLink key={child.href} asChild>
                            <Link
                              href={child.href}
                              className={cn(
                                "group flex h-full select-none flex-col justify-start gap-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-secondary focus:bg-secondary",
                                i === 0 && "col-span-2 bg-primary/[0.03] hover:bg-primary/[0.06]",
                              )}
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold text-foreground">
                                  {child.label}
                                </span>
                                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                              </div>
                              {child.description && (
                                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                  {child.description}
                                </p>
                              )}
                            </Link>
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              )
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="/contact">
              Request Information
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="container py-4">
            <ul className="flex flex-col">
              {navItems.map((item) => {
                if (!item.children) {
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "block rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary",
                          isActive(item.href) && "bg-secondary",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                }
                const isOpen = openSection === item.href
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      onClick={() => setOpenSection((v) => (v === item.href ? null : item.href))}
                      aria-expanded={isOpen}
                      className={cn(
                        "flex w-full items-center justify-between rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary",
                        isActive(item.href) && "bg-secondary",
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-muted-foreground transition-transform",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>
                    {isOpen && (
                      <ul className="mb-1 ml-3 mt-1 flex flex-col border-l border-border pl-3">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>

            <div className="mt-4 border-t border-border pt-4">
              <Button asChild className="w-full">
                <Link href="/contact">
                  Request Information
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
