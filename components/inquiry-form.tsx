"use client"

import * as React from "react"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { productInterestOptions } from "@/lib/data/site"

interface InquiryFormProps {
  defaultInterest?: string
  defaultProduct?: string
  hint?: string
}

export function InquiryForm({ defaultInterest, defaultProduct, hint }: InquiryFormProps) {
  return (
    <form
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault()
      }}
    >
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" name="email" placeholder="you@company.com" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="country">Country</Label>
          <Input id="country" name="country" placeholder="Country / region" />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="interest">Product Interest</Label>
        <select
          id="interest"
          name="interest"
          defaultValue={defaultInterest ?? ""}
          className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="" disabled>
            Select a product category
          </option>
          {productInterestOptions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      {defaultProduct && (
        <div className="grid gap-2">
          <Label htmlFor="product">Specific Product</Label>
          <Input id="product" name="product" defaultValue={defaultProduct} readOnly />
        </div>
      )}

      <div className="grid gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Briefly describe your application, required standards, or specific products of interest."
          rows={5}
        />
      </div>

      <div className="flex flex-col-reverse items-start gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted-foreground">
          {hint ??
            "This form is a static prototype. Inquiries will be wired up to email or a form service in the production deployment."}
        </p>
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <Send className="h-4 w-4" />
          Send Inquiry
        </Button>
      </div>
    </form>
  )
}
