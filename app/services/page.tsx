import Image from "next/image"
import Link from "next/link"
import { Check, ChevronDown, FileText, Mail, Search, Sparkles, UserRound } from "lucide-react"
import { ServicesMotion } from "@/components/services/ServicesMotion"
import { JsonLd } from "@/components/seo/JsonLd"
import { SERVICE_FAQS } from "@/lib/faqs"
import { servicesPageSchema } from "@/lib/seo"
import { SERVICE_OFFERINGS } from "@/lib/services"
import { getServicePage } from "@/lib/service-pages"
import { PROJECTS } from "@/lib/projects"
import styles from "./page.module.css"

const CHAPTERS = [
  { id: "build", name: "Build", title: "A brand and website people trust.", description: "A clear brand and a fast website that turns a visit into a call, a booking or a quote request. When you need more, I build the software behind it too.", services: [SERVICE_OFFERINGS[0], SERVICE_OFFERINGS[1]], link: "/work", cta: "Explore the work" },
  { id: "grow", name: "Grow", title: "Be found by the people nearby.", description: "SEO and AI search: a complete Google Business Profile and pages built around what people search for, so the right customers find you on Google and in AI answers, and take the next step.", services: [SERVICE_OFFERINGS[4], SERVICE_OFFERINGS[5]], link: "#service-scope", cta: "Explore growth capabilities" },
  { id: "automate", name: "Automate", title: "Add the tools when you need them.", description: "Booking, follow-ups and AI workflows can come later, connected to your website and the tools you already use, with your team reviewing the decisions.", services: [SERVICE_OFFERINGS[2], SERVICE_OFFERINGS[3]], link: "#service-scope", cta: "Explore AI capabilities" },
]

const PROCESS = [
  { title: "Understand", detail: "Your goals, audience, and the way your business works.", deliverable: "A shared brief" },
  { title: "Shape", detail: "Priorities, scope, and an experience we can agree on.", deliverable: "A practical plan" },
  { title: "Build & review", detail: "Working features, useful feedback, and visible progress.", deliverable: "Demos you can review" },
  { title: "Launch & hand over", detail: "Deployment, ownership, documentation, and the next step.", deliverable: "A considered release" },
]

const BUDGETS = [
  { name: "Business websites", price: "From $900", timing: "2–5 weeks" },
  { name: "Restaurant POS & kitchen systems", price: "From $1,490", timing: "3–6 weeks" },
  { name: "Dashboards & internal tools", price: "From $900", timing: "3–7 weeks" },
  { name: "Booking & operations systems", price: "From $1,200", timing: "4–8 weeks" },
  { name: "SaaS & product MVPs", price: "From $2,500", timing: "6–14 weeks" },
  { name: "AI automation & digital growth", price: "Quoted by scope", timing: "Agreed around the brief" },
]

function RollingText({ text }: { text: string }) {
  return <span className={styles.roll}><span>{text}</span><span aria-hidden="true">{text}</span></span>
}

function TextLink({ href, text }: { href: string; text: string }) {
  return <Link href={href} className={styles.textLink}><RollingText text={text} /></Link>
}

function HeadingLine({ children }: { children: string }) {
  return <span className={styles.headingLine}><span data-services-line>{children}</span></span>
}

function BuildVisual() {
  const project = PROJECTS.find((item) => item.slug === "ecommerce-platform")!
  return (
    <figure className={styles.productVisual}>
      <div className={styles.visualBar}><span className={styles.windowDots} aria-hidden="true"><i /><i /><i /></span><span>Commerce, connected</span></div>
      <div className={styles.productImage}><Image src={project.coverImage} alt="The retail platform’s inventory and product management interface" fill sizes="(max-width: 999px) 90vw, 35vw" /></div>
      <figcaption className={styles.visualCaption}><span>Storefront, products, orders & reporting</span><Link href="/work/ecommerce-platform">View case study</Link></figcaption>
    </figure>
  )
}

function AutomationVisual() {
  const steps = [
    { icon: Mail, title: "An enquiry arrives", detail: "A form, inbox, or connected tool" },
    { icon: FileText, title: "Bring the context together", detail: "Relevant information from your tools" },
    { icon: Sparkles, title: "AI prepares a useful draft", detail: "A summary, answer, or next action" },
    { icon: UserRound, title: "Your team reviews", detail: "A clear point to approve or take over" },
    { icon: Check, title: "The workflow continues", detail: "An update, follow-up, or handoff" },
  ]
  return (
    <figure className={styles.automationVisual}>
      <figcaption className={styles.diagramCaption}>Example: an enquiry follow-up</figcaption>
      <ol className={styles.flowSteps}>
        {steps.map(({ icon: Icon, title, detail }) => <li key={title}><span className={styles.flowIcon}><Icon size={17} aria-hidden="true" /></span><div><p>{title}</p><span>{detail}</span></div></li>)}
      </ol>
      <div className={styles.diagramTools}>OpenAI API / Claude API / n8n / LangChain</div>
    </figure>
  )
}

function GrowthVisual() {
  return (
    <figure className={styles.growthVisual}>
      <figcaption className={styles.diagramCaption}>An example discovery journey</figcaption>
      <div className={styles.searchQuery}><Search size={17} aria-hidden="true" /><span>A customer looks for your service</span></div>
      <div className={styles.searchResult}>
        <span className={styles.resultBrand}>Your business</span><span className={styles.resultUrl}>A page built around the right question</span>
        <h3>The service your customer needs.</h3><p>Clear answers. Useful context. An easy way to get in touch.</p>
        <span className={styles.resultAction}>Make an enquiry</span>
      </div>
      <ol className={styles.growthJourney}><li>Discovery</li><li>A useful page</li><li>A conversation</li></ol>
      <p className={styles.growthNote}>Search, content, and the customer journey working together.</p>
    </figure>
  )
}

export default function ServicesPage() {
  return (
    <ServicesMotion className={styles.page}>
      <JsonLd data={servicesPageSchema(SERVICE_FAQS)} />
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="services-heading">
        <div className={styles.heroCopy}>
          <p className={styles.heroNote}>Websites, brand design, SEO &amp; AI search.</p>
          <h1 id="services-heading" className={styles.heroHeading} aria-label="Get found. Look trusted. Get chosen.">
            <span className={styles.heroLine}><span>Get found.</span></span><span className={styles.heroLine}><span>Look trusted.</span></span><span className={styles.heroLine}><span>Get chosen.</span></span>
          </h1>
          <p className={styles.heroLead}>I design your brand, build your website and set up your SEO for Google and AI search, so the people looking for you find you and choose you. When you need more, I build the software and automation behind it too.</p>
          <div className={styles.heroActions}>
            <Link href="/contact" className={styles.primaryAction}><RollingText text="Discuss your project" /></Link>
            <Link href="#services" className={styles.exploreLink}>Explore the services</Link>
          </div>
        </div>
        <div className={styles.heroVisual} data-services-hero-visual>
          <svg className={styles.heroConnection} viewBox="0 0 600 600" fill="none" aria-hidden="true"><path d="M80 120 H370 Q450 120 450 200 V385 Q450 460 365 460 H130" /></svg>
          <figure className={styles.heroProduct} data-services-hero-card>
            <div className={styles.heroProductLabel}><span>Palan IT Consultants</span><span>Website design & build</span></div>
            <div className={styles.heroMainImage}><Image src="/images/home/palan-05-home-browser.webp" alt="The Palan IT Consultants website home page" fill loading="eager" sizes="(max-width: 999px) 85vw, 42vw" /></div>
          </figure>
          <figure className={styles.heroAccounting} data-services-hero-card>
            <div className={styles.heroProductLabel}><span>Finaccont</span><span>Accounting software</span></div>
            <div className={styles.heroSmallImage}><Image src="/images/projects/finaccont/cover.png" alt="Finaccont accounting software interface" fill loading="eager" sizes="(max-width: 999px) 60vw, 25vw" /></div>
          </figure>
          <p className={styles.heroVisualNote}>Real websites and software I designed and built.</p>
        </div>
        <div className={styles.heroRail}><p>For clinics, trades and local businesses.</p><span>Brand. Website. SEO &amp; AI search.</span></div>
      </section>

      <section id="services" className={`${styles.container} ${styles.chapters}`} aria-label="Build, Grow, and Automate services" data-services-stage>
        <div className={styles.chapterNav}>
          <div className={styles.chapterButtons} role="group" aria-label="Service chapters">
            {CHAPTERS.map((chapter) => <button key={chapter.id} type="button" data-services-chapter-button aria-controls={`services-${chapter.id}`}><span>{chapter.name}</span></button>)}
          </div>
          <p className={styles.chapterHint}>The right pieces for what comes next.</p>
          <div className={styles.chapterTrack} aria-hidden="true"><span data-services-progress /></div>
        </div>
        <div className={styles.chapterPanels}>
          {CHAPTERS.map((chapter) => (
            <article key={chapter.id} id={`services-${chapter.id}`} className={styles.chapterPanel} data-services-panel aria-labelledby={`${chapter.id}-heading`}>
              <div className={styles.chapterCopy}>
                <h2 id={`${chapter.id}-heading`}>{chapter.title}</h2><p className={styles.chapterLead}>{chapter.description}</p>
                <div className={styles.chapterOffers}>{chapter.services.map((service) => <div key={service.id}><h3>{service.title}</h3><p>{service.deliverables.join(" / ")}</p></div>)}</div>
                <TextLink href={chapter.link} text={chapter.cta} />
              </div>
              {chapter.id === "build" ? <BuildVisual /> : chapter.id === "automate" ? <AutomationVisual /> : <GrowthVisual />}
            </article>
          ))}
        </div>
      </section>

      <section className={styles.scene} aria-labelledby="services-connection" data-services-scene>
        <div className={`${styles.container} ${styles.sceneInner}`}>
          <p className={styles.sceneNote}>Your website. Your workflow. Your next move.</p>
          <h2 id="services-connection" className={styles.sceneHeading} aria-label="One business. A connected digital experience."><HeadingLine>One business.</HeadingLine><HeadingLine>A connected</HeadingLine><HeadingLine>digital experience.</HeadingLine></h2>
          <p className={styles.sceneCopy} data-services-reveal>The value is in how the pieces work together: what customers see, how your team works, and what your business can do next.</p>
          <div className={styles.sceneSignature}><span>ubaid.dev</span><span>Thoughtfully built. Purposefully connected.</span></div>
        </div>
      </section>

      <section id="service-scope" className={`${styles.container} ${styles.scopeSection}`} aria-labelledby="services-scope-heading">
        <div className={styles.sectionHeader}>
          <h2 id="services-scope-heading" className={styles.sectionHeading} aria-label="The details, when you need them."><HeadingLine>The details,</HeadingLine><HeadingLine>when you need them.</HeadingLine></h2>
          <p>Explore what each service can include. We shape the final scope around your audience, your workflow, and the outcome you need.</p>
        </div>
        <div className={styles.scopeList}>
          {SERVICE_OFFERINGS.map((service) => (
            <details key={service.id} id={service.id} className={styles.scopeDetail}>
              <summary><span>{service.title}</span><ChevronDown size={22} aria-hidden="true" /></summary>
              <div className={styles.scopeContent}><p className={styles.scopeDescription}>{service.description}</p><p>{service.detail}</p><ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>{getServicePage(service.id) && <TextLink href={`/services/${service.id}`} text="Prices, scope & examples" />}<TextLink href="/contact" text={`Discuss ${service.title.toLowerCase().replace(/\bai\b/g, "AI").replace(/\bsaas\b/g, "SaaS")}`} /></div>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.processBand} aria-labelledby="services-process-heading" data-services-process>
        <div className={styles.container}>
          <div className={styles.sectionHeader}><h2 id="services-process-heading" className={styles.sectionHeading} aria-label="A clear way forward."><HeadingLine>A clear way</HeadingLine><HeadingLine>forward.</HeadingLine></h2><p>One direct working relationship. Clear priorities, working demos, and decisions you can follow.</p></div>
          <div className={styles.processTrack} aria-hidden="true"><span data-services-process-progress /></div>
          <ol className={styles.processSteps}>{PROCESS.map((step, index) => <li key={step.title}><span className={styles.stepIndex}>{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.detail}</p><span className={styles.deliverable}>{step.deliverable}</span></li>)}</ol>
        </div>
      </section>

      <section className={`${styles.container} ${styles.budgetSection}`} aria-labelledby="services-budget-heading">
        <div className={styles.budgetIntro}>
          <p className={styles.sectionNote}>Budget guidance</p><h2 id="services-budget-heading" className={styles.sectionHeading} aria-label="A starting point for the conversation."><HeadingLine>A starting point</HeadingLine><HeadingLine>for the conversation.</HeadingLine></h2>
          <p>The build should fit the goal and the budget. These starting estimates give us a place to begin; the final quote and timeline follow the agreed scope.</p><TextLink href="/restaurants" text="See the restaurant packages" /><TextLink href="/contact" text="Discuss your budget" />
        </div>
        <dl className={styles.budgetList}>{BUDGETS.map((budget) => <div key={budget.name}><dt>{budget.name}</dt><dd><strong>{budget.price}</strong><span>{budget.timing}</span></dd></div>)}</dl>
      </section>

      <section className={`${styles.container} ${styles.faqSection}`} aria-labelledby="services-faq-heading">
        <div><p className={styles.sectionNote}>Before we begin</p><h2 id="services-faq-heading" className={styles.sectionHeading} aria-label="A little more clarity."><HeadingLine>A little more</HeadingLine><HeadingLine>clarity.</HeadingLine></h2></div>
        <div className={styles.faqList}>{SERVICE_FAQS.map((faq) => <details key={faq.question} className={styles.faqDetail}><summary><span>{faq.question}</span><ChevronDown size={21} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}</div>
      </section>
    </ServicesMotion>
  )
}
