"use client"

/**
 * Navbar.tsx
 *
 * - Scroll-aware: full-width bar that shrinks to a centred pill once the page scrolls.
 * - Menu: the bar itself morphs into a card and grows down into the menu with a small
 *   spring bounce. Desktop shows a preview image for the link under the pointer.
 * - Escape, the backdrop and every link close it; the page cannot scroll behind it.
 */

import { useEffect, useRef, useState, useCallback } from "react"
import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from "motion/react"

import { BrandLogo } from "@/components/layout/BrandLogo"
import workImage from "../../public/images/navbar/work.webp"
import aboutImage from "../../public/images/navbar/about.webp"
import servicesImage from "../../public/images/navbar/services.webp"
import contactImage from "../../public/images/navbar/contact.webp"

/* ── Types ───────────────────────────────────────────────────────────── */
interface NavLink {
  label: string
  href: string
  image: StaticImageData
}

const NAV_LINKS: NavLink[] = [
  { label: "Work",     href: "/work",     image: workImage     },
  { label: "About",    href: "/about",    image: aboutImage    },
  { label: "Services", href: "/services", image: servicesImage },
  { label: "Contact",  href: "/contact",  image: contactImage  },
]

function AnimatedNavLabel({ label }: { label: string }) {
  return (
    <span className="navbar-link-label">
      <span>{label}</span>
      <span aria-hidden="true">{label}</span>
    </span>
  )
}

/* ── Motion ──────────────────────────────────────────────────────────── */
const EASE_LUXURY = [0.16, 1, 0.3, 1] as const

/** The morph into the open menu: a spring with a small overshoot. */
const OPEN_SPRING = { type: "spring", bounce: 0.28, duration: 0.7 } as const
const CLOSE_TWEEN = { duration: 0.45, ease: EASE_LUXURY } as const

const linkListVariants = {
  closed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  open:   { transition: { staggerChildren: 0.05, delayChildren: 0.12 } },
}

const linkItemVariants = {
  closed: { opacity: 0, y: 18, transition: { duration: 0.2, ease: EASE_LUXURY } },
  open:   { opacity: 1, y: 0,  transition: { duration: 0.55, ease: EASE_LUXURY } },
}

/* ── Component ───────────────────────────────────────────────────────── */
export function Navbar() {
  const [isOpen,   setIsOpen]   = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState(0)
  const [hidden,   setHidden]   = useState(false)
  const reduceMotion = useReducedMotion()

  const { scrollY } = useScroll()
  // Where the current scroll direction started, to tell a nudge from a real scroll.
  const turnPoint = useRef(0)

  // Past 60px the bar becomes a pill. It stays put for the first stretch of the
  // page, then a deliberate scroll down tucks it away; scrolling back up a
  // little (or returning near the top) brings it back.
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 60)
    const previous = scrollY.getPrevious() ?? latest
    const goingDown = latest > previous
    if (goingDown !== latest - turnPoint.current > 0) turnPoint.current = previous
    const travelled = latest - turnPoint.current

    if (latest < 320) setHidden(false)
    else if (travelled > 160) setHidden(true)
    else if (travelled < -40) setHidden(false)
  })

  const toggleMenu = useCallback(() => {
    setActive(0)
    setIsOpen((v) => !v)
  }, [])
  const closeMenu  = useCallback(() => setIsOpen(false),      [])

  // While open: Escape closes, and the page behind cannot scroll. The lock goes on
  // <html> because its overflow-x setting stops body overflow reaching the viewport.
  useEffect(() => {
    if (!isOpen) return
    const root = document.documentElement
    const previous = { overflow: root.style.overflow, gutter: root.style.scrollbarGutter }
    // Keeps the scrollbar's space so the page does not shift sideways.
    root.style.scrollbarGutter = "stable"
    root.style.overflow = "hidden"
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setIsOpen(false) }
    window.addEventListener("keydown", onKey)
    return () => {
      root.style.overflow = previous.overflow
      root.style.scrollbarGutter = previous.gutter
      window.removeEventListener("keydown", onKey)
    }
  }, [isOpen])

  const card = scrolled || isOpen
  // Never tucked away while the menu is open.
  const tucked = hidden && !isOpen
  const morph = reduceMotion ? { duration: 0 } : isOpen ? OPEN_SPRING : CLOSE_TWEEN

  return (
    <>
      {/* ── Backdrop ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            data-framer-motion
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            onClick={closeMenu}
            aria-hidden="true"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 199,
              background: "rgba(21,21,20,0.32)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Bar: morphs into the open menu ────────────────────────── */}
      <motion.header
        data-framer-motion
        data-hidden={tucked}
        // Keyboard users tabbing into the bar bring it back.
        onFocusCapture={() => setHidden(false)}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",   // let clicks pass through padding
          paddingTop: card ? "0.75rem" : "0",
        }}
        animate={{ paddingTop: card ? "0.75rem" : "0", y: tucked ? "-130%" : "0%" }}
        transition={{
          ...morph,
          y: reduceMotion ? { duration: 0 } : { duration: tucked ? 0.35 : 0.5, ease: tucked ? [0.4, 0, 1, 1] : EASE_LUXURY },
        }}
      >
        <motion.nav
          className="site-navbar"
          data-scrolled={scrolled}
          data-open={isOpen}
          data-framer-motion
          aria-label="Main navigation"
          style={{
            display: "flex",
            flexDirection: "column",
            pointerEvents: "auto",
            overflow: "hidden",
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            backgroundColor: isOpen ? "var(--bg)" : "var(--navbar-bg)",
            border: card ? "1px solid var(--border-sub)" : "none",
            borderBottom: card ? "1px solid var(--border-sub)" : "1px solid var(--border)",
          }}
          animate={{
            width: isOpen
              ? "min(920px, calc(100vw - 1.5rem))"
              : scrolled ? "min(780px, calc(100vw - 3rem))" : "100%",
            borderRadius: isOpen ? 28 : scrolled ? 36 : 0,
            boxShadow: card
              ? "0 16px 40px -10px rgba(21,21,20,0.16), 0 0 0 1px var(--border-sub)"
              : "0 0 0 0 rgba(21,21,20,0), 0 0 0 0 rgba(21,21,20,0)",
          }}
          transition={morph}
        >
          {/* Top row */}
          <motion.div
            className="navbar-row"
            animate={{
              paddingLeft:  card ? "1.25rem" : "var(--navbar-edge-padding, 1.5rem)",
              paddingRight: card ? "1.25rem" : "var(--navbar-edge-padding, 1.5rem)",
            }}
            transition={morph}
          >
            <Link href="/" onClick={closeMenu} aria-label="Ubaid Dev home" style={{ display: "inline-flex", alignItems: "center" }}>
              <motion.span
                data-framer-motion
                style={{ display: "inline-flex", userSelect: "none" }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2, ease: EASE_LUXURY }}
              >
                <BrandLogo height={44} priority />
              </motion.span>
            </Link>

            <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
              <Link href="/book" className="desktop-cta" onClick={closeMenu} data-track="book_call_click" data-track-label="navbar">
                <motion.span
                  data-framer-motion
                  className="navbar-cta"
                  whileHover={{ scale: 1.04, backgroundColor: "var(--action-hover)" }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2, ease: EASE_LUXURY }}
                >
                  Book a call
                </motion.span>
              </Link>

              {/* One pill: the Menu button */}
              <div className="navbar-menu-group">
                <motion.button
                  type="button"
                  data-framer-motion
                  onClick={toggleMenu}
                  aria-label={isOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isOpen}
                  aria-controls="site-menu"
                  className="navbar-menu-button"
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2, ease: EASE_LUXURY }}
                >
                  <span className="navbar-menu-word" aria-hidden="true">
                    <span data-on={!isOpen}>Menu</span>
                    <span data-on={isOpen}>Close</span>
                  </span>
                  <span className="navbar-burger" data-open={isOpen} aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* The menu the bar grows into */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                key="menu"
                id="site-menu"
                data-framer-motion
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={reduceMotion ? { duration: 0 } : {
                  height:  isOpen ? OPEN_SPRING : CLOSE_TWEEN,
                  opacity: { duration: 0.25 },
                }}
                style={{ overflow: "hidden" }}
              >
                <div className="navbar-panel" data-lenis-prevent>
                  <motion.ul
                    className="navbar-panel-links"
                    variants={linkListVariants}
                    initial="closed"
                    animate="open"
                    exit="closed"
                    onMouseLeave={() => setActive(0)}
                  >
                    {NAV_LINKS.map(({ label, href }, i) => (
                      <motion.li key={href} variants={linkItemVariants}>
                        <Link
                          href={href}
                          onClick={closeMenu}
                          onMouseEnter={() => setActive(i)}
                          onFocus={() => setActive(i)}
                          className="navbar-menu-link"
                          data-active={active === i}
                        >
                          <span className="navbar-menu-label"><AnimatedNavLabel label={label} /></span>
                        </Link>
                      </motion.li>
                    ))}
                    <motion.li variants={linkItemVariants} className="navbar-sectors">
                      <Link href="/services#pricing" onClick={closeMenu}>Pricing</Link>
                      <Link href="/home-services" onClick={closeMenu}>Home services</Link>
                      <Link href="/restaurants" onClick={closeMenu}>Restaurants</Link>
                      <Link href="/clinics" onClick={closeMenu}>Clinics</Link>
                    </motion.li>
                  </motion.ul>

                  {/* Preview of the link under the pointer (desktop) */}
                  <motion.div
                    className="navbar-preview"
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: EASE_LUXURY }}
                  >
                    <div className="navbar-preview-frame">
                      <AnimatePresence initial={false}>
                        <motion.div
                          key={NAV_LINKS[active].href}
                          className="navbar-preview-image"
                          initial={{ opacity: 0, scale: 1.06 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5, ease: EASE_LUXURY }}
                        >
                          <Image
                            src={NAV_LINKS[active].image}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 360px, 0px"
                            placeholder="blur"
                            style={{ objectFit: "cover" }}
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </motion.div>

                  {/* Mobile: the call button lives in the menu */}
                  <motion.div
                    className="navbar-panel-foot"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, delay: 0.3, ease: EASE_LUXURY }}
                  >
                    <Link href="/book" onClick={closeMenu} className="navbar-cta" data-track="book_call_click" data-track-label="mobile_menu">
                      Book a call
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </motion.header>

      {/* ── Scoped styles ─────────────────────────────────────────── */}
      <style>{`
        .navbar-link,
        .navbar-menu-link {
          --nav-roll-ease: cubic-bezier(0.22, 0.68, 0.2, 1);
          position: relative;
        }

        .navbar-link {
          display: block;
          padding: 0.375rem 0.875rem;
          font-size: 0.9rem;
          font-weight: 400;
          color: var(--fg-muted);
          text-decoration: none;
          transition: color 500ms ease;
        }

        .navbar-link-label {
          position: relative;
          display: inline-block;
          vertical-align: top;
          height: 1.5em;
          line-height: 1.5;
          overflow: hidden;
        }

        .navbar-link-label > span {
          display: block;
          transition: transform 850ms var(--nav-roll-ease);
        }

        .navbar-link-label > span:last-child {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
        }

        .navbar-link::after,
        .navbar-menu-link::after {
          content: "";
          position: absolute;
          left: 0.875rem;
          right: 0.875rem;
          bottom: 0.25rem;
          height: 1px;
          background: var(--accent-ink);
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 950ms var(--nav-roll-ease);
          pointer-events: none;
        }

        .navbar-link:is(:hover, :focus-visible),
        .navbar-menu-link:is(:hover, :focus-visible) {
          color: var(--fg);
        }

        .navbar-link:is(:hover, :focus-visible) .navbar-link-label > span,
        .navbar-menu-link:is(:hover, :focus-visible) .navbar-link-label > span {
          transform: translateY(-100%);
        }

        .navbar-link:is(:hover, :focus-visible)::after,
        .navbar-menu-link:is(:hover, :focus-visible)::after {
          transform: scaleX(1);
          transform-origin: left;
        }

        .navbar-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 0.875rem;
          padding-bottom: 0.875rem;
        }

        .navbar-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.5rem 1.1rem;
          border-radius: 9999px;
          background: var(--action);
          color: var(--action-text);
          font-size: 0.875rem;
          font-weight: 600;
          letter-spacing: 0.01em;
          white-space: nowrap;
          text-decoration: none;
          cursor: pointer;
        }

        /* Menu button: word rolls between Menu and Close, two bars turn into an X. */
        .navbar-menu-group {
          display: inline-flex;
          align-items: center;
          height: 42px;
          padding-right: 3px;
          border-radius: 9999px;
          background: var(--navbar-control-bg);
          border: 1px solid var(--border-sub);
          transition: border-color 300ms ease;
        }
        .navbar-menu-group:hover { border-color: var(--accent); }
        .navbar-menu-divider {
          flex: none;
          width: 1px;
          height: 18px;
          margin-right: 1px;
          background: var(--border);
        }

        .navbar-menu-button {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          height: 40px;
          padding: 0 0.8rem 0 1rem;
          border-radius: 9999px;
          background: none;
          border: 0;
          color: var(--fg);
          font: 500 0.875rem/1 var(--font-body);
          cursor: pointer;
        }
        .navbar-menu-button:focus-visible { outline: 2px solid var(--accent-ink); outline-offset: 3px; }

        .navbar-menu-word {
          position: relative;
          display: inline-grid;
          height: 1em;
          overflow: hidden;
        }
        .navbar-menu-word > span {
          grid-area: 1 / 1;
          transition: transform 500ms cubic-bezier(0.22, 0.68, 0.2, 1), opacity 300ms ease;
        }
        .navbar-menu-word > span[data-on="false"] { transform: translateY(110%); opacity: 0; }
        .navbar-menu-word > span[data-on="false"]:first-child { transform: translateY(-110%); }

        .navbar-burger {
          position: relative;
          width: 16px;
          height: 10px;
        }
        .navbar-burger > span {
          position: absolute;
          left: 0;
          right: 0;
          height: 1.5px;
          border-radius: 2px;
          background: currentColor;
          transition: transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1), top 300ms ease;
        }
        .navbar-burger > span:first-child { top: 1px; }
        .navbar-burger > span:last-child { top: 7.5px; }
        .navbar-burger[data-open="true"] > span:first-child { top: 4.25px; transform: rotate(45deg); }
        .navbar-burger[data-open="true"] > span:last-child { top: 4.25px; transform: rotate(-45deg); }

        /* The open menu */
        .navbar-panel {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          max-height: calc(100dvh - 6.5rem);
          overflow-y: auto;
          padding: 0.5rem 1.25rem 1.25rem;
        }
        .navbar-sectors {
          display: flex;
          flex-wrap: wrap;
          gap: 0 1.15rem;
          padding-top: 0.75rem;
          font-size: 0.9375rem;
        }
        .navbar-sectors a { padding-block: 0.65rem; color: var(--accent-ink); }
        .navbar-sectors a:is(:hover,:focus-visible) { text-decoration: underline; }
        .navbar-panel-links {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .navbar-menu-link {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          padding: 0.7rem 0;
          border-bottom: 1px solid var(--border);
          color: var(--fg);
          text-decoration: none;
        }
        .navbar-menu-label {
          font-family: var(--font-display);
          font-size: clamp(1.75rem, 6vw, 2.5rem);
          font-weight: 500;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }
        .navbar-menu-link .navbar-link-label {
          height: 1.1em;
          line-height: 1.1;
        }
        .navbar-menu-link::after {
          left: 0;
          right: 0;
          bottom: -1px;
        }

        .navbar-preview { display: none; }
        .navbar-preview-frame {
          position: relative;
          aspect-ratio: 4 / 3;
          border-radius: 18px;
          overflow: hidden;
          background: var(--bg-card);
        }
        .navbar-preview-image { position: absolute; inset: 0; }

        .navbar-panel-foot { display: flex; }
        .navbar-panel-foot .navbar-cta { padding: 0.75rem 1.5rem; font-size: 0.9375rem; }

        .navbar-link:focus-visible,
        .navbar-menu-link:focus-visible {
          outline: 2px solid var(--accent-ink);
          outline-offset: 4px;
        }

        @media (prefers-reduced-motion: reduce) {
          .navbar-link-label > span,
          .navbar-link::after,
          .navbar-menu-link::after,
          .navbar-menu-word > span,
          .navbar-burger > span {
            transition: none;
          }
          .navbar-link:is(:hover, :focus-visible) .navbar-link-label > span,
          .navbar-menu-link:is(:hover, :focus-visible) .navbar-link-label > span {
            transform: none;
          }
        }

        @media (min-width: 768px) {
          .site-navbar {
            --navbar-edge-padding: clamp(1.5rem, 5vw, 5rem);
            max-width: 1600px;
          }
          .navbar-panel {
            grid-template-columns: 1.15fr 1fr;
            gap: 2.5rem;
            padding: 0.75rem 1.25rem 1.5rem 1.5rem;
          }
          .navbar-preview { display: block; }
          .navbar-panel-foot { display: none; }
        }

        /* At the top of the page the bar is clear glass: no fill, blur or rule. */
        .site-navbar[data-scrolled="false"][data-open="false"] {
          background: transparent !important;
          border-color: transparent !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
        }

        /* Once scrolled it becomes a frosted pill with a soft top highlight. */
        .site-navbar[data-scrolled="true"][data-open="false"] {
          background-image: linear-gradient(180deg, var(--navbar-sheen), transparent 60%);
        }

        /* Browsers without backdrop blur get a more opaque fill so text stays readable. */
        @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
          .site-navbar { --navbar-bg: var(--navbar-bg-solid); }
        }

        /* The call button sits in the bar from tablet up, in the menu below. */
        .desktop-cta { display: none; }
        @media (min-width: 768px) {
          .desktop-cta { display: inline-flex; }
        }
      `}</style>
    </>
  )
}
