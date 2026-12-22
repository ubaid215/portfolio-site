import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"

// One shared rule keeps public access identical for search, AI and future crawlers.
// The API handles form submissions and has no public content.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
