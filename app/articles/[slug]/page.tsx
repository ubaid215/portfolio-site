import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronDown } from "lucide-react"
import { JsonLd } from "@/components/seo/JsonLd"
import { articles, articleDate, articlePath, topics } from "@/lib/articles"
import {
  absoluteUrl, breadcrumbSchema, BUSINESS_ID, createMetadata, faqSchema,
  PERSON_ID, PERSON_NAME, WEBSITE_ID,
} from "@/lib/seo"
import styles from "@/components/marketing/Landing.module.css"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}

async function getArticle({ params }: Props) {
  const { slug } = await params
  return articles.find(item => item.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const item = await getArticle(props)
  const topic = topics[item.topic]
  return {
    ...createMetadata({
      path: articlePath(item), title: item.title + " | Ubaid Dev", description: item.description,
      keywords: [topic.service, item.title], type: "article",
      image: `/images/studio/${item.topic}.webp`,
    }),
    authors: [{ name: PERSON_NAME, url: absoluteUrl("/about") }],
  }
}

export default async function ArticlePage(props: Props) {
  const item = await getArticle(props)
  const topic = topics[item.topic]
  const path = articlePath(item)
  const url = absoluteUrl(path)
  const related = articles.find(other => other.topic === item.topic && other.slug !== item.slug)
  const crumbs = [{ name: "Home", path: "/" }, { name: "Articles", path: "/articles" }]
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url + "#webpage", url, name: item.title,
        isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": url + "#article" } },
      {
        "@type": "Article", "@id": url + "#article", url, headline: item.title,
        description: item.description, articleSection: topic.label, inLanguage: "en",
        mainEntityOfPage: { "@id": url + "#webpage" }, dateModified: articleDate,
        author: { "@id": PERSON_ID }, publisher: { "@id": BUSINESS_ID },
        image: absoluteUrl(`/images/studio/${item.topic}.webp`),
      },
      breadcrumbSchema([...crumbs, { name: item.title, path }]),
      faqSchema(path, item.faqs),
    ],
  }
  return (
    <article className={styles.page}>
      <JsonLd data={schema} />
      <div className={styles.narrow}>
        <header className={styles.hero}>
          <ol className={styles.breadcrumbs} aria-label="Breadcrumb">
            {crumbs.map(c => <li key={c.path}><Link href={c.path}>{c.name}</Link></li>)}
            <li aria-current="page">{item.title}</li>
          </ol>
          <p className={styles.eyebrow}>{topic.label}</p>
          <h1 className={`${styles.title} ${styles.articleTitle}`}>{item.title}</h1>
          <p className={styles.lead}>{item.answer}</p>
          <p className={styles.prose}>By <Link href="/about">{PERSON_NAME}</Link> · Updated <time dateTime={articleDate}>
            {new Date(articleDate).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" })}
          </time></p>
        </header>
        <div className={styles.prose}>
          {item.sections.map(({ heading, paragraphs, checklist, source }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map(text => <p key={text}>{text}</p>)}
              {checklist && <ul>{checklist.map(text => <li key={text}>{text}</li>)}</ul>}
              {source && <p><a href={source[1]}>{source[0]}</a></p>}
            </section>
          ))}
          <aside className={styles.callout}>{item.takeaway}</aside>
          <h2>Questions owners ask</h2>
        </div>
        <div className={styles.faq}>
          {item.faqs.map(faq => (
            <details key={faq.question}>
              <summary>{faq.question}<ChevronDown size={20} aria-hidden="true" /></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
        <nav className={styles.prose} aria-label="Related reading">
          <h2>Related reading</h2>
          <ul>
            {related && <li><Link href={articlePath(related)}>{related.title}</Link></li>}
            <li><Link href={topic.path}>{topic.service}</Link></li>
            {item.topic === "restaurant" && <li><Link href="/restaurants">Restaurant POS packages and support</Link></li>}
            <li><Link href="/articles">All articles</Link></li>
          </ul>
        </nav>
        <div className={styles.closing}>
          <div>
            <h2>Want a second opinion on your website?</h2>
            <p>I’ll check how customers find you and get in touch on mobile. You’ll get three priorities in writing.</p>
          </div>
          <Link href="/audit" className={styles.primary} data-track="audit_click" data-track-label={item.slug}>Get my free audit</Link>
        </div>
      </div>
    </article>
  )
}
