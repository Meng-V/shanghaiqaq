"use client"

import { useSearchParams } from "next/navigation"
import { InquiryForm } from "@/components/inquiry-form"

export function InquiryFormWrapper() {
  const searchParams = useSearchParams()
  const defaultInterest = searchParams.get("interest") ?? undefined
  const defaultProduct = searchParams.get("product") ?? undefined

  return <InquiryForm defaultInterest={defaultInterest} defaultProduct={defaultProduct} />
}
