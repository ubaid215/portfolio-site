import Image from "next/image"
import Link from "next/link"
import { ArticleLinks } from "@/components/marketing/ArticleLinks"
import { Check, ChevronDown } from "lucide-react"

import type { NichePage } from "@/lib/niches"
import { NICHE_PROMISES } from "@/lib/niches"
import { NicheMotion } from "./NicheMotion"
import styles from "./Landing.module.css"
import niche from "./NicheLanding.module.css"

/* One layout for every niche page: problem, system, who does what, proof,
   process, questions. The data file holds the wording for each audience. */
export function NicheLanding({ page }: { page: NichePage }) {
  const track = page.slug.replaceAll("-", "_")
  const restaurant = page.slug === "restaurant-website-design"
  const website = page.slug.endsWith("-website-design")
  const industry = page.slug.split("-")[0]

  return (
    <NicheMotion>
    <div className={`${styles.page} ${website ? niche.editorial : ""}`}>
      <section className={`${styles.container} ${styles.hero} ${website ? niche.cover : ""}`} aria-labelledby={`${page.slug}-title`}>
        <div className={website ? niche.copy : undefined}>
          <ol className={styles.breadcrumbs} aria-label="Breadcrumb">
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">{page.label}</li>
          </ol>
          <p className={styles.eyebrow}>{page.eyebrow}</p>
          <h1 id={`${page.slug}-title`} className={styles.title}>{page.title}</h1>
          <p className={styles.lead}>{page.lead}</p>
          <div className={styles.actions}>
            <Link href="/audit" className={styles.primary} data-track="audit_click" data-track-label={`${track}_hero`}>
              Get a free visibility audit
            </Link>
            <Link href="#system" className={styles.secondary}>See how it works</Link>
          </div>
          <ul className={styles.rail}>
            {page.rail.map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}
          </ul>
        </div>
        {website && (
          <div className={niche.art} data-hero-art="">
            <Image
              src={`/images/studio/${industry}.webp`} alt=""
              width={1254} height={414}
              sizes="(max-width: 900px) 137vw, (max-width: 1600px) 75vw, 1200px"
              preload
            />
          </div>
        )}
      </section>

      <section className={`${styles.container} ${styles.section}`} aria-labelledby={`${page.slug}-problems`}>
        <div className={styles.sectionHeader}>
          <h2 id={`${page.slug}-problems`} className={styles.sectionTitle} data-split>{page.problemsTitle}</h2>
          <p>{page.problemsIntro}</p>
        </div>
        <ul className={`${styles.grid} ${niche.four}`} data-reveal-group>
          {page.problems.map(({ icon: Icon, title, detail }) => (
            <li key={title} className={styles.card} data-reveal>
              <span className={styles.cardIcon}><Icon size={18} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
        {page.slug === "home-services" && (
          <div className={styles.actions}>
            <Link href="/roofing-website-design" className={styles.secondary}>Roofing website design</Link>
            <Link href="/hvac-website-design" className={styles.secondary}>HVAC website design</Link>
          </div>
        )}
      </section>

      <section id="system" className={`${styles.container} ${styles.section} ${niche.anchor}`} aria-labelledby={`${page.slug}-system`}>
        <div className={styles.sectionHeader}>
          <h2 id={`${page.slug}-system`} className={styles.sectionTitle} data-split>{page.systemTitle}</h2>
          <p>{page.systemIntro}</p>
        </div>
        <ul className={niche.system} data-reveal-group>
          {page.system.map(({ icon: Icon, title, detail }) => (
            <li key={title} data-reveal>
              <span className={styles.cardIcon}><Icon size={18} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ul>

        <div className={niche.split} data-reveal-group>
          <div className={niche.side} data-reveal>
            <h3>Your part</h3>
            <ul>{page.yourPart.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className={`${niche.side} ${niche.mine}`} data-reveal>
            <h3>My part</h3>
            <ul>{page.myPart.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className={`${styles.container} ${styles.section}`} aria-label="How working together is set up">
        <ul className={styles.promise}>
          {NICHE_PROMISES.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>)}
        </ul>
      </section>

      <section className={`${styles.container} ${styles.section}`} aria-labelledby={`${page.slug}-proof`}>
        <div className={styles.proof}>
          <div className={styles.proofImage} data-reveal>
            <Image
              src={restaurant ? "/images/projects/restaurant-pos/cover.png" : "/images/services/tax.webp"}
              alt={restaurant ? "Restaurant point-of-sale project" : "Tax firm websites on desktop and mobile"}
              fill
              sizes="(max-width: 999px) 90vw, 50vw"
            />
          </div>
          <div className={styles.proofCopy}>
            <p className={styles.eyebrow}>{website ? "Related work" : "Recent work"}</p>
            <h2 id={`${page.slug}-proof`} className={styles.sectionTitle} data-split>{page.proofTitle}</h2>
            <p>{page.proofBody}</p>
            <div className={styles.actions}>
              <Link href={restaurant ? "/work/restaurant-pos" : "/work/tax-websites"} className={styles.secondary}>
                {restaurant ? "Restaurant POS project" : "Tax firm websites"}
              </Link>
              <Link href="/work" className={styles.secondary}>All projects</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.container} ${styles.section}`} aria-labelledby={`${page.slug}-steps`}>
        <div className={styles.sectionHeader}>
          <h2 id={`${page.slug}-steps`} className={styles.sectionTitle} data-split>How it works.</h2>
          <p>You talk directly to the person building it, from the first audit to long after launch.</p>
        </div>
        <ol className={`${styles.steps} ${niche.plain}`} data-reveal-group>
          {page.steps.map((step) => <li key={step.title} data-reveal><h3>{step.title}</h3><p>{step.detail}</p></li>)}
        </ol>
      </section>

      <section className={`${styles.container} ${styles.section}`} aria-labelledby={`${page.slug}-faq`}>
        <div className={styles.sectionHeader}>
          <h2 id={`${page.slug}-faq`} className={styles.sectionTitle} data-split>{website ? `${page.label} FAQs` : page.slug === "home-services" ? "Contractor website pricing and local SEO" : "Questions owners ask first."}</h2>
        </div>
        <div className={styles.faq}>
          {page.faqs.map((faq) => (
            <details key={faq.question}>
              <summary><span>{faq.question}</span><ChevronDown size={20} aria-hidden="true" /></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>

        {website && (
          <div className={styles.actions}>
            <Link href="/services#pricing" className={styles.secondary}>Compare website packages</Link>
            <Link href={restaurant ? "/restaurants" : "/home-services"} className={styles.secondary}>
              {restaurant ? "Restaurant POS and kitchen displays" : "Local SEO for contractors"}
            </Link>
          </div>
        )}
        {page.slug === "home-services" && (
          <div className={styles.actions}>
            <Link href="/services#pricing" className={styles.secondary}>Compare website packages</Link>
            <Link href="/services/website-development" className={styles.secondary}>Website scope and handover</Link>
          </div>
        )}
        {website && <ArticleLinks service={`/${page.slug}`} />}
        <div className={styles.closing} data-reveal>
          <div>
            <h2>{page.closingTitle}</h2>
            <p>{page.closingBody}</p>
          </div>
          <Link href="/audit" className={styles.primary} data-track="audit_click" data-track-label={`${track}_closing`}>
            Get my free audit
          </Link>
        </div>
      </section>
    </div>
    </NicheMotion>
  )
}
