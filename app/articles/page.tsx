import Link from "next/link"
import Image from "next/image"
import { JsonLd } from "@/components/seo/JsonLd"
import { absoluteUrl, breadcrumbSchema, createMetadata, WEBSITE_ID } from "@/lib/seo"
import { articlePath, articles, topics, topicArticles } from "@/lib/articles"
import styles from "@/components/marketing/Landing.module.css"

const title = "Website guides for roofers, HVAC teams and restaurants"
const description = "Compare website costs, check where enquiries go missing and choose tools for estimates, service visits and restaurant orders."
export const metadata = createMetadata({
  title: title + " | Ubaid Dev", description, path: "/articles",
  keywords: ["roofing websites", "HVAC booking", "restaurant websites"],
})

export default function ArticlesPage() {
  return (
    <div className={styles.page}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "CollectionPage", name: title, description, url: absoluteUrl("/articles"),
            isPartOf: { "@id": WEBSITE_ID },
            mainEntity: { "@type": "ItemList", itemListElement: articles.map((article, index) => ({
              "@type": "ListItem", position: index + 1, name: article.title, url: absoluteUrl(articlePath(article)),
            })) },
          },
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Articles", path: "/articles" }]),
        ],
      }} />
      <header className={`${styles.container} ${styles.hero}`}>
        <ol className={styles.breadcrumbs} aria-label="Breadcrumb">
          <li><Link href="/">Home</Link></li><li aria-current="page">Articles</li>
        </ol>
        <h1 className={`${styles.title} ${styles.articleTitle}`}>{title}</h1>
        <p className={styles.lead}>{description}</p>
      </header>
      <div className={`${styles.container} ${styles.section}`}>
        <div className={styles.grid}>
          {Object.entries(topics).map(([key, topic]) => (
            <section key={key} className={styles.card}>
              <Image src={`/images/studio/${key}.webp`} alt="" width={1254} height={414}
                sizes="(max-width: 999px) 90vw, 30vw" style={{ width: "100%", height: "auto", borderRadius: "var(--radius-md)" }} />
              <h2 className={styles.sectionTitle}>{topic.label}</h2>
              <div className={styles.prose}>
                {topicArticles(topic.path).map(article => (
                  <p key={article.slug}><Link href={articlePath(article)}>{article.title}</Link></p>
                ))}
              </div>
              <div className={styles.actions}><Link className={styles.secondary} href={topic.path}>{topic.service}</Link></div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
