import { Fragment } from "react"
import type { CSSProperties, ReactNode } from "react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Download } from "lucide-react"
import { AboutMotion } from "@/components/about/AboutMotion"
import { CaseFilm } from "@/components/about/CaseFilm"
import { Pill } from "@/components/home/stack/Pill"
import { JsonLd } from "@/components/seo/JsonLd"
import { PROJECTS } from "@/lib/projects"
import { aboutPageSchema, createMetadata, PAGE_SEO } from "@/lib/seo"
import styles from "./page.module.css"

export const metadata: Metadata = createMetadata(PAGE_SEO.about)

const STATEMENT = "People don't buy software. They buy what it helps them achieve."
const OUTCOMES = ["More customers.", "Less friction.", "Better operations."]
const STATEMENT_BODY = "I start with the problem, design around the outcome, and build the technology to make it happen. No unnecessary complexity. Just solutions that do their job."

// Each word sits in its own mask so it can rise into view as you scroll.
function FadeWords({ text, accentLast = false }: { text: string; accentLast?: boolean }) {
  const words = text.split(" ")
  return words.map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      <span className={styles.wordMask}>
        <span className={`${styles.fadeWord} ${accentLast && index === words.length - 1 ? styles.wordAccent : ""}`} data-about-word>{word}</span>
      </span>{" "}
    </Fragment>
  ))
}

const ROLES = [
  { title: "Websites", detail: "Fast, clear sites that turn visits into calls and bookings" },
  { title: "SEO & AI search", detail: "Found on Google, on Maps and in AI answers" },
  { title: "Business systems", detail: "Booking, dashboards and POS behind the website" },
]

const BADGE_PHRASES = [
  "WEBSITES ✦ SEO & AI SEARCH ✦ WEBSITES ✦ SEO & AI SEARCH ✦",
  "CLINICS ✦ HOME SERVICES ✦ CLINICS ✦ HOME SERVICES ✦",
  "AVAILABLE FOR NEW PROJECTS ✦ BOOK A CALL ✦",
]

const CHAPTERS: { tone: "cardPaper" | "cardTint" | "cardInk"; title: string; body: string[]; object: string; accent: string }[] = [
  {
    tone: "cardPaper", object: "/images/about/3d/target-cut.webp", accent: "/images/about/3d/chart-cut.webp",
    title: "Good businesses get overlooked every day.",
    body: [
      "Not because their work is worse, but because a slow website, an unclear message or a weak search presence sends customers to someone else first.",
      "The gap between how good a business is and how it looks online is where most customers are lost.",
    ],
  },
  {
    tone: "cardTint", object: "/images/about/3d/gear-cut.webp", accent: "/images/about/3d/folder-cut.webp",
    title: "So I build the whole path, not just a page.",
    body: [
      "The website, how it shows up in Google and AI search, and the systems behind it, like bookings, dashboards and payments, designed to work as one.",
      "I've built online stores, a school management platform and a restaurant POS, so nothing stops at the front end.",
    ],
  },
  {
    tone: "cardInk", object: "/images/about/3d/chat-cut.webp", accent: "/images/about/3d/shield-cut.webp",
    title: "And you work with one person throughout.",
    body: [
      "The person you talk to is the person who designs and builds it. No account managers, no hand-offs.",
      "A fixed price agreed upfront, clear progress along the way, and support after launch.",
    ],
  },
]

const EXPERIENCE = [
  { slug: "ecommerce-platform", context: "Commerce", lesson: "Connecting the storefront to the work behind it.", detail: "Products, stock, orders, and reporting brought into a shared back office, with a custom CMS shaped around the retail workflow." },
  { slug: "school-management", context: "Education", lesson: "Different people. A connected experience.", detail: "Student, teacher, parent, and admin portals bring attendance, grades, fees, and communication into one platform, with access shaped around each role." },
  { slug: "restaurant-pos", context: "Hospitality", lesson: "Software shaped around a busy service.", detail: "A restaurant POS, kitchen display, and content management system connect the order journey with the people preparing and serving it." },
]

const CAPABILITIES = [
  { title: "Websites & business software", detail: "Customer-facing websites, online stores, SaaS products and the dashboards your team uses every day, connected to the accounts, payments and data behind them.", tools: "React, Next.js, TypeScript, Node.js, NestJS" },
  { title: "Brand storytelling", detail: "The message before the pixels. I shape your positioning into page narratives, headlines and case studies that explain what you do and why it matters to the people you serve.", tools: "Messaging, page narrative, case-study writing" },
  { title: "Motion & visual design", detail: "Scroll-led storytelling, page transitions, micro-interactions and short case films. Motion that directs attention and makes the product feel considered.", tools: "GSAP, ScrollTrigger, Motion, Lenis, video case films" },
  { title: "AI, search & growth", detail: "Assistants and automations that fit a real process, plus technical SEO and landing pages that connect how people find you with what they find.", tools: "OpenAI API, Claude API, LangChain, n8n, technical SEO" },
]

const PROCESS = [
  { title: "Talk it through", description: "A free call about your business, your customers and what's holding you back. You leave with a clear next step, whether or not we work together.", deliverable: "Free business audit" },
  { title: "Agree the scope and price", description: "We agree what goes into the first version, what can wait, and one fixed price before any work starts. No surprises later.", deliverable: "Written scope & fixed price" },
  { title: "Design and build", description: "You see real progress as it's built, not just at the end, so your feedback is specific and changes are still easy to make.", deliverable: "Regular previews" },
  { title: "Launch and look after it", description: "We go live, set up Google and AI search, and make sure you can update it yourself. I'm still here after launch when you need changes.", deliverable: "Launch, SEO setup & support" },
]

function RollingText({ text }: { text: string }) {
  return <span className={styles.roll}><span>{text}</span><span aria-hidden="true">{text}</span></span>
}

function HeadingLine({ children }: { children: ReactNode }) {
  return <span className={styles.headingLine}><span data-about-line>{children}</span></span>
}

/** A key phrase in a heading, set in the brand jade. */
function Accent({ children }: { children: ReactNode }) {
  return <em className={styles.inkWord}>{children}</em>
}

export default function AboutPage() {
  return (
    <AboutMotion className={styles.page}>
      <JsonLd data={aboutPageSchema} />
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="about-heading" data-about-hero>
        <div className={styles.heroLayout}>
          <div className={styles.heroCopy}>
            <p className={styles.identity} data-about-hero-fade>Muhammad Ubaidullah<span>Web designer &amp; developer</span></p>
            <h1 id="about-heading" className={styles.heroHeading} aria-label="Good work deserves to be found.">
              <span className={styles.heroLine}><span>Good work</span></span>
              <span className={styles.heroLine}><span>deserves to</span></span>
              <span className={styles.heroLine}><span>be <em className={styles.heroAccent}>found</em>.</span></span>
            </h1>
            <p className={styles.heroLead} data-about-split="hero">I design and build websites, search visibility and the software behind them, so the right people find your business, trust what they see and get in touch.</p>
            <div className={styles.heroActions} data-about-hero-fade>
              <Link href="/book" className={styles.primaryAction}><RollingText text="Book a free call" /><ArrowUpRight size={18} aria-hidden="true" /></Link>
              <Link href="/work" className={styles.textLink}><RollingText text="See my work" /></Link>
            </div>
          </div>
          <figure className={styles.portraitFigure}>
            <div className={styles.portraitFrame}>
              <span className={styles.portraitGlow} aria-hidden="true" />
              <div className={styles.portraitDepth} data-about-portrait>
                <Image src="/images/about/portrait.webp" alt="Portrait of Muhammad Ubaidullah" fill priority sizes="(max-width: 800px) 90vw, 42vw" className={styles.portraitImage} />
              </div>
              <span className={styles.portraitTag}><span className={styles.liveDot} aria-hidden="true" />Available for new projects</span>
            </div>
            <svg className={styles.badge} viewBox="0 0 200 200" aria-hidden="true" data-about-badge>
              <defs><path id="about-badge-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
              <circle cx="100" cy="100" r="99" className={styles.badgeDisc} />
              {/* The ring turns on its own and swaps between three phrases;
                  textLength fits each one exactly around the circle. */}
              <g className={styles.badgeRing}><animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="20s" repeatCount="indefinite" />
                {BADGE_PHRASES.map((phrase) => (
                  <text key={phrase} className={styles.badgeText}><textPath href="#about-badge-path" textLength="486" lengthAdjust="spacing">{phrase}</textPath></text>
                ))}
              </g>
              <path d="M88 112 L112 88 M94 88 H112 V106" className={styles.badgeArrow} />
            </svg>
            <figcaption className={styles.portraitCaption}><span>Faisalabad, Pakistan</span><span>Working worldwide</span></figcaption>
          </figure>
        </div>
        <ul className={styles.roleRail} aria-label="What I do">
          {ROLES.map(({ title, detail }) => (
            <li key={title}><span className={styles.roleTitle}>{title}</span><span className={styles.roleDetail}>{detail}</span></li>
          ))}
        </ul>
      </section>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerRow} data-about-ticker="left">
          {Array.from({ length: 2 }).map((_, i) => <span key={i}>Websites <i>✦</i> SEO &amp; AI search <i>✦</i> Booking systems <i>✦</i> Business software <i>✦</i> Websites <i>✦</i> SEO &amp; AI search <i>✦</i>&nbsp;</span>)}
        </div>
        <div className={`${styles.tickerRow} ${styles.tickerOutline}`} data-about-ticker="right">
          {Array.from({ length: 2 }).map((_, i) => <span key={i}>Clinics <i>✦</i> Home services <i>✦</i> Restaurants <i>✦</i> Online stores <i>✦</i> Schools <i>✦</i> Clinics <i>✦</i> Home services <i>✦</i>&nbsp;</span>)}
        </div>
      </div>

      <section id="my-approach" className={styles.container} aria-labelledby="about-belief">
        <div className={styles.statementStage} data-about-statement-stage>
          {/* Every word starts faint and fills in as you scroll (AboutMotion). */}
          <h2 id="about-belief" className={styles.statementHeading}><FadeWords text={STATEMENT} accentLast /></h2>
          <div className={styles.statementGrid}>
            <ul className={styles.statementOutcomes} aria-label="What it should bring you">
              {OUTCOMES.map((outcome) => <li key={outcome}><span className={styles.outcomeLine} aria-hidden="true" data-about-outcome-line /><span><FadeWords text={outcome} /></span></li>)}
            </ul>
            <p className={styles.statementBody}><FadeWords text={STATEMENT_BODY} /></p>
          </div>
        </div>
      </section>

      <section className={`${styles.container} ${styles.chapters}`} aria-labelledby="about-story">
        <div className={styles.chaptersIntro}>
          <h2 id="about-story" className={styles.sectionHeading} aria-label="Why I work the way I do."><HeadingLine>Why I work</HeadingLine><HeadingLine>the way <Accent>I do.</Accent></HeadingLine></h2>
        </div>
        <ol className={styles.chapterStack}>
          {CHAPTERS.map(({ title, body, tone, object, accent }, index) => (
            <li key={title} className={styles.chapterSlot} style={{ "--slot": index } as CSSProperties} data-about-chapter>
              <article className={`${styles.chapterCard} ${styles[tone]}`} data-about-chapter-card>
                <span className={styles.chapterObject} aria-hidden="true"><span className={styles.chapterGlow} /><Image src={accent} alt="" width={400} height={400} sizes="(max-width: 800px) 4rem, 9rem" className={styles.chapterAccent} /><Image src={object} alt="" width={400} height={400} sizes="(max-width: 800px) 6rem, 15rem" className={styles.chapterMain} /></span>
                <div className={styles.chapterText}>
                  <h3>{title}</h3>
                  {body.map((paragraph) => <p key={paragraph.slice(0, 24)} className={styles.chapterBody}>{paragraph}</p>)}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.film} aria-labelledby="about-film">
        <div className={styles.container}>
          <div className={styles.filmHeader}>
            <div>
              <h2 id="about-film" className={styles.filmHeading} aria-label="Looking good isn't enough."><HeadingLine>Looking good</HeadingLine><HeadingLine><Accent>isn&apos;t enough.</Accent></HeadingLine></h2>
            </div>
            <p className={styles.filmCopy} data-about-split>A 30-second case film I wrote, designed and animated for the Palan IT Consultants website. It turns a site launch into a short story: the problem, the plan and the result.</p>
          </div>
          <div className={styles.filmStage} data-about-film>
            <CaseFilm src="/videos/palan-case-film.mp4" poster="/videos/palan-case-film-poster.webp" label="Case film for the Palan IT Consultants website: the problem, the plan and the finished pages" />
          </div>
          <div className={styles.filmFooter}>
            <span>Script · Visual design · Animation · Website</span>
          </div>
        </div>
      </section>

      <section className={`${styles.container} ${styles.experience}`} aria-labelledby="about-experience">
        <div className={styles.sectionHeader}>
          <h2 id="about-experience" className={styles.sectionHeading} aria-label="Stories you can explore."><HeadingLine>Stories you</HeadingLine><HeadingLine>can <Accent>explore.</Accent></HeadingLine></h2>
          <p data-about-split>Real interfaces and real business workflows.<br />Each case study shows the problem, the decisions and the build.</p>
        </div>
        <div className={styles.proofList}>
          {EXPERIENCE.map(({ slug, context, lesson, detail }) => {
            const project = PROJECTS.find((item) => item.slug === slug)
            if (!project) return null
            return (
              <Link key={slug} href={`/work/${slug}`} className={styles.proofRow} aria-label={`Explore ${project.title} case study`}>
                <span className={styles.proofContext}>{context}<span>{project.year}</span></span>
                <div className={styles.proofCopy}>
                  <h3>{lesson}</h3><p>{detail}</p>
                  <span className={styles.proofAction}><RollingText text="Explore the case study" /><span className={styles.proofArrow}><ArrowUpRight size={20} aria-hidden="true" /></span></span>
                </div>
                <div className={styles.proofImageFrame} data-about-proof-frame><div className={styles.proofImageDepth} data-about-proof-image><Image src={project.mockupImage ?? project.coverImage} alt={`${project.title} shown on laptop, tablet and phone`} fill sizes="(max-width: 760px) 90vw, 45vw" /></div></div>
              </Link>
            )
          })}
        </div>
        <div className={styles.experienceFooter}><Pill href="/work">View all projects</Pill></div>
      </section>

      <section className={styles.capabilitiesBand} aria-labelledby="about-capabilities">
        <div className={styles.container}>
          <div className={styles.capabilityHeader}><h2 id="about-capabilities" className={styles.sectionHeading} aria-label="Where I can help."><HeadingLine>Where I can <Accent>help.</Accent></HeadingLine></h2><Pill href="/services">Explore my services</Pill></div>
          <div className={styles.capabilityList} data-about-stagger>
            {CAPABILITIES.map(({ title, detail, tools }, index) => <article className={styles.capability} key={title}><span className={styles.capabilityIndex}>0{index + 1}</span><h3>{title}</h3><p>{detail}</p><p className={styles.tools}>{tools}</p></article>)}
          </div>
        </div>
      </section>

      <section className={`${styles.container} ${styles.process}`} aria-labelledby="about-process">
        <div className={styles.processIntro}>
          <h2 id="about-process" className={styles.sectionHeading} aria-label="A clear path from first call to launch."><HeadingLine>A clear path</HeadingLine><HeadingLine>from first call</HeadingLine><HeadingLine>to <Accent>launch.</Accent></HeadingLine></h2>
          <p data-about-split>You talk directly to the person designing and building your project, and you always know where things stand.</p>
          <div className={styles.pillAction}><Pill href="/contact">Discuss your project</Pill></div>
        </div>
        <div className={styles.processSteps} data-about-process>
          <div className={styles.processTrack} aria-hidden="true"><span data-about-process-progress /></div>
          <ol className={styles.processList}>
            {PROCESS.map(({ title, description, deliverable }) => <li className={styles.processStep} key={title}>
              <div><h3>{title}</h3><p>{description}</p><span className={styles.deliverable}>{deliverable}</span></div>
            </li>)}
          </ol>
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="about-invitation">
        <div className={`${styles.container} ${styles.closingInner}`}>
          <h2 id="about-invitation" className={styles.closingHeading} aria-label="Got a product that deserves a better story?"><HeadingLine>Got a product that</HeadingLine><HeadingLine>deserves a <Accent>better story?</Accent></HeadingLine></h2>
          <p className={styles.closingCopy} data-about-split>Book a free 20-minute call. You&apos;ll leave with a clear next step, whether or not we work together.</p>
          <div className={styles.closingActions} data-about-reveal>
            <Link href="/book" className={styles.lightAction}><RollingText text="Book a free call" /><ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link href="/contact" className={styles.filmLink}><RollingText text="Or send a message" /></Link>
            <Link href="/Ubaidullah_Resume.pdf" target="_blank" rel="noopener noreferrer" className={styles.closingResume}><Download size={16} aria-hidden="true" /><span>Hiring? View my résumé</span></Link>
          </div>
        </div>
      </section>
    </AboutMotion>
  )
}
