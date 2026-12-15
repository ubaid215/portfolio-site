"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap, ScrollTrigger, entranceReady } from "@/lib/scroll-motion"

export function ContactMotion({ children, className }: { children: ReactNode; className: string }) {
  const rootRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const media = gsap.matchMedia()
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const entrance = gsap.timeline({ paused: true }).from("[data-contact-line]", {
        yPercent: 105, duration: 1.4, stagger: 0.16, ease: "expo.out",
      })
      // Let the existing first-load intro finish before revealing the contact heading.
      const startEntrance = () => { entrance.play(); introObserver.disconnect() }
      const introObserver = new MutationObserver(() => {
        if (entranceReady()) startEntrance()
      })
      introObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-site-intro", "data-page-enter"] })
      if (entranceReady()) startEntrance()
      const entranceFallback = window.setTimeout(startEntrance, 3500)
      root.querySelectorAll<HTMLElement>("[data-contact-reveal]").forEach((element) => {
        gsap.from(element, {
          clipPath: "inset(0 0 100% 0)", y: 16, duration: 1.2, ease: "expo.out",
          scrollTrigger: { trigger: element, start: "top 90%", once: true },
        })
      })
      // The planner card rises in after the heading.
      gsap.fromTo("[data-contact-planner]", { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.3, ease: "expo.out", delay: 0.35 })
      gsap.fromTo("[data-contact-next] li", { y: 50, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.12,
        scrollTrigger: { trigger: "[data-contact-next]", start: "top 75%", once: true },
      })
      return () => { introObserver.disconnect(); window.clearTimeout(entranceFallback) }
    }, root)
    let disposed = false
    void document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; media.revert() }
  }, [])
  return <div className={className} ref={rootRef}>{children}</div>
}
