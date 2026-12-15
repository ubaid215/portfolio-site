"use client"

import { useEffect, useRef } from "react"
import { usePathname, useRouter } from "next/navigation"
import { gsap } from "@/lib/scroll-motion"
import styles from "./PageTransition.module.css"

/** Slow start, slow landing: the wipe glides rather than snaps. */
const EASE = "expo.inOut"

/**
 * Page transitions: a two-layer colour wipe, no words.
 *
 * Cover: a dark layer rises from the bottom of the screen and a jade layer
 * follows just behind it, until jade fills the screen. Reveal: once the new
 * route commits, the jade layer lifts off the top, the dark layer follows it,
 * and the new page is uncovered from the bottom.
 *
 * While the screen is covered, <html data-page-enter> is set, so each page holds
 * its hero entrance until the wipe has lifted (see whenIntroDone).
 *
 * Runs on every internal link to another page. Hash links on the same page,
 * new tabs, downloads, back/forward and reduced motion skip it.
 */
export function PageTransition() {
  const router = useRouter()
  const pathname = usePathname()
  const rootRef = useRef<HTMLDivElement>(null)
  const pendingRef = useRef(false)
  const fallbackRef = useRef<number | undefined>(undefined)

  const layers = () => Array.from(rootRef.current?.children ?? []) as HTMLElement[]

  const reveal = () => {
    const root = rootRef.current
    if (!root) return
    window.clearTimeout(fallbackRef.current)
    const [dark, jade] = layers()
    gsap.timeline({
      defaults: { duration: 1, ease: EASE },
      onComplete: () => {
        gsap.set(root, { visibility: "hidden" })
        pendingRef.current = false
      },
    })
      .to(jade, { clipPath: "inset(0% 0% 100% 0%)" })
      .to(dark, { clipPath: "inset(0% 0% 100% 0%)" }, "<0.14")
      // Hand over while the last layer is still leaving, so the page's own
      // entrance overlaps the end of the wipe instead of waiting for it.
      .add(() => { delete document.documentElement.dataset.pageEnter }, "-=0.55")
  }

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")

    // Capture phase, so the transition claims the click before next/link does.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (reduced.matches || pendingRef.current) return
      const link = event.composedPath().find((node): node is HTMLAnchorElement => node instanceof HTMLAnchorElement)
      if (!link || !link.href || link.hasAttribute("download")) return
      if (link.target && link.target !== "_self") return
      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return

      const root = rootRef.current
      if (!root) return
      event.preventDefault()
      pendingRef.current = true

      const [dark, jade] = layers()
      gsap.set([dark, jade], { clipPath: "inset(100% 0% 0% 0%)" })
      gsap.set(root, { visibility: "visible" })
      gsap.timeline({ defaults: { duration: 0.85, ease: EASE } })
        .to(dark, { clipPath: "inset(0% 0% 0% 0%)" })
        .to(jade, { clipPath: "inset(0% 0% 0% 0%)" }, "<0.14")
        .add(() => {
          document.documentElement.dataset.pageEnter = "covered"
          router.push(url.pathname + url.search + url.hash)
          // If the route never commits, do not leave the screen covered.
          fallbackRef.current = window.setTimeout(reveal, 2500)
        })
    }

    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)

    // reveal and layers only read refs, so they are safe to leave out.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router])

  useEffect(() => {
    if (pendingRef.current) reveal()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => () => {
    window.clearTimeout(fallbackRef.current)
    delete document.documentElement.dataset.pageEnter
  }, [])

  return (
    <div ref={rootRef} className={styles.root} aria-hidden="true">
      <span className={styles.dark} />
      <span className={styles.jade} />
    </div>
  )
}
