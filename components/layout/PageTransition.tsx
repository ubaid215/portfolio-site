"use client"

import { useEffect, useRef } from "react"
import { usePathname, useRouter } from "next/navigation"
import { CustomEase } from "gsap/CustomEase"
import { gsap, SplitText } from "@/lib/scroll-motion"
import styles from "./PageTransition.module.css"

gsap.registerPlugin(CustomEase)
// A hard start and a soft landing, for the cover lifting off.
const HOP = CustomEase.create("pageHop", "0.9, 0, 0.1, 1")

/* A short hook for the page being opened, shown on the band while it loads.
   Promises only, no numbers or timelines. */
const PAGE_HOOKS: Record<string, string> = {
  "/": "Get found. Look trusted. Get chosen.",
  "/work": "Websites and brands built to be chosen.",
  "/services": "Website, brand, SEO and AI search, done together.",
  "/about": "Meet the person who builds it.",
  "/contact": "Let\u2019s get you found locally.",
  "/book": "Let\u2019s talk it through.",
  "/clinics": "Look like the clinic patients trust.",
  "/home-services": "Be the name they call first.",
  "/restaurants": "Get found when they\u2019re hungry nearby.",
  "/guides": "Plain answers, no jargon.",
  "/privacy": "Your data, handled with care.",
}

function pageHook(pathname: string) {
  if (PAGE_HOOKS[pathname]) return PAGE_HOOKS[pathname]
  if (pathname.startsWith("/work/")) return "Here\u2019s how it was built."
  if (pathname.startsWith("/guides/")) return "A plain-language guide."
  return "One moment."
}

/**
 * Page transitions: a band that opens into a cover.
 *
 * Cover: a jade band exactly as tall as the hook sweeps across
 * the middle of the screen from the left, uncovering a short hook for that page, then opens
 * up and down until it fills the screen. Reveal: once the new route commits,
 * the hook's words drop out upward with a small spring and the cover lifts
 * off the top, uncovering the new page from the bottom.
 *
 * Runs on every internal link to another page. Hash links on the same page,
 * new tabs, downloads, back/forward and reduced motion skip it.
 */
export function PageTransition() {
  const router = useRouter()
  const pathname = usePathname()
  const rootRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLParagraphElement>(null)
  const splitRef = useRef<SplitText | null>(null)
  const pendingRef = useRef(false)
  const fallbackRef = useRef<number | undefined>(undefined)
  // The cover's edges in viewport percent: right edge, top edge, bottom edge.
  const shape = useRef({ right: 0, top: 45, bottom: 55 })

  const draw = () => {
    const { right, top, bottom } = shape.current
    rootRef.current?.style.setProperty("--clip", `polygon(0% ${top}%, ${right}% ${top}%, ${right}% ${bottom}%, 0% ${bottom}%)`)
  }

  /* Half the band's height as a share of the viewport, so the band fits the name. */
  const half = () => {
    const title = titleRef.current
    return title ? (title.offsetHeight / window.innerHeight) * 50 : 5
  }

  const reveal = () => {
    const root = rootRef.current
    if (!root) return
    window.clearTimeout(fallbackRef.current)
    const words = splitRef.current?.words ?? []
    gsap.timeline({
      defaults: { duration: 1, ease: HOP },
      onComplete: () => {
        splitRef.current?.revert()
        splitRef.current = null
        gsap.set(root, { visibility: "hidden" })
        pendingRef.current = false
      },
    })
      .to(words, { yPercent: -120, duration: 0.5, stagger: { amount: 0.25 }, ease: "elastic.in(1, 1)" })
      .to(shape.current, { bottom: 0, onUpdate: draw }, "<+0.25")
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
      const title = titleRef.current
      if (!root || !title) return
      event.preventDefault()
      pendingRef.current = true

      splitRef.current?.revert()
      title.textContent = pageHook(url.pathname)
      splitRef.current = SplitText.create(title, { type: "words", mask: "words" })

      const h = half()
      const top = 50 - h
      const bottom = 50 + h
      Object.assign(shape.current, { right: 0, top, bottom })
      draw()
      gsap.set(root, { visibility: "visible" })
      gsap.timeline({ defaults: { duration: 0.9, ease: "expo.inOut", onUpdate: draw } })
        .to(shape.current, { right: 100 })
        .to(shape.current, { top: 0, bottom: 100 })
        .add(() => {
          router.push(url.pathname + url.search + url.hash)
          // If the route never commits, do not leave the screen covered.
          fallbackRef.current = window.setTimeout(reveal, 2500)
        })
    }

    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
     
    // reveal and draw only read refs, so they are safe to leave out.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router])

  useEffect(() => {
    if (pendingRef.current) reveal()
     
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => () => window.clearTimeout(fallbackRef.current), [])

  return (
    <div ref={rootRef} className={styles.root} aria-hidden="true">
      <p ref={titleRef} className={styles.title}>Loading</p>
    </div>
  )
}
