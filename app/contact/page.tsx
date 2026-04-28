import type { Metadata } from "next"
import { Mail, Linkedin, MapPin, Building2 } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHero } from "@/components/page-hero"
import { Card, CardContent } from "@/components/ui/card"
import { InquiryForm } from "@/components/inquiry-form"
import { company } from "@/lib/data/site"

export const metadata: Metadata = {
  title: "Contact | Q & Q",
  description:
    "Send an inquiry to Shanghai Q & Q Business Consulting Co. Ltd. Request a datasheet, ask a technical question, or discuss supply.",
}

interface ContactPageProps {
  searchParams: Promise<{ interest?: string; product?: string }>
}

const contactCards = [
  {
    icon: Building2,
    label: "Company",
    value: company.name,
  },
  {
    icon: Mail,
    label: "Email",
    value: company.email,
    href: `mailto:${company.email}`,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Q & Q on LinkedIn",
    href: company.linkedin,
  },
  {
    icon: MapPin,
    label: "Address",
    value: `${company.address.street}, ${company.address.district}, ${company.address.city}, ${company.address.country}`,
  },
]

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const sp = await searchParams
  const defaultInterest = sp.interest
  const defaultProduct = sp.product

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          eyebrow="Contact"
          title="Send an inquiry, request a datasheet, or schedule a technical discussion"
          subtitle="Tell us which products or applications you're interested in. We respond directly with technical details, standards information, and supply availability."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />

        <section className="border-b border-border bg-background">
          <div className="container py-16 md:py-20">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Card className="h-full border-border/80 bg-secondary/30">
                  <CardContent className="flex h-full flex-col gap-6 p-7 sm:p-8">
                    <h2 className="text-lg font-semibold text-foreground">Contact Details</h2>
                    <div className="flex flex-col gap-5">
                      {contactCards.map((c) => {
                        const Icon = c.icon
                        const inner = (
                          <>
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/5 text-primary ring-1 ring-primary/10">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                {c.label}
                              </p>
                              <p className="mt-0.5 break-words text-sm font-semibold text-foreground">{c.value}</p>
                            </div>
                          </>
                        )
                        return c.href ? (
                          <a
                            key={c.label}
                            href={c.href}
                            target={c.href.startsWith("http") ? "_blank" : undefined}
                            rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                            className="-m-1 flex items-start gap-4 rounded-md p-1 transition-colors hover:bg-background"
                          >
                            {inner}
                          </a>
                        ) : (
                          <div key={c.label} className="flex items-start gap-4">
                            {inner}
                          </div>
                        )
                      })}
                    </div>

                    <div className="mt-auto rounded-md border border-dashed border-border bg-background p-4">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        Q &amp; Q supplies internationally. Tell us your country, application, and required
                        standards in your inquiry for the fastest response.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-7">
                <Card className="border-border/80 bg-background">
                  <CardContent className="p-7 sm:p-8">
                    <h2 className="text-lg font-semibold text-foreground">Inquiry Form</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Static prototype — final implementation will connect to email or a form service.
                    </p>
                    <div className="mt-6">
                      <InquiryForm defaultInterest={defaultInterest} defaultProduct={defaultProduct} />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
