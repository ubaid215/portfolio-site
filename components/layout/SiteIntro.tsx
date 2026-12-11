"use client"

import { useCallback, useEffect, useRef, useState, type RefObject } from "react"
import Image from "next/image"
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react"
import portrait from "../../public/images/portfolio-img.png"
import { LogoMark } from "./LogoMark"
import styles from "./SiteIntro.module.css"

/** Which loading screen plays on the first homepage visit of a session. */
export const INTRO_VARIANT: "signature" | "minimal" | "portrait" = "signature"

const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const
const EASE_OUT = [0.22, 1, 0.36, 1] as const

/** Longest each variant may run before the JS fallback ends it (ms). */
const FALLBACK_MS = { portrait: 3200, signature: 3400, minimal: 2200 } as const

export function SiteIntro() {
  if (INTRO_VARIANT === "signature") return <SignatureIntro />
  if (INTRO_VARIANT === "minimal") return <MinimalIntro />
  return <PortraitIntro />
}

/** Marks the intro done for this visit: the page content starts its entrance. */
function markDone() {
  document.documentElement.dataset.siteIntro = "done"
  try { sessionStorage.setItem("site-intro-seen", "1") } catch {}
}

/**
 * Shared gate: skips when app/layout.tsx already marked the visit done, when the
 * visitor prefers reduced motion, or when the CSS failsafe has already hidden the
 * screen; ends it on Escape or after the variant's fallback time.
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

function SignatureIntro() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const progress = useMotionValue(0)
  const count = useTransform(progress, (v) => Math.round(v * 100))

  // Exit: the page starts its entrance while the screen slides up over it.
  const end = useCallback(() => {
    markDone()
    setVisible(false)
  }, [])

  useIntroGate(ref, visible, end, FALLBACK_MS.signature)

  useEffect(() => {
    let controls: ReturnType<typeof animate> | undefined
    // Start on the first frame, like the mark's own animations, so a slow
    // hydration cannot push the counter ahead of the drawing.
    const frame = window.requestAnimationFrame(() => {
      controls = animate(progress, 1, {
        // The mark settles at ~1.3s; the screen then slides up over 0.9s (~2.3s in all).
        duration: 1.35,
        delay: 0.05,
        ease: EASE_IN_OUT,
        onComplete: end,
      })
    })
    return () => {
      window.cancelAnimationFrame(frame)
      controls?.stop()
    }
  }, [end, progress])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="signature"
          ref={ref}
          className={`${styles.screen} ${styles.signature}`}
          exit={{ y: "-101%", transition: { duration: 0.9, ease: EASE_IN_OUT } }}
        >
          <div className={styles.corners} aria-hidden="true">
            <span>Ubaid Dev</span>
            <span>Full stack developer</span>
          </div>

          <div className={styles.lockup} aria-hidden="true">
            <LogoMark draw delay={0.05} duration={1.1} tone="onInk" size="clamp(4.75rem, 13vw, 8.5rem)" />
            <div className={styles.mask}>
              <motion.p
                className={styles.wordmark}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.45, duration: 0.75, ease: EASE_OUT }}
              >
                Ubaid <span>Dev</span>
              </motion.p>
            </div>
            <motion.p
              className={styles.tagline}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.55, ease: EASE_OUT }}
            >
              Your goals shape what I build.
            </motion.p>
          </div>

          <div className={styles.footer}>
            <button type="button" onClick={end} className={styles.skip}>
              Skip intro <span aria-hidden="true">↗</span>
            </button>
            <span className={styles.counter} aria-hidden="true">
              <motion.span>{count}</motion.span>
              <span className={styles.percent}>%</span>
            </span>
          </div>
          <motion.span className={styles.progress} style={{ scaleX: progress }} aria-hidden="true" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ───────────────────────── B. Minimal ───────────────────────── */

function MinimalIntro() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  const end = useCallback(() => {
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
            <LogoMark draw delay={0.05} duration={0.75} tone="onInk" size="clamp(2.75rem, 6vw, 3.5rem)" />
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
