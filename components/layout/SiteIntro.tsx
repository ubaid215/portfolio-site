"use client"

import { useCallback, useEffect, useRef, useState, type RefObject } from "react"
import Image from "next/image"
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react"
import portrait from "../../public/images/portfolio-img.png"
import { LogoMark } from "./LogoMark"
import styles from "./SiteIntro.module.css"

/** Which loading screen plays on the first full page load of a browser session (gated in app/layout.tsx). */
export const INTRO_VARIANT: "signature" | "minimal" | "portrait" = "signature"

const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const
const EASE_OUT = [0.22, 1, 0.36, 1] as const

/** Longest each variant may run before the JS fallback ends it (ms). */
const FALLBACK_MS = { portrait: 3200, signature: 2000, minimal: 2200 } as const

/** Pause at 100% so the tagline can be read before the Signature screen leaves (ms). */
const SIGNATURE_HOLD_MS = 150

export function SiteIntro() {
  if (INTRO_VARIANT === "signature") return <SignatureIntro />
  if (INTRO_VARIANT === "minimal") return <MinimalIntro />
  return <PortraitIntro />
}

/** Marks the intro done for this page load: the page content starts its entrance. */
function markDone() {
  document.documentElement.dataset.siteIntro = "done"
}

/**
 * Shared gate: skips when the visit is already marked done (a client-side page
 * change keeps the root attribute), when the visitor prefers reduced motion, or
 * when the CSS failsafe has already hidden the screen; ends it on Escape or after
 * the variant's fallback time.
 */
function useIntroGate(ref: RefObject<HTMLDivElement | null>, active: boolean, end: () => void, fallbackMs: number) {
  useEffect(() => {
    if (!active) return

    const skipped = document.documentElement.dataset.siteIntro === "done"
    if (!skipped) document.documentElement.dataset.siteIntro = "playing"
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const frame = window.requestAnimationFrame(() => {
      const intro = ref.current
      // CSS may have finished before hydration on a slow connection.
      if (skipped || motionPreference.matches || (intro && getComputedStyle(intro).visibility === "hidden")) {
        end()
      }
    })
    const motionChanged = () => {
      if (motionPreference.matches) end()
    }
    const fallback = window.setTimeout(end, fallbackMs)
    const skipOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") end()
    }
    window.addEventListener("keydown", skipOnEscape)
    motionPreference.addEventListener("change", motionChanged)

    return () => {
      window.clearTimeout(fallback)
      window.cancelAnimationFrame(frame)
      window.removeEventListener("keydown", skipOnEscape)
      motionPreference.removeEventListener("change", motionChanged)
    }
  }, [active, end, fallbackMs, ref])
}

/* ───────────────────────── A. Signature ───────────────────────── */

/** Duration of the exit handoff, in seconds. */
const SIGNATURE_EXIT_S = 0.6

/** The navbar's logo mark: where the intro mark lands on exit. */
const NAV_MARK_SELECTOR = ".site-navbar .brand-logo-mark"

function SignatureIntro() {
  const ref = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLDivElement>(null)
  const leaving = useRef(false)
  const [visible, setVisible] = useState(true)
  const progress = useMotionValue(0)
  const count = useTransform(progress, (v) => Math.round(v * 100))

  /*
   * Exit: the ink backdrop slides up, the text fades, and the mark flies into the
   * navbar logo's place, shrinking and easing into the theme colours. The page
   * starts its entrance underneath. Without a visible navbar logo the whole
   * screen slides up instead.
   */
  const end = useCallback(() => {
    if (leaving.current) return
    leaving.current = true
    const screen = ref.current
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    // Already hidden by the gate (skipped visit) or by the CSS failsafe.
    if (!screen || reduce || getComputedStyle(screen).display === "none" || getComputedStyle(screen).visibility === "hidden") {
      markDone()
      setVisible(false)
      return
    }

    // Keeps the screen shown after the visit is marked done (see the CSS gate).
    screen.setAttribute("data-leaving", "")
    markDone()

    const mark = markRef.current
    const target = document.querySelector(NAV_MARK_SELECTOR)
    const from = mark?.getBoundingClientRect()
    const to = target?.getBoundingClientRect()
    const canFly = mark && from && to && from.width > 0 && to.width > 0 && to.bottom > 0 && to.top < window.innerHeight

    if (!canFly) {
      animate(screen, { y: "-101%" }, { duration: SIGNATURE_EXIT_S, ease: EASE_IN_OUT }).then(() => setVisible(false))
      return
    }

    const root = document.documentElement
    root.dataset.logoHandoff = "flying"
    if (backdropRef.current) animate(backdropRef.current, { y: "-101%" }, { duration: SIGNATURE_EXIT_S, ease: EASE_IN_OUT })
    animate(
      mark,
      {
        x: to.left + to.width / 2 - (from.left + from.width / 2),
        y: to.top + to.height / 2 - (from.top + from.height / 2),
        scale: to.width / from.width,
      },
      { duration: SIGNATURE_EXIT_S, ease: EASE_IN_OUT },
    ).then(() => {
      delete root.dataset.logoHandoff
      setVisible(false)
    })
  }, [])

  useIntroGate(ref, visible, end, FALLBACK_MS.signature)

  // A remount (or unmount mid-flight) must not leave the navbar logo hidden.
  useEffect(() => () => { delete document.documentElement.dataset.logoHandoff }, [])

  useEffect(() => {
    let controls: ReturnType<typeof animate> | undefined
    let hold = 0
    // Start on the first frame, like the mark's own animations, so a slow
    // hydration cannot push the counter ahead of the drawing.
    const frame = window.requestAnimationFrame(() => {
      // Shows the counter only once it moves: before the script runs (a
      // slow dev compile, say) the screen stays blank, not frozen at 0%.
      ref.current?.setAttribute("data-counting", "")
      controls = animate(progress, 1, {
        // The mark settles at ~0.75s and the counter reaches 100% at ~0.9s. A short
        // hold, then the 0.6s handoff: the page starts showing at ~1s (~1.65s in all).
        duration: 0.85,
        delay: 0.05,
        ease: EASE_IN_OUT,
        onComplete: () => {
          hold = window.setTimeout(end, SIGNATURE_HOLD_MS)
        },
      })
    })
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(hold)
      controls?.stop()
    }
  }, [end, progress])

  if (!visible) return null

  return (
    <div ref={ref} className={`${styles.screen} ${styles.signature}`} aria-hidden="true">
      <div ref={backdropRef} className={styles.backdrop} aria-hidden="true" />

      <div className={styles.lockup} aria-hidden="true">
        <div ref={markRef} className={styles.handoffMark}>
          <LogoMark draw delay={0.05} duration={0.7} tone="vars" size="clamp(4.75rem, 13vw, 8.5rem)" />
        </div>
        <div className={`${styles.mask} ${styles.fade}`}>
          <motion.p
            className={styles.wordmark}
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.25, duration: 0.5, ease: EASE_OUT }}
          >
            Ubaid <span>Dev</span>
          </motion.p>
        </div>
        <div className={styles.fade}>
          <motion.p
            className={styles.tagline}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.4, ease: EASE_OUT }}
          >
            Your goals shape what I build.
          </motion.p>
        </div>
      </div>

      <div className={`${styles.footer} ${styles.fade}`}>
        <span className={styles.counter} aria-hidden="true">
          <motion.span>{count}</motion.span>
          <span className={styles.percent}>%</span>
        </span>
      </div>
      <motion.span className={`${styles.progress} ${styles.fade}`} style={{ scaleX: progress }} aria-hidden="true" />
    </div>
  )
}

/* ───────────────────────── B. Minimal ───────────────────────── */

function MinimalIntro() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  const end = useCallback(() => {
    // Keeps the screen shown during its exit after the visit is marked done.
    ref.current?.setAttribute("data-leaving", "")
    markDone()
    setVisible(false)
  }, [])

  useIntroGate(ref, visible, end, FALLBACK_MS.minimal)

  // Draw 0.05–0.8s, then a 0.35s scale-and-fade exit: about 1.2s in all.
  useEffect(() => {
    let timer = 0
    const frame = window.requestAnimationFrame(() => {
      timer = window.setTimeout(end, 850)
    })
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [end])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="minimal"
          ref={ref}
          className={`${styles.screen} ${styles.minimal}`}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: EASE_OUT } }}
        >
          <motion.div
            className={styles.minimalLockup}
            aria-hidden="true"
            exit={{ scale: 1.12, transition: { duration: 0.35, ease: EASE_OUT } }}
          >
            <LogoMark draw delay={0.05} duration={0.75} tone="onStone" size="clamp(2.75rem, 6vw, 3.5rem)" />
            <span className={styles.minimalTrack}>
              <motion.span
                className={styles.minimalLine}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.05, duration: 0.75, ease: EASE_IN_OUT }}
              />
            </span>
          </motion.div>
          <button type="button" onClick={end} className={`${styles.skip} ${styles.minimalSkip}`}>
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ───────────────────────── C. Portrait (original) ───────────────────────── */

function PortraitIntro() {
  const introRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  const finish = useCallback(() => {
    markDone()
    setVisible(false)
  }, [])

  // The CSS exit normally completes the sequence; this also covers a paused animation.
  useIntroGate(introRef, visible, finish, FALLBACK_MS.portrait)

  if (!visible) return null

  return (
    <div
      ref={introRef}
      className={styles.intro}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) finish()
      }}
    >
      <div className={styles.topline} aria-hidden="true">
        <span>MUHAMMAD UBAIDULLAH</span>
        <span>INDEPENDENT DEVELOPER</span>
      </div>

      <div className={styles.center} aria-hidden="true">
        <span className={styles.backdropName}>UBAID</span>
        <div className={styles.portraitFrame}>
          <Image
            src={portrait}
            alt=""
            fill
            sizes="(max-width: 600px) 60vw, (max-width: 1000px) 38vw, 360px"
            preload
            placeholder="blur"
            className={styles.portrait}
          />
          <span className={styles.revealRule} />
        </div>
        <div className={styles.caption}>
          <span>01 / 01</span>
          <span>Websites &amp; custom applications</span>
        </div>
      </div>

      <div className={styles.bottomline}>
        <span aria-hidden="true">CRAFTED FOR WHAT COMES NEXT</span>
        <button type="button" onClick={finish} className={styles.skip}>
          Skip intro <span aria-hidden="true">↗</span>
        </button>
      </div>
    </div>
  )
}
