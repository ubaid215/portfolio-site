// lib/seo.ts
// Single source of truth for SEO metadata, canonical URLs and structured data.
//
// Entity naming (keep it identical everywhere: schema, llms.txt, titles, nav,
// footer, GitHub, LinkedIn and directory profiles):
//   - Business / brand: "Ubaid Dev"   (the logo, nav and domain ubaiddev.digital)
//   - Person:           "Muhammad Ubaidullah", founder of Ubaid Dev
// AI assistants and search engines connect mentions of one entity across sites
// only when the name and links match, so do not reintroduce variants.

import type { Metadata } from "next"
import { PROJECTS } from "./projects"
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE_E164 } from "./site"

const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ubaiddev.digital"

export const SITE_URL = configuredSiteUrl.replace(/\/+$/, "")
export const BRAND_NAME = "Ubaid Dev"
export const PERSON_NAME = "Muhammad Ubaidullah"
/** Open Graph site name and metadata publisher. */
export const SITE_NAME = BRAND_NAME
export const PERSON_ID = `${SITE_URL}/#person`
export const BUSINESS_ID = `${SITE_URL}/#business`
export const WEBSITE_ID = `${SITE_URL}/#website`

/**
 * When each page's content last changed meaningfully. Feeds sitemap lastmod
 * and schema dateModified. Bump a date only when that page's content changes;
 * a stale or blanket date teaches crawlers to ignore it.
 */
const PAGE_UPDATED: Record<string, string> = {
  "/": "2026-12-22",
  "/services": "2026-12-22",
  "/services/website-development": "2026-12-18",
  "/services/saas-development": "2026-12-18",
  "/services/ai-automation": "2026-12-18",
  "/clinics": "2026-12-22",
  "/roofing-website-design": "2026-12-22",
  "/hvac-website-design": "2026-12-22",
  "/restaurant-website-design": "2026-12-22",
  "/home-services": "2026-12-22",
  "/restaurants": "2026-12-22",
  "/work": "2026-12-18",
  "/about": "2026-12-22",
  "/contact": "2026-12-18",
  "/book": "2026-12-18",
  "/privacy": "2026-12-18",
}
/** Case studies share one date: their copy lives in lib/projects.ts. */
const CASE_STUDIES_UPDATED = "2026-12-18"

export function pageUpdated(path: string): Date {
  const date = path.startsWith("/work/") ? CASE_STUDIES_UPDATED : PAGE_UPDATED[path === "" ? "/" : path]
  return new Date(`${date ?? "2026-12-18"}T00:00:00.000Z`)
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : path}`
}

export interface PageSeo {
  title: string
  description: string
  path: string
  keywords: string[]
  image?: string
}

/**
 * Keyword targets are chosen around buyer intent, not vanity volume.
 * Broad head terms ("web design company", "SEO agency", "AI agency") are owned
 * by marketplaces, SaaS vendors and large agencies. These pages target the
 * service + outcome language a buyer actually types when they are ready to hire,
 * and the vertical language the work can honestly support.
 */
export const PAGE_SEO: Record<"home" | "services" | "work" | "about" | "contact" | "audit" | "restaurants" | "clinics" | "homeServices" | "roofing-website-design" | "hvac-website-design" | "restaurant-website-design" | "book" | "privacy", PageSeo> = {
  clinics: {
    title: "Clinic Website Design & Local SEO | Dental, Skin, Physio",
    description:
      "Brand design, a fast clinic website and local SEO so nearby patients find and choose your dental, aesthetic, skin or physio clinic. Free visibility audit.",
    path: "/clinics",
    keywords: [
      "clinic website design",
      "dental website design",
      "clinic branding",
      "local SEO for clinics",
      "Google Business Profile for clinics",
      "aesthetic clinic website",
    ],
  },
  "roofing-website-design": {
    title: "Roofing Website Design for Estimate Requests | Ubaid Dev",
    description: "Roofing websites from $900 with repair and replacement pages, local project galleries and mobile estimate forms. See pricing and request a free audit.",
    path: "/roofing-website-design",
    keywords: ["roofing website design", "roofing contractor websites", "roof estimate forms"],
  },
  "hvac-website-design": {
    title: "HVAC Website Design for Repairs & Installations | Ubaid Dev",
    description: "HVAC websites from $900 with tap-to-call repair pages, dispatch hours and installation requests. Explore scheduling options and get a free audit.",
    path: "/hvac-website-design",
    keywords: ["HVAC website design", "heating and cooling websites", "AC repair website design"],
  },
  "restaurant-website-design": {
    title: "Restaurant Website Design for Menus & Bookings | Ubaid Dev",
    description: "Restaurant websites from $900 with mobile menus, reservation links, pickup and delivery options. Keep your existing ordering tools. Get a free website audit.",
    path: "/restaurant-website-design",
    keywords: ["restaurant website design", "mobile restaurant menus", "restaurant reservation websites"],
  },
  homeServices: {
    title: "Home Service Contractor Websites & Local SEO | Ubaid Dev",
    description:
      "Contractor websites from $900 with roof estimate forms, HVAC click-to-call links and enquiry tracking. Compare local SEO options or request a free audit.",
    path: "/home-services",
    keywords: [
      "roofing website design",
      "HVAC website design",
      "plumber website design",
      "local SEO for contractors",
      "contractor branding",
      "Google Business Profile for contractors",
    ],
  },
  restaurants: {
    title: "Custom Restaurant POS & Kitchen Display | From $1,490",
    description:
      "A restaurant POS, kitchen display, menu manager and sales dashboard in one system. Packages from $1,490, no per-terminal fees, you own the code.",
    path: "/restaurants",
    keywords: [
      "custom restaurant POS",
      "restaurant POS system development",
      "kitchen display system",
      "restaurant management system",
      "restaurant ordering system",
      "restaurant software developer",
    ],
  },
  book: {
    title: "Book a Free 20-Minute Call | Ubaid Dev",
    description:
      "Pick a time for a free 20-minute video call about your website, dashboard, restaurant system or automation. Leave with a clear next step.",
    path: "/book",
    keywords: ["book a call with a developer", "free project consultation", "hire full stack developer"],
  },
  privacy: {
    title: "Privacy Notice | Ubaid Dev",
    description: "What this website collects through analytics, the contact form and call booking, and how that information is used.",
    path: "/privacy",
    keywords: [],
  },
  home: {
    title: "Websites, Local SEO & Business Systems | Ubaid Dev",
    description:
      "Ubaid Dev builds roofing and HVAC websites, local SEO campaigns and custom restaurant POS systems. Explore projects, compare prices or request a free audit.",
    path: "/",
    keywords: [
      "clinic website design",
      "dental website design",
      "local SEO for clinics",
      "roofing website design",
      "brand design for small business",
      "Google Business Profile setup",
      "full stack developer",
      "freelance web developer",
      "website development for small business",
      "custom dashboard development",
      "AI automation services",
      "technical SEO services",
      "Next.js developer",
      "business website development",
    ],
  },
  services: {
    title: "Website, Booking & Operations Packages | Ubaid Dev",
    description:
      "Compare website packages from $900, booking and follow-up systems from $2,500, and operations software from $5,000. See timelines and optional monthly plans.",
    path: "/services",
    keywords: [
      "web development services",
      "website development services",
      "custom dashboard development",
      "internal tool development",
      "dashboard development services",
      "AI automation services",
      "AI workflow automation",
      "generative AI development",
      "SEO services",
      "technical SEO",
      "SaaS development services",
      "digital marketing services",
    ],
  },
  work: {
    title: "Selected Work: Websites, Dashboards & Systems | Ubaid Dev",
    description:
      "Explore five client projects with product screens, design decisions and workflows for retail, education, restaurants, fundraising and tax advisory firms.",
    path: "/work",
    keywords: [
      "full stack developer portfolio",
      "web development case studies",
      "dashboard development case study",
      "ecommerce platform case study",
      "SaaS development case study",
      "business system development",
    ],
  },
  about: {
    title: "About Muhammad Ubaidullah | Founder of Ubaid Dev",
    description:
      "Muhammad Ubaidullah, founder of Ubaid Dev: full stack developer and motion designer in Faisalabad, Pakistan, building websites and software remotely.",
    path: "/about",
    keywords: [
      "hire full stack developer",
      "freelance developer Pakistan",
      "remote full stack developer",
      "motion designer for websites",
      "brand storytelling web design",
      "GSAP scroll animation developer",
      "Next.js developer",
      "AI automation developer",
      "dashboard developer",
    ],
  },
  audit: {
    title: "Free Website & Local Visibility Audit | Ubaid Dev",
    description: "Get three practical improvements for your website, Google presence and enquiry process in a free written review.",
    path: "/audit",
    keywords: ["free website audit", "local visibility audit"],
  },
  contact: {
    title: "Contact Ubaid Dev | Project Enquiries",
    description:
      "Discuss a website, booking system or automation project. Talk directly to Muhammad Ubaidullah, the person who builds it.",
    path: "/contact",
    keywords: [
      "hire full stack developer",
      "contact web developer",
      "start a website project",
      "dashboard development enquiry",
      "AI automation project",
    ],
  },
}

interface CaseStudySeo {
  title: string
  description: string
  keywords: string[]
}

/**
 * Case-study titles bypass the root title template so each one keeps its brand
 * suffix without exceeding the snippet width. Descriptions come from the
 * on-page copy, not from invented outcomes.
 */
export const CASE_STUDY_SEO: Record<string, CaseStudySeo> = {
  "ecommerce-platform": {
    title: "E-Commerce Platform & Custom CMS | Ubaid Dev",
    description:
      "A retail storefront, inventory workflow, order management and custom CMS built as one connected system.",
    keywords: [
      "ecommerce platform development",
      "custom ecommerce CMS",
      "inventory management system",
      "order management system",
      "online store development",
    ],
  },
  "school-management": {
    title: "School Management System: Four Portals | Ubaid Dev",
    description:
      "Student, teacher, parent and admin portals sharing attendance, grades and fee workflows, built with role-based access.",
    keywords: [
      "school management system",
      "school portal development",
      "student information system",
      "role-based dashboard",
      "education software development",
    ],
  },
  "restaurant-pos": {
    title: "Restaurant POS & Kitchen Display System | Ubaid Dev",
    description:
      "Table ordering, a real-time kitchen display, menu CMS and end-of-day revenue reporting in one connected system.",
    keywords: [
      "restaurant POS system",
      "kitchen display system",
      "restaurant management software",
      "menu CMS",
      "restaurant revenue dashboard",
    ],
  },
  "donation-dashboard": {
    title: "Donor CRM & WhatsApp Dashboard | Ubaid Dev",
    description:
      "Donor records, campaign tracking, approved Meta templates and queued WhatsApp messaging in a single dashboard.",
    keywords: [
      "donor management system",
      "donor CRM",
      "WhatsApp Business API integration",
      "nonprofit dashboard",
      "campaign management dashboard",
    ],
  },
  "tax-websites": {
    title: "Tax Firm Websites: Two Client Builds | Ubaid Dev",
    description:
      "Two responsive tax advisory sites with clearer service pages, contact routes and structured page metadata.",
    keywords: [
      "tax firm website design",
      "professional services website",
      "accounting firm website",
      "SEO website development",
      "responsive business website",
    ],
  },
}

export function createMetadata({
  title,
  description,
  path,
  keywords,
  image,
  type = "website",
}: PageSeo & { type?: "website" | "article" }): Metadata {
  const socialImage = image ?? "/opengraph-image"
  const socialImageMeta = image
    ? { url: image, alt: title }
    : { url: socialImage, width: 1200, height: 630, alt: title }

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_US",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      images: [socialImageMeta],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  }
}

export function caseStudyMetadata(slug: string) {
  const project = PROJECTS.find((item) => item.slug === slug)
  if (!project) return null
  const seo = CASE_STUDY_SEO[slug]
  const path = `/work/${slug}`
  return createMetadata({
    title: seo?.title ?? `${project.title} | ${BRAND_NAME}`,
    description: seo?.description ?? project.solution,
    path,
    keywords: seo?.keywords ?? project.stack,
    image: project.coverImage,
    type: "article",
  })
}

/* ------------------------------------------------------------------ */
/* Structured data                                                     */
/* ------------------------------------------------------------------ */

const PERSON_DESCRIPTION =
  `${PERSON_NAME} is a full stack developer and the founder of ${BRAND_NAME} in Faisalabad, Pakistan. He designs websites for roofing companies, HVAC contractors and clinics, and builds restaurant POS systems and custom web applications.`

export const BUSINESS_DESCRIPTION =
  `${BRAND_NAME} is an independent web development studio founded by ${PERSON_NAME} in Faisalabad, Pakistan. The studio works remotely with clients worldwide. Services include website design and local SEO for roofers, HVAC contractors and clinics, restaurant websites, point-of-sale (POS) systems and kitchen displays, custom dashboards and workflow automation.`

const ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Faisalabad",
  addressRegion: "Punjab",
  addressCountry: "PK",
}

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: PERSON_NAME,
  alternateName: ["Ubaidullah", "Ubaid"],
  givenName: "Muhammad",
  familyName: "Ubaidullah",
  jobTitle: "Full Stack Developer",
  description: PERSON_DESCRIPTION,
  url: absoluteUrl("/about"),
  image: absoluteUrl("/images/professional-img.png"),
  email: CONTACT_EMAIL,
  telephone: PHONE_E164,
  address: ADDRESS,
  worksFor: { "@id": BUSINESS_ID },
  sameAs: [GITHUB_URL, LINKEDIN_URL],
  knowsAbout: [
    "Website development",
    "Business website development",
    "Ecommerce development",
    "SaaS development",
    "Custom dashboard development",
    "Internal tool development",
    "Brand storytelling",
    "Motion design",
    "Web animation",
    "AI automation",
    "Generative AI",
    "AI workflow automation",
    "Search engine optimization",
    "Technical SEO",
    "Digital marketing",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "MongoDB",
    "OpenAI API",
    "Claude API",
    "LangChain",
    "n8n",
  ],
  knowsLanguage: ["English"],
}

export const businessSchema = {
  "@type": "Organization",
  "@id": BUSINESS_ID,
  name: BRAND_NAME,
  alternateName: "ubaiddev.digital",
  description: BUSINESS_DESCRIPTION,
  url: SITE_URL,
  logo: absoluteUrl("/logo.png"),
  image: absoluteUrl("/opengraph-image"),
  email: CONTACT_EMAIL,
  telephone: PHONE_E164,
  address: ADDRESS,
  areaServed: "Worldwide",
  founder: { "@id": PERSON_ID },
  makesOffer: ["/home-services", "/restaurants", "/clinics", "/roofing-website-design", "/hvac-website-design", "/restaurant-website-design"].map(path => ({
    "@type": "Offer",
    url: absoluteUrl(path),
    itemOffered: { "@id": serviceId(path) },
  })),
  knowsAbout: [
    "Clinic website design",
    "Local SEO",
    "Google Business Profile optimization",
    "Website design for roofing, HVAC and plumbing businesses",
    "Custom restaurant POS development",
    "Kitchen display systems",
    "Custom dashboard development",
    "SaaS and web application development",
    "AI workflow automation",
    "Brand design",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Project enquiries",
    email: CONTACT_EMAIL,
    telephone: PHONE_E164,
    url: absoluteUrl("/contact"),
    availableLanguage: ["English"],
    areaServed: "Worldwide",
  },
}

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: BRAND_NAME,
  alternateName: [PERSON_NAME, "ubaiddev.digital"],
  description: BUSINESS_DESCRIPTION,
  publisher: { "@id": BUSINESS_ID },
  author: { "@id": PERSON_ID },
  inLanguage: "en",
}

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [personSchema, businessSchema, websiteSchema],
}

/** The @id a Service gets: its own page carries `#service`, an anchor keeps its anchor. */
function serviceId(url: string) {
  return url.includes("#") ? `${SITE_URL}${url}` : `${SITE_URL}${url}#service`
}

/** WebPage node for a page whose main subject is `mainEntity`. */
function webPageNode(path: string, name: string, description: string, mainEntity?: string) {
  return {
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    ...(mainEntity ? { mainEntity: { "@id": mainEntity } } : { about: { "@id": BUSINESS_ID } }),
    inLanguage: "en",
    dateModified: pageUpdated(path).toISOString(),
  }
}

interface SeoService {
  id: string
  name: string
  serviceType: string
  description: string
  url: string
  keywords: string[]
  deliverables: string[]
  minPrice?: number
}

/**
 * These mirror the services and budget ranges visible on /services, /about and
 * the contact form. The dashboard line is a real offer: it appears in the
 * published budget table, the About capabilities and the contact project types.
 */
const SEO_SERVICES: SeoService[] = [
  {
    id: "website-development",
    name: "Website development",
    serviceType: "Website development",
    description:
      "Business websites, landing pages, and online stores with responsive layouts, content management, and the integrations your customer journey needs.",
    url: "/services/website-development",
    keywords: [
      "business website development",
      "small business website design",
      "landing page development",
      "ecommerce website development",
      "custom website development",
    ],
    deliverables: ["Business websites", "E-commerce", "Landing pages"],
  },
  {
    id: "saas-development",
    name: "SaaS & web applications",
    serviceType: "SaaS and web application development",
    description:
      "From a focused MVP to a custom application: user roles, subscription flows, dashboards, APIs, and a technical foundation that supports the next release.",
    url: "/services/saas-development",
    keywords: [
      "SaaS development",
      "SaaS MVP development",
      "custom web application development",
      "API integration development",
      "subscription platform development",
    ],
    deliverables: ["Product MVPs", "Custom dashboards", "API integrations"],
    minPrice: 2500,
  },
  {
    id: "dashboard-development",
    name: "Dashboard & internal tool development",
    serviceType: "Custom dashboard and internal tool development",
    description:
      "Custom dashboards and internal tools that bring orders, stock, donors, attendance and everyday operations into one view your team can actually use.",
    url: "/services/saas-development#dashboards",
    keywords: [
      "custom dashboard development",
      "dashboard development services",
      "internal tool development",
      "operations dashboard",
      "KPI dashboard development",
      "business intelligence dashboard",
      "client reporting dashboard",
    ],
    deliverables: ["Operations dashboards", "Admin panels", "Reporting dashboards"],
    minPrice: 900,
  },
  {
    id: "ai-automation",
    name: "AI automation",
    serviceType: "AI workflow automation",
    description:
      "Automate lead routing, document processing, customer follow-ups, and internal handoffs, with clear review points and a way for your team to take over.",
    url: "/services/ai-automation",
    keywords: [
      "AI automation services",
      "AI workflow automation",
      "business process automation",
      "AI lead follow-up",
      "CRM automation",
      "AI integration services",
    ],
    deliverables: ["Workflow automation", "AI assistants", "CRM integrations"],
  },
  {
    id: "generative-ai",
    name: "Generative AI",
    serviceType: "Generative AI integration",
    description:
      "Knowledge assistants, document search, content drafting, and LLM integrations with source references, evaluation, and human review shaped around the use case.",
    url: "/services#generative-ai",
    keywords: [
      "generative AI development",
      "LLM integration",
      "AI knowledge assistant",
      "document search AI",
      "OpenAI API integration",
      "Claude API integration",
    ],
    deliverables: ["Knowledge assistants", "Content workflows", "LLM integrations"],
  },
  {
    id: "seo",
    name: "Search engine optimization",
    serviceType: "Search engine optimization",
    description:
      "Technical SEO, site structure, service-page content, metadata, and search measurement, with priorities based on the site's current condition and audience.",
    url: "/services#seo",
    keywords: [
      "SEO services",
      "technical SEO",
      "on-page SEO",
      "SEO audit services",
      "small business SEO",
      "search strategy",
    ],
    deliverables: ["Technical SEO", "On-page SEO", "Search strategy"],
  },
  {
    id: "digital-marketing",
    name: "Digital marketing",
    serviceType: "Digital marketing",
    description:
      "Campaign planning, content direction, email journeys, and conversion tracking that connect marketing activity with a useful next step for your audience.",
    url: "/services#digital-marketing",
    keywords: [
      "digital marketing services",
      "campaign strategy",
      "email marketing automation",
      "conversion tracking",
      "content strategy",
    ],
    deliverables: ["Campaign strategy", "Content & email", "Conversion tracking"],
  },
]

function serviceSchema(service: SeoService) {
  return {
    "@type": "Service",
    "@id": serviceId(service.url),
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    url: `${SITE_URL}${service.url}`,
    provider: { "@id": BUSINESS_ID },
    areaServed: "Worldwide",
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Small businesses, founders and growing teams",
    },
    keywords: service.keywords.join(", "),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.name} deliverables`,
      itemListElement: service.deliverables.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item },
      })),
    },
    ...(service.minPrice
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "USD",
              minPrice: service.minPrice,
            },
            url: `${SITE_URL}${service.url.split("#")[0]}`,
          },
        }
      : {}),
  }
}

export const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: PAGE_SEO.home.title,
  description: PAGE_SEO.home.description,
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": BUSINESS_ID },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: absoluteUrl("/opengraph-image"),
    width: 1200,
    height: 630,
  },
  inLanguage: "en",
  dateModified: pageUpdated("/").toISOString(),
  keywords: PAGE_SEO.home.keywords.join(", "),
}

export function servicesPageSchema(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/services#webpage`,
        url: absoluteUrl("/services"),
        name: PAGE_SEO.services.title,
        description: PAGE_SEO.services.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": BUSINESS_ID },
        mainEntity: {
          "@type": "OfferCatalog",
          name: "Web development, dashboard, SEO and AI automation services",
          itemListElement: SEO_SERVICES.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: { "@id": serviceId(service.url) },
          })),
        },
        inLanguage: "en",
        dateModified: pageUpdated("/services").toISOString(),
        keywords: PAGE_SEO.services.keywords.join(", "),
      },
      // Services with their own page are described there (servicePageSchema);
      // this page only describes the ones that live in its own sections.
      ...SEO_SERVICES.filter((service) => service.url.includes("#")).map(serviceSchema),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
      faqSchema("/services", faqs),
    ],
  }
}

export const workPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/work#webpage`,
  url: absoluteUrl("/work"),
  name: PAGE_SEO.work.title,
  description: PAGE_SEO.work.description,
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": BUSINESS_ID },
  inLanguage: "en",
  dateModified: pageUpdated("/work").toISOString(),
  keywords: PAGE_SEO.work.keywords.join(", "),
  breadcrumb: breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
  ]),
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/work/${project.slug}`),
      item: {
        "@type": "CreativeWork",
        "@id": `${SITE_URL}/work/${project.slug}#case-study`,
        name: project.title,
        description: project.solution,
        image: absoluteUrl(project.coverImage),
        url: absoluteUrl(`/work/${project.slug}`),
        creator: { "@id": PERSON_ID },
        dateCreated: project.year,
        keywords: [...project.stack, ...project.categories].join(", "),
      },
    })),
  },
}

export function caseStudySchema(slug: string) {
  const project = PROJECTS.find((item) => item.slug === slug)
  if (!project) return null
  const seo = CASE_STUDY_SEO[slug]
  const path = `/work/${slug}`
  const description = seo?.description ?? project.solution
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageNode(path, seo?.title ?? project.title, description, `${SITE_URL}${path}#case-study`),
      {
        "@type": "CreativeWork",
        "@id": `${SITE_URL}${path}#case-study`,
        // Same name as on /work, so the entity is described one way everywhere.
        name: project.title,
        headline: project.title,
        description,
        url: absoluteUrl(path),
        image: absoluteUrl(project.coverImage),
        creator: { "@id": PERSON_ID },
        author: { "@id": PERSON_ID },
        publisher: { "@id": BUSINESS_ID },
        genre: "Case study",
        dateCreated: project.year,
        about: project.categories.map((category) => ({ "@type": "Thing", name: category })),
        keywords: [...project.stack, ...project.categories].join(", "),
        isPartOf: { "@id": `${SITE_URL}/work#webpage` },
        mainEntityOfPage: { "@id": `${SITE_URL}${path}#webpage` },
        inLanguage: "en",
        dateModified: pageUpdated(path).toISOString(),
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
        { name: project.title, path },
      ]),
    ],
  }
}

export const aboutPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/about#webpage`,
      url: absoluteUrl("/about"),
      name: PAGE_SEO.about.title,
      description: PAGE_SEO.about.description,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": PERSON_ID },
      inLanguage: "en",
      dateModified: pageUpdated("/about").toISOString(),
      keywords: PAGE_SEO.about.keywords.join(", "),
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
  ],
}

export const contactPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact#webpage`,
      url: absoluteUrl("/contact"),
      name: PAGE_SEO.contact.title,
      description: PAGE_SEO.contact.description,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": BUSINESS_ID },
      inLanguage: "en",
      dateModified: pageUpdated("/contact").toISOString(),
      keywords: PAGE_SEO.contact.keywords.join(", "),
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
  ],
}

/** Static list used by /llms.txt: one entry per URL, no duplicates. */
export const LLM_SERVICES = SEO_SERVICES.filter((service) => !service.url.includes("#")).map(
  ({ name, description, url }) => ({ name, description, url: absoluteUrl(url) }),
)

/* ------------------------------------------------------------------ */
/* Acquisition pages: service landing pages and restaurants            */
/* ------------------------------------------------------------------ */

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

// Use the same questions and answers rendered in the page's details elements.
export function faqSchema(id: string, faqs: readonly { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}${id}#faq`,
    inLanguage: "en",
    isPartOf: { "@id": `${absoluteUrl(id)}#webpage` },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }
}

export function servicePageSchema(page: {
  slug: string
  name: string
  seoTitle: string
  seoDescription: string
  keywords: string[]
  included: string[]
  faqs: { question: string; answer: string }[]
}) {
  const path = `/services/${page.slug}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageNode(path, page.seoTitle, page.seoDescription, serviceId(path)),
      {
        "@type": "Service",
        "@id": serviceId(path),
        name: page.name,
        description: page.seoDescription,
        url: absoluteUrl(path),
        provider: { "@id": BUSINESS_ID },
        areaServed: "Worldwide",
        keywords: page.keywords.join(", "),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${page.name} deliverables`,
          itemListElement: page.included.map((item) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: item },
          })),
        },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: page.name, path },
      ]),
      faqSchema(path, page.faqs),
    ],
  }
}

export function nichePageSchema(
  seo: PageSeo,
  label: string,
  audience: string,
  faqs: readonly { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageNode(seo.path, seo.title, seo.description, serviceId(seo.path)),
      {
        "@type": "Service",
        "@id": serviceId(seo.path),
        name: seo.path.endsWith("-website-design") ? label : seo.path === "/home-services" ? "Home service contractor websites and local SEO" : `Website design, brand design and local SEO for ${label.toLowerCase()}`,
        serviceType: seo.path.endsWith("-website-design") ? label : "Website design, brand design and local SEO",
        description: seo.description,
        url: absoluteUrl(seo.path),
        provider: { "@id": BUSINESS_ID },
        areaServed: "Worldwide",
        audience: { "@type": "BusinessAudience", audienceType: audience },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: label, path: seo.path },
      ]),
      faqSchema(seo.path, faqs),
    ],
  }
}

export function restaurantPageSchema(
  packages: readonly { name: string; price: number; from?: boolean; description: string }[],
  faqs: readonly { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageNode("/restaurants", PAGE_SEO.restaurants.title, PAGE_SEO.restaurants.description, serviceId("/restaurants")),
      {
        "@type": "Service",
        "@id": serviceId("/restaurants"),
        name: "Custom restaurant POS and kitchen display system",
        serviceType: "Restaurant management software development",
        description: PAGE_SEO.restaurants.description,
        url: absoluteUrl("/restaurants"),
        provider: { "@id": BUSINESS_ID },
        areaServed: "Worldwide",
        audience: { "@type": "BusinessAudience", audienceType: "Restaurants, cafés and takeaways" },
        offers: packages.map((item) => ({
          "@type": "Offer",
          name: item.name,
          description: item.description,
          priceCurrency: "USD",
          ...(item.from
            ? { priceSpecification: { "@type": "PriceSpecification", priceCurrency: "USD", minPrice: item.price } }
            : { price: item.price }),
          url: absoluteUrl("/restaurants"),
        })),
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Restaurants", path: "/restaurants" },
      ]),
      faqSchema("/restaurants", faqs),
    ],
  }
}

export function consultationSchema(key: "audit" | "book") {
  const page = PAGE_SEO[key]
  const name = key === "audit" ? "Free website visibility audit" : "Free 20-minute intro call"
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageNode(page.path, page.title, page.description, serviceId(page.path)),
      {
        "@type": "Service",
        "@id": serviceId(page.path),
        name,
        description: page.description,
        url: absoluteUrl(page.path),
        provider: { "@id": BUSINESS_ID },
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD", url: absoluteUrl(page.path) },
      },
      breadcrumbSchema([{ name: "Home", path: "/" }, { name, path: page.path }]),
    ],
  }
}
