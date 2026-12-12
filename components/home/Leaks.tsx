import Link from "next/link"
import styles from "./Leaks.module.css"

/* The mirror: the owner should recognise their own week in these moments.
   Each card shows the leak as it looks on a screen, not as an icon. */
const LEAKS = [
  {
    kind: "call",
    title: "The phone rings while you're busy",
    body: "You're with a patient or up a ladder. The call goes to voicemail, and the caller rings the next business on Google.",
  },
  {
    kind: "inbox",
    title: "Enquiries land everywhere",
    body: "WhatsApp, Instagram, the website form, email. Nobody owns the reply, so some never get one.",
  },
  {
    kind: "quote",
    title: "Bookings and quotes go quiet",
    body: "No reminder before the appointment, no follow-up after the quote. People forget, and the slot or the job is gone.",
  },
  {
    kind: "search",
    title: "Google sends them elsewhere",
    body: "A thin listing and a handful of reviews. The business down the road looks safer, even when you're better.",
  },
] as const

function Vignette({ kind }: { kind: (typeof LEAKS)[number]["kind"] }) {
  if (kind === "call") {
    return (
      <div className={styles.vignette} data-vignette>
        <div className={styles.chip} data-tone="alert"><b>Missed call</b><span>Unknown number</span></div>
        <div className={styles.chip} data-tone="muted"><b>Voicemail</b><span>No message left</span></div>
      </div>
    )
  }
  if (kind === "inbox") {
    return (
      <div className={styles.vignette} data-vignette>
        <div className={styles.chip}><b>WhatsApp</b><span>&ldquo;How much is whitening?&rdquo;</span><em>Unread</em></div>
        <div className={styles.chip}><b>Instagram</b><span>&ldquo;Open on Saturdays?&rdquo;</span><em>Unread</em></div>
        <div className={styles.chip}><b>Web form</b><span>&ldquo;Need a quote&rdquo;</span><em>Unread</em></div>
      </div>
    )
  }
  if (kind === "quote") {
    return (
      <div className={styles.vignette} data-vignette>
        <div className={styles.chip} data-tone="muted"><b>Quote sent</b><span>Roof repair, Monday</span></div>
        <div className={styles.chip} data-tone="alert"><b>No reply</b><span>No follow-up scheduled</span></div>
      </div>
    )
  }
  return (
    <div className={styles.vignette} data-vignette>
      <div className={styles.search}><span>dentist near me</span></div>
      <div className={styles.chip}><b>Bright Smile Dental</b><span>Lots of recent reviews</span></div>
      <div className={styles.chip} data-tone="muted"><b>Your clinic</b><span>A few old reviews</span></div>
    </div>
  )
}

export function Leaks() {
  return (
    <section className={styles.section} aria-labelledby="leaks-heading">
      <div className={styles.container}>
        <p className={styles.eyebrow}>Where enquiries leak</p>
        <h2 id="leaks-heading" className={styles.statement} data-scroll-words>
          Most businesses don&apos;t need more leads. They need to stop losing the ones they already get.
        </h2>
      </div>

      <div className={styles.pin} data-leaks-pin>
        <div className={styles.viewport} data-leaks-viewport>
          <ul className={styles.track} data-leaks-track>
            {LEAKS.map((leak) => (
              <li key={leak.title} className={styles.card} data-leaks-card>
                <Vignette kind={leak.kind} />
                <div className={styles.cardText}>
                  <h3>{leak.title}</h3>
                  <p>{leak.body}</p>
                </div>
              </li>
            ))}
            <li className={`${styles.card} ${styles.endCard}`} data-leaks-card>
              <p className={styles.endKicker}>Four leaks, one cause</p>
              <h3>Your tools don&apos;t talk to each other. One system fixes all four.</h3>
              <Link href="#system" className={styles.endLink}>See the system</Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
