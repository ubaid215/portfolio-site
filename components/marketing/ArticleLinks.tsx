import Link from "next/link"
import { articlePath, topicArticles } from "@/lib/articles"
import styles from "./Landing.module.css"

export function ArticleLinks({ service }: { service: string }) {
  const items = topicArticles(service)
  if (!items.length) return null
  return (
    <nav aria-label="Related articles" className={styles.prose}>
      <h2>Related articles</h2>
      <ul>{items.map(item => <li key={item.slug}><Link href={articlePath(item)}>{item.title}</Link></li>)}</ul>
    </nav>
  )
}
