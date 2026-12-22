import { NicheLanding } from "@/components/marketing/NicheLanding"
import { JsonLd } from "@/components/seo/JsonLd"
import { NICHES } from "@/lib/niches"
import { createMetadata, nichePageSchema, PAGE_SEO } from "@/lib/seo"

const page = NICHES["restaurant-website-design"]
const seo = PAGE_SEO["restaurant-website-design"]
export const metadata = createMetadata(seo)

export default function IndustryWebsitePage() {
  return (
    <>
      <JsonLd data={nichePageSchema(seo, page.label, "Restaurants, cafés and takeaways", page.faqs)} />
      <NicheLanding page={page} />
    </>
  )
}
