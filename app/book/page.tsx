import type { Metadata } from "next"
import Link from "next/link"
import { BookingCalendar, CalendarLink } from "./BookingCalendar"
import { Check } from "lucide-react"
import { JsonLd } from "@/components/seo/JsonLd"
import { consultationSchema, createMetadata, PAGE_SEO } from "@/lib/seo"
import { CONTACT_EMAIL } from "@/lib/site"
import styles from "@/components/marketing/Landing.module.css"

export const metadata: Metadata = createMetadata(PAGE_SEO.book)

const AGENDA = [
  "You walk me through the goal or the problem, in your own words",
  "I ask the questions that decide scope, cost and timing",
  "You leave with a recommended first step, even if that is not hiring me",
  "If a build makes sense, a fixed written quote follows within two business days",
]

export default function BookPage() {
  return (
    <div className={styles.page}>
      <JsonLd data={consultationSchema("book")} />
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="book-title">
        <div className={styles.bookLayout}>
          <div>
            <p className={styles.eyebrow}>Free · 20 minutes · Video call</p>
            <h1 id="book-title" className={styles.title}>Pick a time. Leave with a plan.</h1>
            <p className={styles.lead}>Talk directly with the developer who would build it. No sales pitch, no obligation.</p>
            <ul className={styles.checks}>
              {AGENDA.map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}
            </ul>
            <p className={styles.footnote}>
              Times are shown in your own timezone. I am based in Pakistan (UTC+5) and work with clients worldwide.
              If the calendar doesn’t load, <a href={"mailto:" + CONTACT_EMAIL + "?subject=20-minute%20call"}>email me two times that work for you</a> or <Link href="/contact">send your project details</Link>.
            </p>
            <div className={styles.actions}>
              <CalendarLink target="_blank" rel="noopener noreferrer" className={styles.secondary} data-track="book_call_click" data-track-label="book_page_external">
                Open the calendar in a new tab
              </CalendarLink>
            </div>
          </div>
          <BookingCalendar className={styles.bookFrame} />
        </div>
      </section>
    </div>
  )
}
