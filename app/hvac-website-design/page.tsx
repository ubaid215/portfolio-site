import { NicheLanding } from "@/components/marketing/NicheLanding"
import { JsonLd } from "@/components/seo/JsonLd"
import { NICHES } from "@/lib/niches"
import { createMetadata, nichePageSchema, PAGE_SEO } from "@/lib/seo"

const page = NICHES["hvac-website-design"]
const seo = PAGE_SEO["hvac-website-design"]
export const metadata = createMetadata(seo)

export default function IndustryWebsitePage() {
  return (
    <>
      <JsonLd data={nichePageSchema(seo, page.label, "Heating and cooling contractors", page.faqs)} />
      <NicheLanding page={page} />
    </>
  )
}
