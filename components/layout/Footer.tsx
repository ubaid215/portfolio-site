"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, useInView } from "motion/react"
import { useRef } from "react"
import { Mail } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site"
import styles from "./Footer.module.css"
import { BrandLogo } from "./BrandLogo"

/* ── Data ─────────────────────────────────────────────────────────── */
const FOOTER_LINKS = [
  { label: "Work",     href: "/work"     },
  { label: "About",    href: "/about"    },
  { label: "Services", href: "/services" },
  { label: "Restaurants", href: "/restaurants" },
  { label: "Guides",   href: "/guides"   },
  { label: "Book a call", href: "/book"  },
  { label: "Contact",  href: "/contact"  },
  { label: "Privacy",  href: "/privacy"  },
]

const SOCIAL_LINKS = [
  { label: "GitHub",   href: GITHUB_URL, icon: FaGithub },
  { label: "LinkedIn", href: LINKEDIN_URL, icon: FaLinkedin },
  { label: "Email",    href: `mailto:${CONTACT_EMAIL}`, icon: Mail },
]

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const

/* ── Sub-components ────────────────────────────────────────────────── */

// Hover-reveal underline link
function FooterNavLink({ label, href }: { label: string; href: string }) {
  return (
    <Link href={href} className={styles.navLink}>
      <span className={styles.navLabel}>{label}</span>
    </Link>
  )
}

// Social icon button
function SocialButton({
  href, label, Icon, delay,
}: {
  href: string
  label: string
  Icon: React.ComponentType<{ size?: number }>
  delay: number
}) {
  return (
    <motion.a
      data-framer-motion
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.5, delay, ease: EASE_LUXURY }}
      className={styles.socialButton}
    >
      <span className={styles.socialIcon} aria-hidden="true"><Icon size={16} /></span>
      <span className={styles.socialLabel}>{label}</span>
    </motion.a>
  )
}

/* ── Main Footer ──────────────────────────────────────────────────── */
export function Footer() {
  const pathname = usePathname()
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  const year = new Date().getFullYear()

  return (
    <footer ref={ref} className={styles.footer}>
      {/* Decorative accent glow — top-left */}
      <div aria-hidden="true" className={styles.glow} />

      <div className={styles.container}>
        {/* The homepage already ends with its own contact invitation. */}
        {pathname !== "/" && (
          <div className={styles.invite}>
            <motion.p
              data-framer-motion
              className={styles.inviteEyebrow}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE_LUXURY }}
            >
              Have something in mind?
            </motion.p>

            <div className={styles.inviteHeadingClip}>
              <motion.h2
                className={`type-page ${styles.inviteHeading}`}
                data-framer-motion
                initial={{ y: "105%" }}
                animate={isInView ? { y: "0%" } : {}}
                transition={{ duration: 0.8, ease: EASE_LUXURY }}
              >
                Good work starts with a conversation.
              </motion.h2>
            </div>

            <motion.div
              data-framer-motion
              className={styles.inviteRow}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.25, ease: EASE_LUXURY }}
            >
              <p className={styles.inviteCopy}>
                Share your idea or your biggest challenge. Let&apos;s see where I can help.
              </p>
              <Link href="/contact" className={styles.cta}>Start a conversation</Link>
            </motion.div>
          </div>
        )}

        {/* ── Middle: Nav + Social ────────────────────────────────── */}
        <div className={styles.footerGrid}>
          {/* Brand col */}
          <div className={styles.brand}>
            <Link href="/" aria-label="Ubaid Dev home" className={styles.logoLink}>
              <BrandLogo height={64} />
            </Link>
            <p className={styles.tagline}>
              Independent developer.<br />
              Websites, products &amp; AI.
            </p>

            {/* Availability badge */}
            <div className={styles.badge}>
              <span className={styles.badgeDot} />
              <span className={styles.badgeLabel}>Booking projects</span>
            </div>
          </div>

          {/* Nav links col */}
          <div>
            <p className={styles.columnLabel}>Navigation</p>
            <ul className={styles.navigationList}>
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <FooterNavLink label={label} href={href} />
                </li>
              ))}
            </ul>
          </div>

          {/* Social col */}
          <div>
            <p className={styles.columnLabel}>Connect</p>
            <div className={styles.socialList}>
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }, i) => (
                <SocialButton key={label} href={href} label={label} Icon={Icon} delay={0.3 + i * 0.07} />
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom: copyright row ───────────────────────────────── */}
        <div className={styles.bottomRow}>
          <p className={styles.copyright}>© {year} Muhammad Ubaidullah. All rights reserved.</p>
          <p className={styles.credit}>
            Designed &amp; built by
            <span className={styles.creditName}>ubaid.dev</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
