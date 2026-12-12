import type { Metadata } from "next"
import { NicheLanding } from "@/components/marketing/NicheLanding"
import { JsonLd } from "@/components/seo/JsonLd"
import { NICHES } from "@/lib/niches"
import { createMetadata, nichePageSchema, PAGE_SEO } from "@/lib/seo"

export const metadata: Metadata = createMetadata(PAGE_SEO.clinics)

export default function ClinicsPage() {
  const page = NICHES.clinics
  return (
    <>
      <JsonLd data={nichePageSchema(PAGE_SEO.clinics, page.label, "Dental, aesthetic, skin and physio clinics", page.faqs)} />
      <NicheLanding page={page} />
    </>
  )
}
