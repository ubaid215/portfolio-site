import { existsSync } from "node:fs"
import { join } from "node:path"
import Image from "next/image"
import Link from "next/link"
import type { CSSProperties, ReactNode } from "react"
import { PROJECTS } from "@/lib/projects"
import { publishedFeedback, TESTIMONIALS } from "@/lib/testimonials"
import { AsciiField } from "./AsciiField"
import { JourneyLine, JourneyPoint } from "./JourneyLine"
import { Arrow, Pill } from "./Pill"
import s from "./Stack.module.css"

/* The homepage as a deck of rounded panels that slide over each other while
   scrolling (see StackMotion): ink, porcelain and one jade panel. Headlines
   are short and end in a jade full stop. Copy is the site's own; colours stay
   Porcelain & Jade. No section numbers and no arrows. */

/* ── Shared pieces ────────────────────────────────────────────────────── */

/** A jade full stop: the signature at the end of every headline. */
function Stop() {
  return <span className={s.stop} aria-hidden="true">.</span>
}

function Label({ children }: { children: ReactNode }) {
  return <p className={s.label}><span className={s.labelDot} aria-hidden="true" />{children}</p>
}

/* An underlined link. On hover or focus its letters roll over one after
   another. The real text is
   kept for screen readers; the rolling copies are hidden from them. */
function TextLink({ href, children }: { href: string; children: ReactNode }) {
  if (typeof children !== "string") return <Link href={href} className={s.textLink}>{children}</Link>
  return (
    <Link href={href} className={s.textLink}>
      <span className="sr-only">{children}</span>
      <span className={s.roll} aria-hidden="true">
        {[...children].map((char, i) => {
          const glyph = char === " " ? "\u00A0" : char
          return (
            <span key={i} className={s.rollChar} style={{ "--i": i } as CSSProperties}>
              <span>{glyph}</span>
              <span>{glyph}</span>
            </span>
          )
        })}
      </span>
    </Link>
  )
}

/** One panel of the deck. Panels after the first overlap the one before. */
/** `flow` joins the panel flush to the one before, with no slide-over. */
function Panel({ tone, id, label, children, className, flow }: { tone: "ink" | "paper" | "jade"; id?: string; label: string; children: ReactNode; className?: string; flow?: boolean }) {
  /* The slot is React's own node: GSAP's pin moves the section into a
     spacer inside it, so React only ever removes the slot and never a
     section that GSAP has moved. It takes no space (display: contents). */
  return (
    <div className={s.panelSlot}>
      <section id={id} aria-label={label} className={`${s.panel} ${s[`panel_${tone}`]} ${flow ? s.panelFlow : ""} ${className ?? ""}`} data-panel data-flow={flow ? "" : undefined}>
        <div className={s.panelInner} data-panel-inner>{children}</div>
      </section>
    </div>
  )
}

/* ── Hero ─────────────────────────────────────────────────────────────── */

export function StackHero() {
  return (
    <Panel tone="paper" label="Introduction" className={s.heroPanel}>
      <div className={s.hero} data-hero>
        <AsciiField className={s.ascii} />
        <div className={s.heroText} data-hero-text>
          <h1 className={s.heroTitle}>
            Win more customers.<br />Spend less time on <span className={s.highlight}>admin.</span>
          </h1>
          <p className={s.heroLead}>
            I help service businesses turn local searches into enquiries, follow up automatically
            and manage bookings without copying details between tools.
          </p>
          <div className={s.actions}>
            <Pill href="/audit">Get my free audit</Pill>
            <TextLink href="/services#pricing">Compare packages</TextLink>
          </div>
        </div>
      </div>
    </Panel>
  )
}

/* ── Services: one row per service, with a photo that follows the pointer ── */

/* Line icons, drawn on hover. pathLength="1" lets CSS draw any path the
   same way, whatever its real length. */
const SERVICE_ICONS: Record<string, ReactNode> = {
  websites: (
    <>
      <rect x="3" y="5" width="26" height="22" rx="3" pathLength="1" />
      <path d="M3 11h26" pathLength="1" />
      <path d="M7 8h.01M10 8h.01" pathLength="1" />
      <path d="M8 16h9M8 20h6" pathLength="1" />
      <rect x="20" y="15" width="5" height="7" rx="1" pathLength="1" />
    </>
  ),
  seo: (
    <>
      <path d="M16 29s-9-8.3-9-15a9 9 0 0 1 18 0c0 6.7-9 15-9 15Z" pathLength="1" />
      <circle cx="16" cy="14" r="3.5" pathLength="1" />
    </>
  ),
  dashboards: (
    <>
      <rect x="3" y="4" width="26" height="24" rx="3" pathLength="1" />
      <path d="M8 22v-4M13 22v-8M18 22v-6M23 22V10" pathLength="1" />
    </>
  ),
  pos: (
    <>
      <path d="M7 4h18v24l-3-2-3 2-3-2-3 2-3-2-3 2Z" pathLength="1" />
      <path d="M11 10h10M11 14h10M11 18h6" pathLength="1" />
    </>
  ),
}

const SERVICES = [
  { id: "websites", title: "Websites", tag: "Turn visits into enquiries", body: "Designed and built to load fast on a phone and make the next step obvious: call, book or ask for a quote.", includes: ["Logo & brand", "Design & build", "Phone first", "Booking & quote forms"], href: "/services/website-development" },
  { id: "seo", title: "SEO & AI search", tag: "Show up when they search", body: "Help nearby customers find the right service with a complete Google profile, local pages and a simple way to ask for reviews.", includes: ["Google Business Profile", "Service & area pages", "AI-ready content", "Reviews"], href: "/services#seo" },
  { id: "dashboards", title: "Dashboards", tag: "See it all on one screen", body: "Sales, bookings, stock and staff in one place, so you stop chasing numbers across five spreadsheets.", includes: ["Live numbers", "Reports", "Staff access"], href: "/services/saas-development" },
  { id: "pos", title: "POS systems", tag: "Sell faster at the counter", body: "A till made for how you sell: quick checkout, stock that updates itself and end-of-day totals that add up.", includes: ["Checkout", "Stock", "Receipts", "Daily reports"], href: "/restaurants" },
]

/* Hover photos live at /public/images/services/{id}.webp (.jpg or .png
   also work). A row only gets a photo once its file is there, so a missing
   one never shows broken. */
const servicePhoto = (id: string) => {
  for (const ext of ["webp", "jpg", "png"]) {
    const path = `/images/services/${id}.${ext}`
    if (existsSync(join(process.cwd(), "public", path))) return path
  }
  return null
}

export function StackServices() {
  const photos = SERVICES.map((service) => ({ id: service.id, src: servicePhoto(service.id) })).filter((photo) => photo.src)
  return (
    <div id="services" className={s.block}>
      <div className={s.head}>
        <div>
          <h2 className={s.title} data-split>Where are you<br />losing work?<Stop /></h2>
        </div>
        <div className={s.aside} data-reveal>
          <p>See how I’d handle estimate requests on <Link href="/home-services" className={s.industryLink}>roofing and HVAC websites</Link> or connect the counter to the kitchen with a <Link href="/restaurants" className={s.industryLink}>restaurant POS system</Link>.</p>
          <TextLink href="/services">See services and prices</TextLink>
        </div>
      </div>
      <div className={s.proof}>
        <span>Explore client work</span>
        <Link href="/work/tax-websites">Two tax firm websites</Link>
        <Link href="/work/restaurant-pos">Table orders and kitchen tickets</Link>
        <Link href="/work/ecommerce-platform">Product listings and stock</Link>
        <Link href="/work/donation-dashboard">Donor follow-up</Link>
        <Link href="/work/school-management">School portals</Link>
      </div>
      <ul className={s.serviceList} data-reveal-group data-service-list>
        {photos.length > 0 && (
          <li className={`${s.audiencePreview} ${s.servicePreview}`} aria-hidden="true" data-service-preview>
            {photos.map((photo) => (
              <span key={photo.id} data-service-photo={photo.id}><Image src={photo.src!} alt="" fill sizes="16rem" /></span>
            ))}
          </li>
        )}
        {SERVICES.map((service) => (
          <li key={service.id} data-reveal>
            <Link href={service.href} className={s.serviceRow} data-service-row={service.id}>
              <span className={s.serviceName}>
                <svg className={s.serviceIcon} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {SERVICE_ICONS[service.id]}
                </svg>
                <span>
                  {service.title}
                  <small>{service.tag}</small>
                </span>
              </span>
              <span className={s.serviceBody}>{service.body}</span>
              <span className={s.serviceTags}>
                {service.includes.map((item) => <span key={item}>{item}</span>)}
              </span>
              <span className={s.serviceButton} aria-hidden="true">
                <Arrow />
                <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ── Work: mockups scattered at different sizes and speeds ────────────── */

/* Four projects, one for each kind of work, in a single row of equal
   landscape cards. On wide screens the row is pinned and moves sideways as
   you scroll (see StackMotion); on phones, and with reduced motion, it is a
   row you swipe. */
const WORK = [
  { name: "Tax Praxis", kind: "Service pages and enquiry forms for two tax firms", image: "/images/mockups/tax-websites.webp", href: "/work/tax-websites" },
  { name: "Restaurant POS", kind: "Ordering, a kitchen screen and daily takings in one system", image: "/images/mockups/restaurant-pos.webp", href: "/work/restaurant-pos" },
  { name: "E-commerce platform", kind: "A storefront with connected orders and stock reporting", image: "/images/mockups/ecommerce-platform.webp", href: "/work/ecommerce-platform" },
  { name: "School management", kind: "Attendance, fees and grades for staff, students and parents", image: "/images/mockups/school-management.webp", href: "/work/school-management" },
]

export function StackWork() {
  return (
    <div id="work" className={`${s.block} ${s.blockWide}`}>
      <div className={s.head}>
        <div>
          <h2 className={s.title} data-split>Client projects<br />you can explore<Stop /></h2>
        </div>
        <div className={s.aside} data-reveal>
          <p>Open a project to see the brief, the screens I built and how the different parts work together.</p>
          <TextLink href="/work">All projects</TextLink>
        </div>
      </div>
      <div className={s.workScroller} data-work-scroller>
        <div className={s.workSticky} data-gallery>
          <div className={s.workTrack} data-work-track>
            {WORK.map((item) => (
              <Link key={item.name} href={item.href} className={s.shot} data-gallery-item>
                <span className={s.shotMedia} data-shot-media>
                  <span className={s.shotImage} data-shot-image>
                    <Image src={item.image} alt="" fill sizes="(max-width: 767px) 85vw, 60vw" />
                  </span>
                </span>
                <span className={s.shotName}>{item.name}</span>
                <span className={s.shotKind}>{item.kind}</span>
              </Link>
            ))}
          </div>
          <div className={s.galleryMore}>
            <Pill href="/work">See all work</Pill>
          </div>
          <span className={s.galleryCursor} aria-hidden="true" data-gallery-cursor>View</span>
        </div>
      </div>
    </div>
  )
}

/* ── How it works: one line draws itself down the
   process as you scroll (StackMotion), winding through each step with a
   loop between some of them, then carries on into the About section. Each step lights up as the line reaches its badge. The empty
   spans are the points the line passes through; CSS places them. ───── */

/* Each step's illustration is a flat 2D unDraw scene recoloured to jade
   (public/images/journey, MIT licence notes alongside). */
const STEPS = [
  { id: "audit", phase: "Discover", title: "Free business audit", body: "I check your Google presence and try to contact you from a phone. You get three improvements in writing, in order of priority." },
  { id: "quote", phase: "Define", title: "Scope & fixed price", body: "A clear breakdown of what needs to be built, how it will work, and what it will cost. Everything is agreed in writing before development begins." },
  { id: "design", phase: "Design", title: "Plan the experience", body: "A design shaped around your brand, services, and customers. Every important page and screen is presented for your approval before moving forward." },
  { id: "build", phase: "Build", title: "Bring it to life", body: "Your website, booking experience, ordering system, or custom dashboard, developed to work smoothly across devices and fit the way your business operates." },
  { id: "found", phase: "Get found", title: "Build your visibility", body: "Your Google Business Profile, local search presence, and service pages are optimised to help the right customers discover your business." },
  { id: "launch", phase: "Launch", title: "Go live with confidence", body: "We test the key tasks together. You get the agreed files, account access and instructions. Monthly support is optional." },
]

export function StackJourney() {
  return (
    <div className={s.journey} data-journey>
      <JourneyLine />

      <div className={`${s.block} ${s.journeyProcess}`} data-process>
        <JourneyPoint className={s.journeyStart} />
        <div className={s.journeyIntro}>
          <h2 className={s.title} data-split>From first call<br />to handover<Stop /></h2>
          <p data-reveal>Work directly with me. You approve the scope, price and milestones before I build, then review the work as it takes shape.</p>
          <div data-reveal><TextLink href="/audit">Start with the free audit</TextLink></div>
        </div>
        <ol className={s.journeySteps}>
          {STEPS.map((step, index) => (
            <li key={step.id} className={s.journeyStep} data-journey-step>
              <span className={s.journeyBadge} data-journey-point aria-hidden="true">
                <Image src={`/images/journey/${step.id}.svg`} alt="" width={160} height={120} unoptimized />
              </span>
              <div className={s.journeyText}>
                <span className={s.stepKicker}>Step {String(index + 1).padStart(2, "0")} — {step.phase}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <JourneyPoint className={s.journeyEnd} />
      </div>
    </div>
  )
}

/* ── Why: a centred statement framed by two photos ────────────────────── */

const PRINCIPLES = [
  { title: "One person, start to finish", body: "You talk to the person who designs and builds it, so nothing gets lost between agencies." },
  { title: "Built around your business", body: "Your services, your area and your customers. No template dropped on top." },
  { title: "Plain language", body: "You always know what I recommend and why, without the jargon." },
  { title: "Looked after after launch", body: "I keep your site, Google profile and pages up to date as your business changes." },
]

export function StackWhy() {
  return (
    <div className={s.why} data-why>
      <figure className={`${s.whyPhoto} ${s.whyLeft}`} data-why-left>
        <Image src="/images/services/tax.webp" alt="Tax firm websites across devices" fill sizes="(max-width: 767px) 60vw, 28vw" />
      </figure>
      <figure className={`${s.whyPhoto} ${s.whyRight}`} data-why-right>
        <Image src="/images/home/hero-phone-leaves.webp" alt="" fill sizes="(max-width: 767px) 60vw, 28vw" />
      </figure>
      <div className={s.whyCenter}>
        <Label>What I believe</Label>
        <h2 className={s.whyTitle} data-split>Your website should make it<br />easy to choose you<Stop /></h2>
        <ul className={s.principles} data-reveal-group>
          {PRINCIPLES.map((item) => (
            <li key={item.title} data-reveal>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ── Who I help: rows with a photo that follows the pointer ───────────── */

const CLINIC = "/images/audience/clinic.webp"
const TRADES = "/images/audience/home-services.webp"

const AUDIENCE = [
  { name: "Dental clinics", note: "Clinic websites", href: "/clinics", photo: CLINIC },
  { name: "Aesthetic & skin clinics", note: "Clinic websites", href: "/clinics", photo: CLINIC },
  { name: "Physio & allied health", note: "Clinic websites", href: "/clinics", photo: CLINIC },
  { name: "Roofing & building", note: "Trades websites", href: "/home-services", photo: TRADES },
  { name: "HVAC & electrical", note: "Trades websites", href: "/home-services", photo: TRADES },
  { name: "Plumbing", note: "Trades websites", href: "/home-services", photo: TRADES },
]

export function StackAudience() {
  return (
    <div className={s.block}>
      <div className={s.audience}>
        <div>
          <Label>Who I help</Label>
          <h2 className={s.title} data-split>Built for businesses people search for nearby<Stop /></h2>
        </div>
        <ul className={s.audienceList} data-audience>
          <li className={s.audiencePreview} aria-hidden="true" data-audience-preview>
            {[CLINIC, TRADES].map((photo) => (
              <span key={photo} data-audience-photo={photo}><Image src={photo} alt="" fill sizes="220px" /></span>
            ))}
          </li>
          {AUDIENCE.map((row) => (
            <li key={row.name} className={s.audienceRow} data-reveal>
              <Link href={row.href} data-audience-row={row.photo}>
                <span className={s.audienceName}>{row.name}</span>
                <span className={s.audienceNote}>{row.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ── The jade panel: the work as a tilted wall ────────────────────────── */

const WALL = [...WORK.map(item => item.image), ...PROJECTS.map(project => project.coverImage)]

export function StackWall() {
  const columns = [0, 1, 2].map((column) => WALL.filter((_, index) => index % 3 === column))
  return (
    <div className={s.wallBlock} data-wall>
      <div className={s.wallText}>
        <Label>Recent work</Label>
        <h2 className={s.wallTitle} data-split>Real businesses,<br />running on what I built<Stop /></h2>
        <p>Open a project to see the brief, the screens I built and how the different parts work together.</p>
        <Pill href="/work">All projects</Pill>
      </div>
      <div className={s.wall} aria-hidden="true">
        <div className={s.wallPlane}>
          {columns.map((images, column) => (
            <div key={column} className={s.wallColumn} data-wall-column={column}>
              {[...images, ...images].map((image, index) => (
                <span key={`${image}-${index}`} className={s.wallTile}><Image src={image} alt="" fill sizes="22vw" /></span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Client stories ───────────────────────────────────────────────────── */

export const approvedFeedback = publishedFeedback(TESTIMONIALS)

export function StackClients() {
  return (
    <div className={s.block}>
      <div className={s.head}>
        <div>
          <h2 className={s.title} data-split>In my clients’ words<Stop /></h2>
        </div>
      </div>
      <div className={s.clientRow} data-reveal-group>
        {approvedFeedback.map((client) => (
          <article key={client.id} className={s.clientCard} data-reveal>
            <span className={s.clientContext}>{client.context}</span>
            <h3>{client.name}</h3>
            <blockquote>{client.quote}</blockquote>
            {client.link
              ? <TextLink href={client.link.href}>{client.link.label}</TextLink>
              : <span className={s.clientNote}>Client work</span>}
          </article>
        ))}
      </div>
    </div>
  )
}

/* ── Closing call to action ───────────────────────────────────────────── */

export function StackContact() {
  return (
    <div id="contact" className={s.cta}>
      <Label>Free visibility audit</Label>
      <h2 className={s.ctaTitle} data-split>See how you look<br />to local customers<Stop /></h2>
      <p>
        I look at your Google listing, your website and your brand the way a new customer would, then send
        you a short written plan. It&apos;s yours to keep, whether or not you hire me.
      </p>
      <div className={s.actions}>
        <Pill href="/audit">Get my free audit</Pill>
        <TextLink href="/book">Or book a call</TextLink>
      </div>
    </div>
  )
}

export { Panel }
