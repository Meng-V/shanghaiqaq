import { Mail, MapPin, MessageCircle, User, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const contactInfo = [
  {
    icon: User,
    label: "Contact",
    value: "Tony Qu",
    sub: "Shanghai Q & Q Business Consulting Co. Ltd.",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp / WeChat",
    value: "+86 138 1143 1360",
    href: "https://wa.me/8613811431360",
  },
  {
    icon: Mail,
    label: "Email",
    value: "tonyqu@vip.sina.com",
    href: "mailto:tonyqu@vip.sina.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "No.98, Qiubai Road, Songjiang",
    sub: "Shanghai, China",
  },
]

const productInterests = [
  "Testing Equipment",
  "AI Visual Inspection Systems",
  "Consumables",
  "PE-Coated Paper",
  "Die Making Materials",
  "General Inquiry",
]

export function ContactSection() {
  return (
    <section id="contact" className="border-b border-border bg-secondary/30">
      <div className="container py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground/80">
            Contact
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Send an inquiry, request a datasheet, or schedule a technical discussion
          </h2>
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Tell us which products or applications you&apos;re interested in. We respond directly with technical
            details, standards information, and supply availability.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Card className="h-full border-border/80 bg-background">
              <CardContent className="flex h-full flex-col gap-6 p-7 sm:p-8">
                <h3 className="text-lg font-semibold text-foreground">Contact Details</h3>
                <div className="flex flex-col gap-5">
                  {contactInfo.map((c) => {
                    const Icon = c.icon
                    const content = (
                      <>
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/5 text-primary ring-1 ring-primary/10">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            {c.label}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-foreground">{c.value}</p>
                          {c.sub && <p className="text-sm text-muted-foreground">{c.sub}</p>}
                        </div>
                      </>
                    )
                    return c.href ? (
                      <a
                        key={c.label}
                        href={c.href}
                        className="flex items-start gap-4 rounded-md transition-colors hover:bg-secondary/50 -m-1 p-1"
                      >
                        {content}
                      </a>
                    ) : (
                      <div key={c.label} className="flex items-start gap-4">
                        {content}
                      </div>
                    )
                  })}
                </div>

                <div className="mt-auto rounded-md border border-dashed border-border bg-secondary/40 p-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Q &amp; Q supplies internationally. Tell us your country, application, and required standards in
                    your inquiry for the fastest response.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <Card className="border-border/80 bg-background">
              <CardContent className="p-7 sm:p-8">
                <form className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" name="name" placeholder="Your full name" required />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="company">Company</Label>
                      <Input id="company" name="company" placeholder="Company name" />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" name="email" placeholder="you@company.com" required />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="interest">Product Interest</Label>
                    <select
                      id="interest"
                      name="interest"
                      defaultValue=""
                      className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <option value="" disabled>
                        Select a product category
                      </option>
                      {productInterests.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Briefly describe your application, required standards, or specific instruments of interest."
                      rows={5}
                    />
                  </div>

                  <div className="flex flex-col-reverse items-start gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      This form is a static prototype. Final implementation can connect to email, Formspree, Resend,
                      or another form service.
                    </p>
                    <Button type="submit" size="lg" className="w-full sm:w-auto">
                      <Send className="h-4 w-4" />
                      Send Inquiry
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
