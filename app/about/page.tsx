import type { CSSProperties } from "react"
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

const STATEMENT = "People remember how a product made them feel. I shape the story first, then build the software that keeps its promise."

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

const CHAPTERS: { label: string; tone: "cardPaper" | "cardTint" | "cardInk"; title: string; body: string[] }[] = [
  {
    label: "Chapter 01", tone: "cardPaper",
    title: "I started by building the systems businesses run on.",
    body: [
      "My first projects were working software: an online store with its own back office, a school management platform, and a restaurant POS with a kitchen screen.",
      "Building them showed me how a business really runs day to day: where orders get stuck, where staff lose time, and where the numbers stop adding up. I still write all the code myself, and I'm building Finaccont, my own accounting software.",
    ],
  },
  {
    label: "Chapter 02", tone: "cardTint",
    title: "Then I saw where customers were being lost.",
    body: [
      "A business can run well and still lose customers before they ever call, because its website is slow, unclear or hard to find.",
      "So I started designing and building websites too, starting from what people search for and what they need to see before they choose you.",
    ],
  },
  {
    label: "Chapter 03", tone: "cardInk",
    title: "Now I put both together for clinics and home services.",
    body: [
      "Today I build websites that get found on Google and in AI search, and the booking, dashboard and business systems behind them.",
      "You work with me directly, from the first call to launch and after it: one point of contact and a fixed price agreed upfront.",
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

function HeadingLine({ children }: { children: string }) {
  return <span className={styles.headingLine}><span data-about-line>{children}</span></span>
}

export default function AboutPage() {
  return (
    <AboutMotion className={styles.page}>
      <JsonLd data={aboutPageSchema} />
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="about-heading" data-about-hero>
        <div className={styles.heroLayout}>
          <div className={styles.heroCopy}>
            <p className={styles.identity}>Muhammad Ubaidullah<span>Developer, storyteller &amp; motion designer</span></p>
            <h1 id="about-heading" className={styles.heroHeading} aria-label="I build products. Then I make people feel them.">
              <span className={styles.heroLine}><span>I build products.</span></span>
              <span className={styles.heroLine}><span>Then I make</span></span>
              <span className={styles.heroLine}><span>people <em className={styles.heroAccent}>feel</em> them.</span></span>
            </h1>
            <p className={styles.heroLead}>I write the code, shape the story and design the motion, so your website or software works properly and is remembered.</p>
            <div className={styles.heroActions}>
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
              <g className={styles.badgeRing}>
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
          <p className={styles.sectionNote}>What I believe</p>
          <h2 id="about-belief" className={styles.readingHeading} aria-label={STATEMENT} data-about-statement>
            {STATEMENT.split(" ").map((word, index) => (
              <span key={`${word}-${index}`} className={styles.readingWord} aria-hidden="true">
                {Array.from(word).map((letter, letterIndex) => (
                  <span key={letterIndex} className={styles.readingCharacter}>{letter}<span className={styles.readingInk} data-about-ink>{letter}</span></span>
                ))}{" "}
              </span>
            ))}
          </h2>
        </div>
      </section>

      <section className={`${styles.container} ${styles.chapters}`} aria-labelledby="about-story">
        <div className={styles.chaptersIntro}>
          <p className={styles.sectionNote}>How I got here</p>
          <h2 id="about-story" className={styles.sectionHeading} aria-label="From building software to growing businesses."><HeadingLine>From building software</HeadingLine><HeadingLine>to growing businesses.</HeadingLine></h2>
        </div>
        <ol className={styles.chapterStack}>
          {CHAPTERS.map(({ label, title, body, tone }, index) => (
            <li key={label} className={styles.chapterSlot} style={{ "--slot": index } as CSSProperties} data-about-chapter>
              <article className={`${styles.chapterCard} ${styles[tone]}`} data-about-chapter-card>
                <span className={styles.chapterNumber} aria-hidden="true">0{index + 1}</span>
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
              <p className={styles.filmNote}>Story and motion, in practice</p>
              <h2 id="about-film" className={styles.filmHeading} aria-label="Looking good isn't enough."><HeadingLine>Looking good</HeadingLine><HeadingLine>isn&apos;t enough.</HeadingLine></h2>
            </div>
            <p className={styles.filmCopy} data-about-reveal>A 30-second case film I wrote, designed and animated for the Palan IT Consultants website. It turns a site launch into a short story: the problem, the plan and the result.</p>
          </div>
          <div className={styles.filmStage} data-about-film>
            <CaseFilm src="/videos/palan-case-film.mp4" poster="/videos/palan-case-film-poster.webp" label="Case film for the Palan IT Consultants website: the problem, the plan and the finished pages" />
          </div>
          <div className={styles.filmFooter}>
            <span>Script · Visual design · Animation · Website</span>
            <Link href="https://www.palanitconsultants.com.au/" target="_blank" rel="noopener noreferrer" className={styles.filmLink}><RollingText text="Visit the live site" /><ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className={`${styles.container} ${styles.experience}`} aria-labelledby="about-experience">
        <div className={styles.sectionHeader}>
          <h2 id="about-experience" className={styles.sectionHeading} aria-label="Stories you can explore."><HeadingLine>Stories you</HeadingLine><HeadingLine>can explore.</HeadingLine></h2>
          <p>Real interfaces and real business workflows.<br />Each case study shows the problem, the decisions and the build.</p>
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
          <div className={styles.capabilityHeader}><h2 id="about-capabilities" className={styles.sectionHeading} aria-label="Where I can help."><HeadingLine>Where I can help.</HeadingLine></h2><Pill href="/services">Explore my services</Pill></div>
          <div className={styles.capabilityList} data-about-stagger>
            {CAPABILITIES.map(({ title, detail, tools }, index) => <article className={styles.capability} key={title}><span className={styles.capabilityIndex}>0{index + 1}</span><h3>{title}</h3><p>{detail}</p><p className={styles.tools}>{tools}</p></article>)}
          </div>
        </div>
      </section>

      <section className={`${styles.container} ${styles.process}`} aria-labelledby="about-process">
        <div className={styles.processIntro}>
          <p className={styles.sectionNote}>How we work together</p>
          <h2 id="about-process" className={styles.sectionHeading} aria-label="A clear path from first call to launch."><HeadingLine>A clear path</HeadingLine><HeadingLine>from first call</HeadingLine><HeadingLine>to launch.</HeadingLine></h2>
          <p>You talk directly to the person designing and building your project, and you always know where things stand.</p>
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
          <p className={styles.closingNote}>Your next chapter</p>
          <h2 id="about-invitation" className={styles.closingHeading} aria-label="Got a product that deserves a better story?"><HeadingLine>Got a product that</HeadingLine><HeadingLine>deserves a better story?</HeadingLine></h2>
          <p className={styles.closingCopy} data-about-reveal>Book a free 20-minute call. You&apos;ll leave with a clear next step, whether or not we work together.</p>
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
