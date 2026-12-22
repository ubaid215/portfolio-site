"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Mail } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { Pill } from "@/components/home/stack/Pill"
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE_DISPLAY, PHONE_E164 } from "@/lib/site"
import { BrandLogo } from "./BrandLogo"
import styles from "./Footer.module.css"

/* Grouped by what a visitor is looking for, a handful of links each, so
   every column can be scanned at a glance. */
const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Work", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "Articles", href: "/articles" },
      { label: "About", href: "/about" },
    ],
  },
  {
    title: "What I build",
    links: [
      { label: "Websites", href: "/services/website-development" },
      { label: "Apps & dashboards", href: "/services/saas-development" },
      { label: "AI automation", href: "/services/ai-automation" },
    ],
  },
  {
    title: "Who I help",
    links: [
      { label: "Clinics", href: "/clinics" },
      { label: "Home services", href: "/home-services" },
      { label: "Roofing websites", href: "/roofing-website-design" },
      { label: "HVAC websites", href: "/hvac-website-design" },
      { label: "Restaurant websites", href: "/restaurant-website-design" },
      { label: "Restaurant POS", href: "/restaurants" },
    ],
  },
  {
    title: "Get in touch",
    links: [
      { label: "Book a call", href: "/book" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
]

const SOCIAL_LINKS = [
  { label: "GitHub", href: GITHUB_URL, icon: FaGithub },
  { label: "LinkedIn", href: LINKEDIN_URL, icon: FaLinkedin },
  { label: "Email", href: `mailto:${CONTACT_EMAIL}`, icon: Mail },
]

/* Pages that are themselves the way to get in touch skip the invitation. */
const NO_INVITE = ["/contact", "/book"]

export function Footer() {
  const pathname = usePathname()
  const year = new Date().getFullYear()
  const invite = !NO_INVITE.includes(pathname)

  return (
    <footer className={styles.footer}>
      {/* The closing invitation: one clear next step, on porcelain, with
          the footer's jade glowing up beneath it. */}
      {invite && (
        <section className={styles.invite} aria-labelledby="footer-invite-heading">
          <p className={styles.inviteTag}>Let&apos;s work together</p>
          <h2 id="footer-invite-heading" className={styles.inviteHeading}>
            Ready to bring in <span>more customers</span>?
          </h2>
          <p className={styles.inviteCopy}>
            Tell me about your business. You&apos;ll get a clear plan and a fixed price before any work starts.
          </p>
          <div className={styles.inviteActions}>
            <Pill href="/book">Book a free call</Pill>
            <Link href="/contact" className={styles.inviteLink}>Send a message</Link>
          </div>
        </section>
      )}

      <div className={`${styles.ground} ${invite ? "" : styles.groundPlain}`}>
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.brand}>
              <Link href="/" aria-label="Ubaid Dev home" className={styles.logoLink}>
                <BrandLogo height={56} />
              </Link>
              <p className={styles.tagline}>Websites for contractors, clinics and restaurants. Local SEO and custom restaurant POS systems.</p>
              <ul className={styles.socials} aria-label="Elsewhere">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a href={href} className={styles.social} aria-label={label} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      <Icon size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav className={styles.columns} aria-label="Footer">
              {COLUMNS.map((column) => (
                <div key={column.title} className={styles.column}>
                  <p className={styles.columnTitle}>{column.title}</p>
                  <ul>
                    {column.links.map((link) => (
                      <li key={link.href}><Link href={link.href} className={styles.link}>{link.label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <div className={styles.bottom}>
            <p>© {year} Muhammad Ubaidullah. All rights reserved.</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>{CONTACT_EMAIL}</a>
            <a href={`tel:${PHONE_E164}`} className={styles.email}>{PHONE_DISPLAY}</a>
          </div>
        </div>

        {/* The name, set large and cut by the bottom edge. Decorative: the
            logo above already names the site. */}
        <div className={styles.wordmark} aria-hidden="true">
          <svg viewBox="0 0 1000 170" preserveAspectRatio="xMidYMin meet">
            <text x="500" y="160" fontSize="218" textAnchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs">Ubaid Dev</text>
          </svg>
        </div>
      </div>
    </footer>
  )
}
