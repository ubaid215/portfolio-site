import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArticleLinks } from "@/components/marketing/ArticleLinks"
import { BarChart3, Check, ChefHat, ChevronDown, Clock, LayoutGrid, MenuSquare, ShieldCheck, Wallet } from "lucide-react"
import { JsonLd } from "@/components/seo/JsonLd"
import { createMetadata, PAGE_SEO, restaurantPageSchema } from "@/lib/seo"
import styles from "@/components/marketing/Landing.module.css"
import { RESTAURANT_PACKAGES as PACKAGES } from "@/lib/restaurant-packages"

export const metadata: Metadata = createMetadata({ ...PAGE_SEO.restaurants, image: "/images/projects/restaurant-pos/cover.png" })

// Three tiers so the middle option reads as the sensible default, each priced
// as a fixed amount rather than a range. Prices and terms need the owner's
// confirmation before outreach; see docs/restaurant-offer.md.

const PROBLEMS = [
  { icon: ChefHat, title: "Orders get lost between the counter and the kitchen", detail: "Shouted tickets and paper slips mean wrong dishes, remakes and waiting tables." },
  { icon: MenuSquare, title: "Menu changes take three edits and a reprint", detail: "The POS, the board and the website each hold their own copy of the menu." },
  { icon: BarChart3, title: "You find out what sold at the end of the month", detail: "No clear view of best sellers, slow hours or average spend until someone builds a spreadsheet." },
]

const PROMISES = [
  { title: "Fixed price", detail: "Agreed in writing before work starts. No hourly meter." },
  { title: "Pay as it works", detail: "30% to start, 40% at a working demo, 30% only once it runs in your restaurant." },
  { title: "You own it", detail: "Your code, your data, your hosting account. No per-terminal licence." },
  { title: "See it weekly", detail: "A working demo every week you can click through with your team." },
]

const STEPS = [
  { title: "Free 20-minute call", detail: "Walk me through a busy service. I point out where orders, menus and numbers leak, whether or not you hire me." },
  { title: "Fixed quote in two business days", detail: "A written scope, the package that fits, the price and a launch date." },
  { title: "Build with weekly demos", detail: "You test each piece on your own devices and tell me what your staff need changed." },
  { title: "Launch and train", detail: "We go live on a quiet day, train your team on a call, and I stay on hand for the fix period." },
]

const USD = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

const FAQS = [
  { question: "How much does a custom restaurant POS system cost?", answer: `Ubaid Dev charges a one-time fee of ${USD.format(PACKAGES[0].price)} USD for counter orders and a kitchen display. Table service with floor plans and billing costs ${USD.format(PACKAGES[1].price)}. Multi-location systems start at ${USD.format(PACKAGES[2].price)}. Hosting, payment processing and hardware are separate costs.` },
  { question: "How does a kitchen display work with the POS?", answer: "Staff enter an order at the till. The kitchen display shows the ticket and lets a cook mark items ready. That status goes back to the front of house. On a workflow call we can walk through a change to a pizza order during a rush and check how your team needs to handle it." },
  { question: "Can you connect online orders to the kitchen screen?", answer: "That depends on your ordering provider. I check whether it shares order details, changes and cancellations before quoting the integration. Bring the names of your ordering tools to the call." },
  { question: "Can customers order directly from my restaurant website?", answer: "Yes, with a separately scoped ordering flow. We agree on pickup or delivery, menu availability, payments and how the kitchen accepts an order. The first thing I check is whether your existing POS can receive those orders without staff retyping them." },
  { question: "How long does a restaurant POS take to launch?", answer: `Allow ${PACKAGES[0].timing.replace("Live in ", "")} for counter service, ${PACKAGES[1].timing.replace("Live in ", "")} for table service and ${PACKAGES[2].timing} for a multi-branch rollout. We test the order flow with your staff before switching over.` },
  { question: "Will it work on the tablets and screens we already have?", answer: "It runs in a modern web browser, so the tablets, laptops and screens you already own can usually be used. We check your devices on the first call before you commit." },
  { question: "How are card payments handled?", answer: "You can keep your existing card terminal and record payments in the system, or I connect a payment provider you choose. We decide this during scoping, because it affects fees and hardware." },
  { question: "What happens if the internet goes down?", answer: "The system needs a network connection. If your connection is unreliable, we plan for it during scoping, for example with a backup mobile connection, before anything goes live." },
  { question: "Can you work with us remotely?", answer: "Yes. I work remotely from Pakistan (UTC+5) with clients worldwide. Demos, setup and staff training happen over video calls, with overlap hours agreed at the start." },
  { question: "What does it cost after launch?", answer: "You pay your hosting provider directly. An optional care plan at $149 a month covers monitoring, backups, updates and small changes. There are no per-terminal fees." },
  { question: "Why not just use a subscription POS?", answer: "For many small restaurants, a subscription POS is the right choice, and I will tell you so on the call. Consider custom software when a specific workflow is missing. Compare setup, hardware, processing, support and recurring costs over the same period before deciding." },
]

export default function RestaurantsPage() {
  return (
    <div className={styles.page}>
      <JsonLd data={restaurantPageSchema(PACKAGES, FAQS)} />

      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="restaurants-title">
        <p className={styles.eyebrow}>For restaurants, cafés & takeaways</p>
        <h1 id="restaurants-title" className={styles.title}>Custom restaurant POS and kitchen display systems</h1>
        <p className={styles.lead}>
          I build point-of-sale software that sends orders from the counter to the kitchen and shows staff when food is ready. You own the code and pay no per-terminal licence fees.
        </p>
        <div className={styles.actions}>
          <Link href="/book" className={styles.primary} data-track="book_call_click" data-track-label="restaurants_hero">
            Book a free 20-minute workflow check          </Link>
          <Link href="#packages" className={styles.secondary}>See packages and prices</Link>
        </div>
        <ul className={styles.rail}>
          <li><Wallet size={16} aria-hidden="true" />Fixed price from {USD.format(PACKAGES[0].price)}</li>
          <li><Clock size={16} aria-hidden="true" />Live in as little as 3 weeks</li>
          <li><ShieldCheck size={16} aria-hidden="true" />Final 30% paid once it runs in your restaurant</li>
        </ul>
      </section>

      <section className={`${styles.container} ${styles.section}`} aria-labelledby="restaurants-problems">
        <div className={styles.sectionHeader}>
          <h2 id="restaurants-problems" className={styles.sectionTitle}>Where do orders get delayed?</h2>
          <p>Each of these costs you remakes, slow tables or decisions made on guesswork. They all come from the same cause: your tools do not share one source of truth.</p>
        </div>
        <ul className={styles.grid}>
          {PROBLEMS.map(({ icon: Icon, title, detail }) => (
            <li key={title} className={styles.card}><span className={styles.cardIcon}><Icon size={18} aria-hidden="true" /></span><h3>{title}</h3><p>{detail}</p></li>
          ))}
        </ul>
      </section>

      <section className={`${styles.container} ${styles.section}`} aria-labelledby="restaurants-proof">
        <div className={styles.proof}>
          <div className={styles.proofImage}>
            <Image src="/images/projects/restaurant-pos/cover.png" alt="The restaurant POS order screen from a delivered project" fill sizes="(max-width: 999px) 90vw, 50vw" />
          </div>
          <div className={styles.proofCopy}>
            <p className={styles.eyebrow}>Built for a real restaurant</p>
            <h2 id="restaurants-proof" className={styles.sectionTitle}>From the till to the kitchen.</h2>
            <p>
              I built a shared order system for a restaurant whose floor and kitchen used separate tools.
              A server adds dishes to a table, the kitchen marks them ready and the floor team sees the update.
              Explore the ordering screen, menu and sales dashboard in the case study.
            </p>
            <div className={styles.actions}>
              <Link href="/work/restaurant-pos" className={styles.secondary}>Read the case study</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="packages" className={`${styles.container} ${styles.section}`} aria-labelledby="restaurants-packages">
        <div className={styles.sectionHeader}>
          <h2 id="restaurants-packages" className={styles.sectionTitle}>Restaurant POS packages and pricing</h2>
          <p>Every package is a one-time fixed price, not a monthly subscription. Not sure which fits? The free call ends with a recommendation.</p>
        </div>
        <div className={styles.tiers}>
          {PACKAGES.map((item) => (
            <article key={item.name} className={`${styles.tier} ${"featured" in item ? styles.featured : ""}`} aria-labelledby={`package-${item.price}`}>
              {"featured" in item && <span className={styles.badge}>Recommended</span>}
              <h3 id={`package-${item.price}`}>{item.name}</h3>
              <p className={styles.tierFor}>{item.description}</p>
              <p className={styles.price}>{"from" in item && <small>from</small>}{USD.format(item.price)}<small>one-time</small></p>
              <p className={styles.timing}>{item.timing}</p>
              <ul className={styles.checks}>
                {item.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}
              </ul>
              <Link href="/book" className={"featured" in item ? styles.primary : styles.secondary} data-track="book_call_click" data-track-label={`package_${item.name.toLowerCase().replace(/\s+/g, "_")}`}>
                Talk about {item.name}              </Link>
            </article>
          ))}
        </div>
        <p className={styles.footnote}>
          Optional care plan after the fix period: $149/month for monitoring, backups, updates and small changes. Hosting is billed to you directly by the provider.
          Hardware and card processing fees are separate and stay with the providers you choose.
        </p>
      </section>

      <section className={`${styles.container} ${styles.section}`} aria-label="How the risk is shared">
        <ul className={styles.promise}>
          {PROMISES.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>)}
        </ul>
      </section>

      <section className={`${styles.container} ${styles.section}`} aria-labelledby="restaurants-steps">
        <div className={styles.sectionHeader}>
          <h2 id="restaurants-steps" className={styles.sectionTitle}>From first call to first service.</h2>
          <p>You talk directly to the person building it, from the first call to the day you go live.</p>
        </div>
        <ol className={styles.steps}>
          {STEPS.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.detail}</p></li>)}
        </ol>
      </section>

      <section className={`${styles.container} ${styles.section}`} aria-labelledby="restaurants-faq">
        <div className={styles.sectionHeader}><h2 id="restaurants-faq" className={styles.sectionTitle}>Restaurant POS costs and integrations</h2></div>
        <div className={styles.faq}>
          {FAQS.map((faq) => <details key={faq.question}><summary><span>{faq.question}</span><ChevronDown size={20} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}
        </div>

        <div className={styles.actions}>
          <Link href="/restaurant-website-design" className={styles.secondary}>Restaurant websites, menus and reservations</Link>
        </div>
        <ArticleLinks service="/restaurant-website-design" />
        <div className={styles.closing}>
          <div>
            <h2>Walk me through one busy shift.</h2>
            <p>Free, no obligation. If a subscription POS suits you better, I will tell you which questions to ask its sales team.</p>
          </div>
          <Link href="/book" className={styles.primary} data-track="book_call_click" data-track-label="restaurants_closing">
            <LayoutGrid size={18} aria-hidden="true" />Book your workflow check
          </Link>
        </div>
      </section>
    </div>
  )
}
