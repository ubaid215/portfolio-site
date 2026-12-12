import Link from "next/link"
import styles from "./Audience.module.css"

/* Same system, two vocabularies: a dentist reads "patients", a roofer reads "jobs". */
const DOORS = [
  {
    id: "clinics",
    label: "Clinics",
    kinds: "Dental · Aesthetics · Skin · Physio",
    title: "Fill the chair. Cut the no‑shows.",
    points: [
      "Every call and WhatsApp answered, even after hours",
      "Online booking with reminders patients actually read",
      "Recall messages that bring patients back",
      "More Google reviews from happy patients",
    ],
    cta: "See the clinic system",
  },
  {
    id: "home-services",
    label: "Home services",
    kinds: "Roofing · HVAC · Plumbing · Electrical",
    title: "Answer every call. Win more quotes.",
    points: [
      "Missed calls get a text back before they ring a competitor",
      "Quote requests captured with photos and details",
      "Follow-ups that chase quotes so you don't have to",
      "Reviews and local search that bring the next job in",
    ],
    cta: "See the home-services system",
  },
]

export function Audience() {
  return (
    <section className={styles.section} aria-labelledby="audience-heading">
      <div className={styles.container}>
        <h2 id="audience-heading" className={styles.heading} data-split>Built for businesses where every enquiry counts.</h2>

        <div className={styles.doors} data-reveal-group>
          {DOORS.map((door) => (
            <article key={door.id} className={styles.door} aria-labelledby={`door-${door.id}`} data-reveal>
              <p className={styles.label}>{door.label}</p>
              <p className={styles.kinds}>{door.kinds}</p>
              <h3 id={`door-${door.id}`}>{door.title}</h3>
              <ul>{door.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <Link href={`/${door.id}`} className={styles.link}>{door.cta}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
