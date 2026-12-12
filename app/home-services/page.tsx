import type { Metadata } from "next"
import { NicheLanding } from "@/components/marketing/NicheLanding"
import { JsonLd } from "@/components/seo/JsonLd"
import { NICHES } from "@/lib/niches"
import { createMetadata, nichePageSchema, PAGE_SEO } from "@/lib/seo"

export const metadata: Metadata = createMetadata(PAGE_SEO.homeServices)

export default function HomeServicesPage() {
  const page = NICHES["home-services"]
  return (
    <>
      <JsonLd data={nichePageSchema(PAGE_SEO.homeServices, page.label, "Roofing, HVAC, plumbing and electrical businesses", page.faqs)} />
      <NicheLanding page={page} />
    </>
  )
}
