import { articles, articlePath } from "@/lib/articles"
import { MONTHLY_PLANS, PROJECT_OFFERS } from "@/lib/offers"
import { NICHES } from "@/lib/niches"
import { PROJECTS } from "@/lib/projects"
import { RESTAURANT_PACKAGES } from "@/lib/restaurant-packages"
import { BRAND_NAME, BUSINESS_DESCRIPTION, PAGE_SEO, PERSON_NAME, SITE_URL, absoluteUrl } from "@/lib/seo"
import { SERVICE_PAGES } from "@/lib/service-pages"
import { BOOKING_URL, CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site"

export const dynamic = "force-static"

const usd = (value: number) => `$${value.toLocaleString("en-US")}`
const link = (name: string, path: string) => `[${name}](${absoluteUrl(path)})`

/**
 * `llms.txt` (llmstxt.org): a plain Markdown summary for AI assistants and
 * answer engines. Google Search does not use it. Every fact here also appears
 * in the visible pages and JSON-LD; nothing is said only to machines.
 * Links must stay in `[name](url)` form: that is what parsers and Lighthouse read.
 */
export function GET() {
  const body = [
    `# ${BRAND_NAME}`,
    "",
    `> ${BUSINESS_DESCRIPTION}`,
    "",
    "## Key facts",
    "",
    `- Business name: ${BRAND_NAME}. Founder and developer: ${PERSON_NAME}. Website: ${SITE_URL}`,
    "- Location: Faisalabad, Pakistan. Works remotely with clients in any country.",
    `- Standalone dashboards and internal tools start from $900; product MVPs from $2,500.`,
    `- Restaurant development prices in USD: ${RESTAURANT_PACKAGES.map((item) => `${item.name} ${"from" in item && item.from ? "from " : ""}${usd(item.price)}`).join(", ")}. No per-terminal fees; the restaurant owns the code. Optional care plan $149/month.`,
    `- Typical timelines: ${SERVICE_PAGES.map((page) => `${page.name.toLowerCase()} ${page.timing}`).join("; ")}.`,
    "- Every project gets a fixed written quote before work starts.",
    `- Free 20-minute intro call: ${BOOKING_URL}. Email: ${CONTACT_EMAIL}. Enquiries get a reply within one business day.`,
    "",
    "## Who it is for",
    "",
    ...Object.values(NICHES).map((niche) => `- ${link(niche.label, `/${niche.slug}`)}: ${PAGE_SEO[niche.slug === "home-services" ? "homeServices" : niche.slug].description}`),
    `- ${link("Restaurant POS", "/restaurants")}: ${PAGE_SEO.restaurants.description}`,
    "",
    "## Packages and optional support (USD)",
    "",
    ...PROJECT_OFFERS.map(offer => `- ${link(offer.name, "/services#pricing")} ${offer.price} (${offer.time})`),
    ...MONTHLY_PLANS.map(plan => `- ${link(plan.name, "/services#plans")} ${plan.price}`),
    "",
    "## Services",
    "",
    `- ${link("All services", "/services")}: ${PAGE_SEO.services.description}`,
    ...SERVICE_PAGES.map((page) => `- ${link(page.name, `/services/${page.slug}`)}: ${page.seoDescription} ${page.price}, ${page.timing}.`),
    "",
    "## Articles",
    "",
    `- ${link("All articles", "/articles")}`,
    ...articles.map(item => `- ${link(item.title, articlePath(item))} — ${item.description}`),
    "",
    "## Case studies",
    "",
    ...PROJECTS.map((project) => `- ${link(project.title, `/work/${project.slug}`)} (${project.year}): ${project.solution}`),
    "",
    "## About and contact",
    "",
    `- ${link(`About ${PERSON_NAME}`, "/about")}: ${PAGE_SEO.about.description}`,
    `- ${link("Contact", "/contact")}: ${PAGE_SEO.contact.description}`,
    `- ${link("Free visibility audit", "/audit")}: Get three written recommendations for Google visibility and mobile enquiries.`,
    `- ${link("Book a free call", "/book")}`,
    `- [GitHub](${GITHUB_URL})`,
    `- [LinkedIn](${LINKEDIN_URL})`,
    "",
    "## Optional",
    "",
    "- No delivered client project uses a large language model yet; AI automation is offered with a small, fixed-price first workflow so results can be judged before committing.",
    "- Case studies describe delivered scope. Business outcomes are only stated where the client has confirmed them.",
    "",
  ].join("\n")

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
