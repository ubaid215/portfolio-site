import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"

/**
 * Search and AI answer engines are both acquisition channels for this site:
 * an assistant can only recommend a business it is allowed to read. Search,
 * answer-engine, user-triggered and training crawlers are all allowed, on
 * purpose (training data is how a model learns the brand exists). Only the contact
 * API is excluded; robots.txt is not used to hide pages from the index.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "Applebot",
          "Applebot-Extended",
          "DuckAssistBot",
          "Amazonbot",
          "Meta-ExternalAgent",
          "MistralAI-User",
        ],
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
