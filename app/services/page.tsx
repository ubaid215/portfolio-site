import type { CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Check, ChevronDown, FileText, Mail, Search, Sparkles, UserRound } from "lucide-react"
import { ServicesMotion } from "@/components/services/ServicesMotion"
import { JsonLd } from "@/components/seo/JsonLd"
import { SERVICE_FAQS } from "@/lib/faqs"
import { servicesPageSchema } from "@/lib/seo"
import { SERVICE_OFFERINGS } from "@/lib/services"
import { getServicePage } from "@/lib/service-pages"
import { PROJECTS } from "@/lib/projects"
import styles from "./page.module.css"

type Tone = "cardPaper" | "cardTint" | "cardInk"
type ServiceId = (typeof SERVICE_OFFERINGS)[number]["id"]

/** Visual and tone for each service card on the horizontal track. */
const SERVICE_VISUALS: Record<ServiceId, { tone: Tone; image?: { src: string; alt: string } ; visual?: "flow" | "assistant" | "search" }> = {
  "website-development": { tone: "cardPaper", image: { src: "/images/services/palan.webp", alt: "The Palan IT Consultants website on a desktop, laptop, tablet and phone" } },
  "saas-development": { tone: "cardInk", image: { src: "/images/services/school.webp", alt: "The school management system dashboards on a laptop, tablet and phone" } },
  "ai-automation": { tone: "cardTint", visual: "flow" },
  "generative-ai": { tone: "cardPaper", visual: "assistant" },
  seo: { tone: "cardInk", visual: "search" },
  "digital-marketing": { tone: "cardTint", image: { src: "/images/services/tax.webp", alt: "A tax firm website shown on a laptop, tablet and phone" } },
}

const BUILDS = [
  { slug: "ecommerce-platform", label: "Commerce", title: "E-commerce platform & CMS", image: "/images/services/ecommerce.webp", alt: "The e-commerce storefront and product dashboard on laptop, tablet and phone" },
  { slug: "restaurant-pos", label: "Hospitality", title: "Restaurant POS & kitchen display", image: "/images/services/restaurant.webp", alt: "The restaurant website, POS and kitchen screens across devices" },
  { slug: "school-management", label: "Education", title: "School management system", image: "/images/services/school.webp", alt: "School management dashboards on a laptop, tablet and phone" },
  { slug: "tax-websites", label: "Professional services", title: "Tax firm websites", image: "/images/services/tax.webp", alt: "A tax firm website across laptop, tablet and phone" },
]

const PROCESS = [
  { title: "Understand", detail: "Your goals, audience and the way your business works.", deliverable: "A shared brief" },
  { title: "Shape", detail: "Priorities, scope and an experience we can agree on.", deliverable: "A practical plan" },
  { title: "Build & review", detail: "Working features, useful feedback and visible progress.", deliverable: "Demos you can review" },
  { title: "Launch & hand over", detail: "Deployment, ownership, documentation and the next step.", deliverable: "A considered release" },
]

const BUDGETS = [
  { name: "Business websites", amount: 900, timing: "2–5 weeks" },
  { name: "Restaurant POS & kitchen systems", amount: 1490, timing: "3–6 weeks" },
  { name: "Dashboards & internal tools", amount: 900, timing: "3–7 weeks" },
  { name: "Booking & operations systems", amount: 1200, timing: "4–8 weeks" },
  { name: "SaaS & product MVPs", amount: 2500, timing: "6–14 weeks" },
  { name: "AI automation & digital growth", amount: null, timing: "Agreed around the brief" },
]

function RollingText({ text }: { text: string }) {
  return <span className={styles.roll}><span>{text}</span><span aria-hidden="true">{text}</span></span>
}

function HeadingLine({ children }: { children: string }) {
  return <span className={styles.headingLine}><span data-services-line>{children}</span></span>
}

function FlowVisual() {
  const steps = [
    { icon: Mail, title: "An enquiry arrives" },
    { icon: FileText, title: "Context is gathered" },
    { icon: Sparkles, title: "AI drafts a reply" },
    { icon: UserRound, title: "Your team reviews" },
    { icon: Check, title: "The workflow continues" },
  ]
  return (
    <figure className={styles.flowVisual}>
      <figcaption>Example: an enquiry follow-up</figcaption>
      <ol>{steps.map(({ icon: Icon, title }) => <li key={title}><span><Icon size={16} aria-hidden="true" /></span>{title}</li>)}</ol>
    </figure>
  )
}

function AssistantVisual() {
  return (
    <figure className={styles.assistantVisual}>
      <figcaption>Example: a knowledge assistant</figcaption>
      <p className={styles.bubbleUser}>What is our refund window for annual plans?</p>
      <p className={styles.bubbleBot}>Annual plans can be refunded within 30 days of purchase.<span>Source: Billing policy, section 4</span></p>
      <p className={styles.bubbleNote}><Sparkles size={14} aria-hidden="true" />Grounded in your documents, with sources</p>
    </figure>
  )
}

function SearchVisual() {
  return (
    <figure className={styles.searchVisual}>
      <figcaption>An example discovery journey</figcaption>
      <div className={styles.searchQuery}><Search size={16} aria-hidden="true" /><span>dentist near me open saturday</span></div>
      <div className={styles.searchResult}>
        <span>yourclinic.com › saturday-appointments</span>
        <strong>Saturday dental appointments</strong>
        <p>Clear answers, opening hours and an easy way to book.</p>
      </div>
      <ol className={styles.searchJourney}><li>Found</li><li>Trusted</li><li>Chosen</li></ol>
    </figure>
  )
}

export default function ServicesPage() {
  return (
    <ServicesMotion className={styles.page}>
      <JsonLd data={servicesPageSchema(SERVICE_FAQS)} />

      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="services-heading" data-services-hero>
        <div className={styles.heroCopy}>
          <h1 id="services-heading" className={styles.heroHeading} aria-label="Get found. Look trusted. Get chosen.">
            <span className={styles.heroLine}><span>Get found.</span></span>
            <span className={styles.heroLine}><span>Look trusted.</span></span>
            <span className={styles.heroLine}><span>Get <em className={styles.heroAccent}>chosen.</em></span></span>
          </h1>
          <p className={styles.heroLead}>I design your brand, build your website and set up SEO for Google and AI search, so the people looking for you find you and choose you. When you need more, I build the software and automation behind it.</p>
          <div className={styles.heroActions}>
            <Link href="/book" className={styles.primaryAction}><RollingText text="Book a free call" /><ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link href="#services" className={styles.textLink}><RollingText text="Explore the services" /></Link>
          </div>
        </div>
        <div className={styles.heroStage} aria-label="Recent websites and software">
          <figure className={`${styles.heroCard} ${styles.heroCardBack}`} data-services-hero-card="back">
            <Image src="/images/services/restaurant.webp" alt="Restaurant website and POS across devices" fill sizes="(max-width: 900px) 70vw, 30vw" />
          </figure>
          <figure className={`${styles.heroCard} ${styles.heroCardMid}`} data-services-hero-card="mid">
            <Image src="/images/services/ecommerce.webp" alt="E-commerce storefront and dashboard across devices" fill sizes="(max-width: 900px) 70vw, 30vw" />
          </figure>
          <figure className={`${styles.heroCard} ${styles.heroCardFront}`} data-services-hero-card="front">
            <Image src="/images/services/palan.webp" alt="The Palan IT Consultants website across devices" fill priority sizes="(max-width: 900px) 85vw, 40vw" />
            <figcaption><span>Palan IT Consultants</span><span>Brand &amp; website</span></figcaption>
          </figure>
          <svg className={styles.badge} viewBox="0 0 200 200" aria-hidden="true" data-services-badge>
            <defs><path id="services-badge-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
            <circle cx="100" cy="100" r="99" className={styles.badgeDisc} />
            <g className={styles.badgeRing}><animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="20s" repeatCount="indefinite" /><text className={styles.badgeText}><textPath href="#services-badge-path" textLength="486" lengthAdjust="spacing">BUILD ✦ GROW ✦ AUTOMATE ✦ BUILD ✦ GROW ✦ AUTOMATE ✦</textPath></text></g>
            <path d="M88 112 L112 88 M94 88 H112 V106" className={styles.badgeArrow} />
          </svg>
        </div>
      </section>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerRow} data-services-ticker="left">
          {Array.from({ length: 2 }).map((_, i) => <span key={i}>Brand design <i>✦</i> Websites <i>✦</i> SaaS <i>✦</i> AI automation <i>✦</i> SEO &amp; AI search <i>✦</i> Digital marketing <i>✦</i>&nbsp;</span>)}
        </div>
      </div>

      <section id="services" className={styles.track} aria-labelledby="services-track-heading" data-services-track>
        <div className={styles.trackPin} data-services-pin>
          <div className={`${styles.container} ${styles.trackHeader}`}>
            <div>
              <h2 id="services-track-heading" className={styles.sectionHeading} aria-label="Pick what you need now. Add the rest later."><HeadingLine>Pick what you need now.</HeadingLine><HeadingLine>Add the rest later.</HeadingLine></h2>
            </div>
          </div>
          <ol className={styles.trackList} data-services-rail>
            {SERVICE_OFFERINGS.map((service) => {
              const { tone, image, visual } = SERVICE_VISUALS[service.id]
              const hasPage = Boolean(getServicePage(service.id))
              return (
                <li key={service.id} id={service.id} className={`${styles.serviceCard} ${styles[tone]}`} data-services-card>
                  <div className={styles.serviceTop}>
                    <span className={styles.serviceFlow}>{service.flowLabel}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p className={styles.serviceLead}>{service.description}</p>
                  <ul className={styles.chips}>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
                  <div className={styles.serviceVisual}>
                    {image ? <div className={styles.serviceImage}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 900px) 85vw, 34vw" /></div>
                      : visual === "flow" ? <FlowVisual /> : visual === "assistant" ? <AssistantVisual /> : <SearchVisual />}
                  </div>
                  <Link href={hasPage ? `/services/${service.id}` : "/contact"} className={styles.serviceLink}>
                    <RollingText text={hasPage ? "Prices, scope & examples" : `Discuss ${service.title.toLowerCase().replace(/\bai\b/g, "AI")}`} />
                    <span className={styles.serviceArrow}><ArrowUpRight size={18} aria-hidden="true" /></span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className={styles.builds} aria-labelledby="services-builds-heading">
        <div className={`${styles.container} ${styles.buildsLayout}`}>
          <div className={styles.buildsIntro}>
            <h2 id="services-builds-heading" className={styles.sectionHeading} aria-label="Real products. Every screen."><HeadingLine>Real products.</HeadingLine><HeadingLine>Every screen.</HeadingLine></h2>
            <p>Websites and software I designed and built, from the storefront customers see to the dashboards the team uses.</p>
            <div className={styles.buildsFrame} aria-hidden="true">
              {BUILDS.map((build, index) => (
                <div key={build.slug} className={styles.buildsImage} data-services-build-image style={{ "--i": index } as CSSProperties}>
                  <Image src={build.image} alt="" fill sizes="(max-width: 900px) 90vw, 45vw" />
                </div>
              ))}
            </div>
          </div>
          <ol className={styles.buildsList}>
            {BUILDS.map((build) => {
              const project = PROJECTS.find((item) => item.slug === build.slug)
              return (
                <li key={build.slug} data-services-build>
                  <Link href={`/work/${build.slug}`} className={styles.buildRow} aria-label={`Explore the ${build.title} case study`}>
                    <span className={styles.buildCopy}><span className={styles.buildLabel}>{build.label}{project ? ` · ${project.year}` : ""}</span><span className={styles.buildTitle}>{build.title}</span></span>
                    <span className={styles.buildThumb}><Image src={build.image} alt={build.alt} fill sizes="90vw" /></span>
                    <span className={styles.serviceArrow}><ArrowUpRight size={18} aria-hidden="true" /></span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className={styles.processBand} aria-labelledby="services-process-heading" data-services-process>
        <div className={styles.container}>
          <div className={styles.processHeader}>
            <h2 id="services-process-heading" className={styles.sectionHeading} aria-label="A clear way forward."><HeadingLine>A clear way forward.</HeadingLine></h2>
            <p>One direct working relationship. Clear priorities, working demos and decisions you can follow.</p>
          </div>
          <div className={styles.processLine} aria-hidden="true"><span data-services-process-progress /></div>
          <ol className={styles.processSteps}>
            {PROCESS.map((step, index) => (
              <li key={step.title} data-services-step>
                <span className={styles.stepDot} aria-hidden="true" />
                <span className={styles.stepIndex}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
                <span className={styles.deliverable}>{step.deliverable}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.container} ${styles.budgetSection}`} aria-labelledby="services-budget-heading">
        <div className={styles.budgetIntro}>
          <h2 id="services-budget-heading" className={styles.sectionHeading} aria-label="A starting point for the conversation."><HeadingLine>A starting point</HeadingLine><HeadingLine>for the conversation.</HeadingLine></h2>
          <p>The build should fit the goal and the budget. These starting estimates give us a place to begin; the final quote and timeline follow the agreed scope.</p>
          <div className={styles.budgetLinks}>
            <Link href="/contact" className={styles.textLink}><RollingText text="Discuss your budget" /></Link>
            <Link href="/restaurants" className={styles.textLink}><RollingText text="See the restaurant packages" /></Link>
          </div>
        </div>
        <ul className={styles.budgetGrid} data-services-stagger>
          {BUDGETS.map((budget, index) => (
            <li key={budget.name} className={`${styles.budgetCard} ${index === 0 ? styles.budgetFeature : ""}`}>
              <span className={styles.budgetName}>{budget.name}</span>
              <span className={styles.budgetPrice}>
                {budget.amount === null ? "Quoted by scope" : <><small>From</small> $<span data-services-price={budget.amount}>{budget.amount.toLocaleString("en-US")}</span></>}
              </span>
              <span className={styles.budgetTiming}>{budget.timing}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.container} ${styles.faqSection}`} aria-labelledby="services-faq-heading">
        <div className={styles.faqIntro}>
          <h2 id="services-faq-heading" className={styles.sectionHeading} aria-label="A little more clarity."><HeadingLine>A little more</HeadingLine><HeadingLine>clarity.</HeadingLine></h2>
        </div>
        <div className={styles.faqList} data-services-stagger>
          {SERVICE_FAQS.map((faq) => <details key={faq.question} className={styles.faqDetail}><summary><span>{faq.question}</span><ChevronDown size={21} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="services-invitation">
        <div className={`${styles.container} ${styles.closingInner}`}>
          <h2 id="services-invitation" className={styles.closingHeading} aria-label="Tell me the goal. We'll find the right first step."><HeadingLine>Tell me the goal.</HeadingLine><HeadingLine>We&apos;ll find the right</HeadingLine><HeadingLine>first step.</HeadingLine></h2>
          <p className={styles.closingCopy} data-services-reveal>Book a free 20-minute call. You&apos;ll leave with a clear next step, whether or not we work together.</p>
          <div className={styles.closingActions} data-services-reveal>
            <Link href="/book" className={styles.lightAction}><RollingText text="Book a free call" /><ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link href="/contact" className={styles.closingLink}><RollingText text="Or send a message" /></Link>
          </div>
        </div>
      </section>
    </ServicesMotion>
  )
}
