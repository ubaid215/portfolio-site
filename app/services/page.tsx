import { Offers } from "./Offers"
import type { CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Check, FileText, Mail, Search, Sparkles, UserRound } from "lucide-react"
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
  "website-development": { tone: "cardPaper", image: { src: "/images/services/tax.webp", alt: "Tax firm websites on a desktop, laptop, tablet and phone" } },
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
  { title: "Shape", detail: "Agree on deliverables, payment milestones and what success looks like.", deliverable: "A fixed written quote" },
  { title: "Build & review", detail: "Try the key tasks yourself and flag changes before launch.", deliverable: "Demos you can review" },
  { title: "Launch & hand over", detail: "I test the live system with you and show your team how to use it.", deliverable: "Files, access and instructions" },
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
      <div className={styles.cursor} data-services-cursor aria-hidden="true"><span>View</span></div>

      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="services-heading" data-services-hero>
        <div className={styles.heroCopy}>
          <h1 id="services-heading" className={styles.heroHeading} aria-label="Get found. Book work. Save time.">
            <span className={styles.heroLine}><span>Get found.</span></span>
            <span className={styles.heroLine}><span>Book work.</span></span>
            <span className={styles.heroLine}><span>Save <em className={styles.heroAccent}>time.</em></span></span>
          </h1>
          <p className={styles.heroLead} data-services-split="hero">I build websites that help customers request a quote, booking tools that follow up while you work, and dashboards that keep your team on the same page.</p>
          <div className={styles.heroActions}>
            <Link href="/book" className={styles.primaryAction}><RollingText text="Book a free call" /><ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link href="#pricing" className={styles.textLink}><RollingText text="Compare packages" /></Link>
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
            <Image src="/images/services/tax.webp" alt="Tax firm websites across devices" fill priority sizes="(max-width: 900px) 85vw, 40vw" />
            <figcaption><span>Tax firms</span><span>Service websites</span></figcaption>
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
          {Array.from({ length: 2 }).map((_, i) => <span key={i}>Local search <i>✦</i> Websites <i>✦</i> Bookings <i>✦</i> Follow-ups <i>✦</i> Dashboards <i>✦</i> Automation <i>✦</i>&nbsp;</span>)}
        </div>
      </div>

      <Offers />

      <section id="services" className={styles.track} aria-labelledby="services-track-heading" data-services-track>
        <div className={styles.trackPin} data-services-pin>
          <div className={`${styles.container} ${styles.trackHeader}`}>
            <div>
              <h2 id="services-track-heading" className={styles.sectionHeading} aria-label="Need just one thing? Individual services."><HeadingLine>Need just one thing?</HeadingLine><HeadingLine>Individual services.</HeadingLine></h2>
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
            <h2 id="services-builds-heading" className={styles.sectionHeading} aria-label="Client projects. Selected screens."><HeadingLine>Client projects.</HeadingLine><HeadingLine>Selected screens.</HeadingLine></h2>
            <p data-services-split>Websites and software I designed and built, from the storefront customers see to the dashboards the team uses.</p>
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
                  <Link href={`/work/${build.slug}`} className={styles.buildRow} data-cursor aria-label={`Explore the ${build.title} case study`}>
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
            <h2 id="services-process-heading" className={styles.sectionHeading} aria-label="How your project works."><HeadingLine>How your project works.</HeadingLine></h2>
            <p data-services-split>You approve the scope, price and payment milestones up front. I show you working progress and quote any changes before you commit.</p>
          </div>
          <ol className={styles.processSteps}>
            {PROCESS.map((step) => (
              <li key={step.title} data-services-step>
                {/* Title rises from a mask, the text reveals word by word, then the label (ServicesMotion). */}
                <h3><span className={styles.stepMask}><span data-step-title>{step.title}</span></span></h3>
                <p aria-label={step.detail}>{step.detail.split(" ").map((word, i) => <span key={i} aria-hidden="true"><span className={styles.stepWord} data-step-word>{word}</span>{" "}</span>)}</p>
                <span className={styles.deliverable} data-step-label>{step.deliverable}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.container} ${styles.faqSection}`} aria-labelledby="services-faq-heading">
        <div className={styles.faqIntro}>
          <h2 id="services-faq-heading" className={styles.sectionHeading} aria-label="Before you book a call."><HeadingLine>Before you</HeadingLine><HeadingLine>book a call.</HeadingLine></h2>
          <p className={styles.faqLead} data-services-split>The questions owners ask most. If yours isn&apos;t here, bring it to the call and you&apos;ll get a straight answer.</p>
        </div>
        <div className={styles.faqList} data-services-stagger>
          {SERVICE_FAQS.map((faq) => <details key={faq.question} className={styles.faqDetail}><summary><span>{faq.question}</span><span className={styles.faqIcon} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="services-invitation" data-services-closing>
        {/* A soft light follows the pointer across the band (ServicesMotion). */}
        <span className={styles.closingLight} aria-hidden="true" />
        {/* A faint project mockup sits behind the copy as texture. */}
        <span className={styles.closingMedia} aria-hidden="true">
          <Image src="/images/services/ecommerce.webp" alt="" fill sizes="(max-width: 900px) 100vw, 65vw" className={styles.closingImage} data-services-closing-image />
        </span>
        <div className={`${styles.container} ${styles.closingInner}`}>
          <h2 id="services-invitation" className={styles.closingHeading} aria-label="Where should you start?"><HeadingLine>Where should</HeadingLine><HeadingLine>you start?</HeadingLine></h2>
          <p className={styles.closingCopy} data-services-split>Tell me where customers or staff get stuck. In 20 minutes we’ll identify the first change worth making, even if it’s something you can do yourself.</p>
          <div className={styles.closingActions} data-services-reveal>
            <span className={styles.magnetic} data-services-magnetic><Link href="/book" className={styles.lightAction}><RollingText text="Book a free call" /><ArrowUpRight size={18} aria-hidden="true" /></Link></span>
            <Link href="/contact" className={styles.closingLink}><RollingText text="Or send a message" /></Link>
          </div>
        </div>
      </section>
    </ServicesMotion>
  )
}
