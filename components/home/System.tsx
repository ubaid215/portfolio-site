import Link from "next/link"
import styles from "./System.module.css"

/* Easier is the promise, so the section shows both halves of the work:
   what the system does, and how little of it lands on the owner. */
const PARTS = [
  { title: "Get found", body: "A fast website and a complete Google profile, so the right people pick you, not the next result." },
  { title: "Answer every enquiry", body: "Calls, WhatsApp, Instagram and forms arrive in one inbox. Missed calls get an instant text back." },
  { title: "Book it", body: "Customers choose a time or request a quote online, without the back-and-forth." },
  { title: "Remind and follow up", body: "Automatic reminders before appointments and polite nudges after quotes, so fewer go quiet." },
  { title: "Earn the review", body: "Happy customers get a review link at the right moment, so your Google rating keeps growing." },
]

const YOUR_PART = [
  "One conversation about how your business runs",
  "Approve the plan",
  "Use it, and tell me what to improve",
]

const MY_PART = [
  "Build the website and set up your Google profile",
  "Connect your phone, WhatsApp, Instagram and forms",
  "Set up booking, reminders, follow-ups and review requests",
  "Train your team in plain language",
  "Keep it running and improve it after launch",
]

export function System() {
  return (
    <section id="system" className={styles.section} aria-labelledby="system-heading">
      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.header}>
            <div className={styles.sticky}>
              <p className={styles.eyebrow}>The fix</p>
              <h2 id="system-heading" className={styles.heading} data-split>
                One system. One person. <em>Nothing for you to manage.</em>
              </h2>
              <p className={styles.lead} data-reveal>
                Instead of five tools and three freelancers, you get one connected system,
                built and looked after by the person who made it.
              </p>
            </div>
          </div>

          <div className={styles.partsWrap} data-system-parts>
            <span className={styles.rail} aria-hidden="true"><span data-system-progress /></span>
            <ol className={styles.parts}>
              {PARTS.map((part) => (
                <li key={part.title} className={styles.part} data-system-part>
                  <h3>{part.title}</h3>
                  <p>{part.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className={styles.split} data-reveal-group>
          <div className={styles.side} data-reveal>
            <h3>Your part</h3>
            <ul>{YOUR_PART.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className={`${styles.side} ${styles.mine}`} data-reveal>
            <h3>My part</h3>
            <ul>{MY_PART.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>

        <div className={styles.footer}>
          <p>You own everything: the website, the data and the accounts.</p>
          <Link href="/contact" className={styles.cta}>Get a free enquiry audit</Link>
        </div>
      </div>
    </section>
  )
}
