import Link from "next/link"

import { Marquee } from "./Marquee"
import styles from "./Hero.module.css"

/* One promise, said the way an owner would say it. Easier is the lever:
   the owner explains how they work once, and the system does the chasing.
   No background art: the type and a real-looking product moment carry it. */

const FEED = [
  { time: "9:42 pm", channel: "Call", label: "Missed call", detail: "Text reply sent automatically", tone: "alert" },
  { time: "9:44 pm", channel: "SMS", label: "Enquiry answered", detail: "Prices, hours and the next free slot", tone: "neutral" },
  { time: "9:47 pm", channel: "Web", label: "Booked for Tuesday, 10:30", detail: "Confirmation sent", tone: "done" },
  { time: "Monday", channel: "WhatsApp", label: "Reminder sent", detail: "Reply 1 to confirm, 2 to reschedule", tone: "neutral" },
  { time: "Wednesday", channel: "SMS", label: "Review requested", detail: "Link to your Google profile", tone: "done" },
] as const

const TRADES = ["Dental clinics", "Roofing", "Aesthetics", "HVAC", "Physio", "Plumbing", "Skin clinics", "Electrical"]

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title" data-hero>
      <div className={styles.rules} aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => <span key={index} />)}
      </div>

      <div className={styles.inner}>
        <div className={styles.meta} data-hero-fade>
          <p>For clinics and home-service businesses</p>
          <p className={styles.metaRight}>Done-for-you enquiry systems<br />Working worldwide</p>
        </div>

        <h1 id="hero-title" className={styles.headline} data-hero-title>
          You pay for enquiries. Then they <em>slip away.</em>
        </h1>

        <div className={styles.lower}>
          <div className={styles.copy} data-hero-identity>
            <p className={styles.intro} data-hero-fade>
              Missed calls, slow replies, no-shows, forgotten quotes. I build one system that answers,
              books, reminds and follows up for you, then set it up and keep it running.
              <strong> Nothing new for you to learn or manage.</strong>
            </p>

            <div className={styles.actions} data-hero-fade>
              <Link className={styles.primaryAction} href="/contact" data-magnetic>
                <span className={styles.actionLabel}>
                  <span>Get a free enquiry audit</span>
                  <span aria-hidden="true">Get a free enquiry audit</span>
                </span>
              </Link>
              <Link className={styles.secondaryAction} href="#system">
                See how it works
              </Link>
            </div>
          </div>

          <figure className={styles.feed} aria-label="Example: one evening enquiry, handled from missed call to review" data-feed>
            <div className={styles.feedHeader}>
              <span>One enquiry, handled</span>
              <span className={styles.feedNote}>Example</span>
            </div>
            <ol className={styles.feedList}>
              {FEED.map((item) => (
                <li key={item.label} className={styles.feedItem} data-tone={item.tone} data-feed-item>
                  <span className={styles.feedTime}>{item.time}</span>
                  <span className={styles.feedBody}>
                    <strong>{item.label}</strong>
                    <span>{item.detail}</span>
                  </span>
                  <span className={styles.feedChannel}>{item.channel}</span>
                </li>
              ))}
            </ol>
            <div className={styles.feedProgress} aria-hidden="true"><span data-feed-progress /></div>
            <figcaption className={styles.feedCaption}>While you were with a patient, or up on a roof.</figcaption>
          </figure>
        </div>
      </div>

      <Marquee items={TRADES} label="Businesses I build for" />
    </section>
  )
}
