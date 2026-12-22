"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap, MOTION_OK, ScrollTrigger, setupHeroDepth, setupReveals, whenIntroDone } from "@/lib/scroll-motion"

/* Scroll reveals for the niche landing pages. The hero stays static so the
   headline is the first paint for visitors arriving from search. */
export function NicheMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const media = gsap.matchMedia()
    // Reveals wait for the logo intro so the first screen animates in view.
    const stopIntroWait = whenIntroDone(() => {
      media.add(MOTION_OK, () => {
        setupHeroDepth(root)
        return setupReveals(root)
      }, root)
    })
    let disposed = false
    void document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; stopIntroWait(); media.revert() }
  }, [])

  return <div ref={rootRef}>{children}</div>
}
