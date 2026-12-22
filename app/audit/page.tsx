import Link from "next/link"
import { JsonLd } from "@/components/seo/JsonLd"
import { consultationSchema, createMetadata, PAGE_SEO } from "@/lib/seo"
import AuditForm from "./AuditForm"
import styles from "../contact/page.module.css"

export const metadata = createMetadata(PAGE_SEO.audit)

export default function AuditPage() {
  return (
    <div className={styles.page}>
      <JsonLd data={consultationSchema("audit")} />
      <section className={styles.container + " " + styles.hero} aria-labelledby="audit-heading">
        <div className={styles.heroCopy}>
          <p className={styles.chip}><span className={styles.liveDot} aria-hidden="true" />Free visibility audit</p>
          <h1 id="audit-heading" className={styles.title}>
            Where do customers
            <span className={styles.titleLine}><span className={styles.accentWord}>get stuck?</span></span>
          </h1>
          <p className={styles.lead}>
            I’ll check how customers find you on Google and contact you on mobile. You’ll get three fixes in writing, in order of priority.
          </p>
          <p className={styles.lead}>No call or commitment required.</p>
          <details className={styles.sample}>
            <summary>See a sample audit</summary>
            <p>Illustrative review for a fictional plumbing business</p>
            <ol>
              <li><strong>Make the phone number tappable.</strong> On mobile, callers have to copy the number from the footer. Put a call button beside the emergency service description.</li>
              <li><strong>Show where you work.</strong> The Google listing links to a page with no service area. Name the towns you cover above the quote form.</li>
              <li><strong>Confirm the next step.</strong> After a quote request, show when someone will reply and how to reach you for urgent work.</li>
            </ol>
          </details>
          <ul className={styles.pills}>
            <li><Link href="/book" className={styles.pill}>Book a call</Link></li>
            <li><Link href="/contact" className={styles.pill}>Discuss a project</Link></li>
          </ul>
        </div>
        <AuditForm />
      </section>
    </div>
  )
}
