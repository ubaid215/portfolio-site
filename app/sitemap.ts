import { articleDate, articlePath, articles } from "@/lib/articles"
import type { MetadataRoute } from "next"
import { PROJECTS } from "@/lib/projects"
import { SERVICE_PAGES } from "@/lib/service-pages"
import { pageUpdated, SITE_URL } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: {
    path: string
    updated?: string
    priority: number
    changeFrequency: "weekly" | "monthly" | "yearly"
    images?: string[]
  }[] = [
    { path: "", priority: 1, changeFrequency: "monthly" },
    { path: "/articles", updated: articleDate, priority: 0.8, changeFrequency: "monthly" },
    ...articles.map(item => ({
      path: articlePath(item), updated: articleDate, priority: 0.7, changeFrequency: "monthly" as const,
    })),
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/clinics", priority: 0.9, changeFrequency: "monthly" },
    { path: "/roofing-website-design", priority: 0.9, changeFrequency: "monthly" },
    { path: "/hvac-website-design", priority: 0.9, changeFrequency: "monthly" },
    { path: "/restaurant-website-design", priority: 0.9, changeFrequency: "monthly" },
    { path: "/home-services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/restaurants", priority: 0.9, changeFrequency: "monthly" },
    ...SERVICE_PAGES.map((page) => ({ path: `/services/${page.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
    { path: "/audit", priority: 0.8, changeFrequency: "monthly" },
    { path: "/book", priority: 0.6, changeFrequency: "yearly" },
    { path: "/work", priority: 0.8, changeFrequency: "monthly" },
    ...PROJECTS.map((project) => ({
      path: `/work/${project.slug}`,
      priority: 0.7,
      changeFrequency: "yearly" as const,
      images: [project.coverImage, ...project.screenshots.map((shot) => shot.src)],
    })),
    { path: "/about", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  ]

  return pages.map(({ path, priority, changeFrequency, images, updated }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: updated ? new Date(updated) : pageUpdated(path),
    changeFrequency,
    priority,
    ...(images ? { images: images.map((image) => `${SITE_URL}${image}`) } : {}),
  }))
}
