"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap, MOTION_OK, ScrollTrigger, setupReveals, SplitText, whenIntroDone } from "@/lib/scroll-motion"

/* All homepage motion lives here so the sections stay plain server markup.
   Everything sits inside matchMedia, so reduced-motion visitors get the
   finished page and every effect is reverted cleanly on unmount. */
export function HomeMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const media = gsap.matchMedia()
    let stopIntroWait = () => {}

    /* Hero entrance, the live feed loop, the marquee and section reveals. */
    media.add(MOTION_OK, () => {
      const title = root.querySelector<HTMLElement>("[data-hero-title]")
      const fades = root.querySelectorAll<HTMLElement>("[data-hero-fade]")
      const feed = root.querySelector<HTMLElement>("[data-feed]")
      const items = root.querySelectorAll<HTMLElement>("[data-feed-item]")
      const progress = root.querySelector<HTMLElement>("[data-feed-progress]")
      let split: SplitText | null = null

      if (title) {
        split = SplitText.create(title, { type: "lines", mask: "lines", autoSplit: true, linesClass: "split-line" })
        gsap.set(split.lines, { yPercent: 115 })
      }
      if (feed) gsap.set(items, { autoAlpha: 0, y: 18 })

      stopIntroWait = whenIntroDone(() => {
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } })
        if (title && split) {
          intro.set(title, { visibility: "visible" })
            .to(split.lines, { yPercent: 0, duration: 1.3, stagger: 0.1 })
        }
        intro.fromTo(fades, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.35)
        if (feed) {
          intro.fromTo(feed, { autoAlpha: 0, y: 60, rotate: 1.5 }, { autoAlpha: 1, y: 0, rotate: 0, duration: 1.4 }, 0.45)

          /* The enquiry plays out, holds, clears, and plays again. */
          const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.4, delay: 1.3 })
          items.forEach((item, index) => {
            loop.to(item, { autoAlpha: 1, y: 0, duration: 0.6, ease: "back.out(1.6)" }, index * 0.9)
          })
          if (progress) loop.fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: items.length * 0.9, ease: "none" }, 0)
          loop.to({}, { duration: 2.4 })
          loop.to(items, { autoAlpha: 0, y: -10, duration: 0.45, stagger: 0.04, ease: "power2.in" })
          if (progress) loop.to(progress, { scaleX: 0, duration: 0.45, ease: "power2.in" }, "<")
          loop.set(items, { y: 18 })
        }
      })

      /* Marquee: a steady drift that speeds up and flips with scroll. */
      const track = root.querySelector<HTMLElement>("[data-marquee-track]")
      let marqueeTrigger: ScrollTrigger | null = null
      if (track) {
        const drift = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 })
        marqueeTrigger = ScrollTrigger.create({
          trigger: track,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(self.getVelocity()) / 400)
            gsap.to(drift, { timeScale: boost * self.direction, duration: 0.25, overwrite: true })
            gsap.to(drift, { timeScale: self.direction, duration: 1.2, delay: 0.25, overwrite: false })
          },
        })
      }

      const undoReveals = setupReveals(root)

      return () => {
        undoReveals()
        split?.revert()
        marqueeTrigger?.kill()
      }
    }, root)

    /* Desktop only: pinned horizontal leaks, sticky system progress, hero drift. */
    media.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
      gsap.to("[data-hero-identity]", {
        y: -50, ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: 0.8 },
      })

      const pin = root.querySelector<HTMLElement>("[data-leaks-pin]")
      const viewport = root.querySelector<HTMLElement>("[data-leaks-viewport]")
      const track = root.querySelector<HTMLElement>("[data-leaks-track]")
      if (pin && viewport && track) {
        viewport.setAttribute("data-pinned", "")
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        })
        track.querySelectorAll<HTMLElement>("[data-leaks-card]").forEach((card) => {
          const vignette = card.querySelector("[data-vignette]")
          gsap.from(card, {
            scale: 0.9, rotate: 2, autoAlpha: 0.35, ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: slide, start: "left 100%", end: "left 72%", scrub: true },
          })
          if (vignette) {
            gsap.from(vignette.children, {
              x: 40, autoAlpha: 0, stagger: 0.12, duration: 0.7, ease: "power3.out",
              scrollTrigger: { trigger: card, containerAnimation: slide, start: "left 70%", toggleActions: "play none none reverse" },
            })
          }
        })
      }

      const partsWrap = root.querySelector<HTMLElement>("[data-system-parts]")
      if (partsWrap) {
        partsWrap.setAttribute("data-tracked", "")
        gsap.fromTo("[data-system-progress]", { scaleY: 0 }, {
          scaleY: 1, ease: "none",
          scrollTrigger: { trigger: partsWrap, start: "top 60%", end: "bottom 60%", scrub: true },
        })
        partsWrap.querySelectorAll<HTMLElement>("[data-system-part]").forEach((part) => {
          /* Parts light up as the rail reaches them and stay lit once passed. */
          ScrollTrigger.create({
            trigger: part,
            start: "top 62%",
            onEnter: () => part.setAttribute("data-active", ""),
            onLeaveBack: () => part.removeAttribute("data-active"),
          })
        })
      }

      return () => {
        viewport?.removeAttribute("data-pinned")
        partsWrap?.removeAttribute("data-tracked")
        partsWrap?.querySelectorAll("[data-active]").forEach((part) => part.removeAttribute("data-active"))
      }
    }, root)

    /* Pointer-only niceties: magnetic buttons and tilting project cards. */
    media.add(`(hover: hover) and (pointer: fine) and ${MOTION_OK}`, () => {
      const cleanups: Array<() => void> = []
      root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((element) => {
        const xTo = gsap.quickTo(element, "x", { duration: 0.45, ease: "power3.out" })
        const yTo = gsap.quickTo(element, "y", { duration: 0.45, ease: "power3.out" })
        let bounds: DOMRect | null = null
        const enter = () => { bounds = element.getBoundingClientRect() }
        const move = (event: PointerEvent) => {
          if (!bounds) enter()
          if (!bounds) return
          xTo(gsap.utils.clamp(-10, 10, (event.clientX - bounds.left - bounds.width / 2) * 0.13))
          yTo(gsap.utils.clamp(-8, 8, (event.clientY - bounds.top - bounds.height / 2) * 0.18))
        }
        const reset = () => { bounds = null; xTo(0); yTo(0) }
        element.addEventListener("pointerenter", enter)
        element.addEventListener("pointermove", move)
        element.addEventListener("pointerleave", reset)
        element.addEventListener("focus", reset)
        cleanups.push(() => {
          element.removeEventListener("pointerenter", enter)
          element.removeEventListener("pointermove", move)
          element.removeEventListener("pointerleave", reset)
          element.removeEventListener("focus", reset)
        })
      })

      root.querySelectorAll<HTMLElement>("[data-project-card]").forEach((card) => {
        const surface = card.querySelector<HTMLElement>("[data-project-link]")
        if (!surface) return
        const rotateX = gsap.quickTo(surface, "rotationX", { duration: 0.6, ease: "power3.out" })
        const rotateY = gsap.quickTo(surface, "rotationY", { duration: 0.6, ease: "power3.out" })
        gsap.set(surface, { transformPerspective: 1200 })
        const move = (event: PointerEvent) => {
          const bounds = card.getBoundingClientRect()
          rotateX(((event.clientY - bounds.top) / bounds.height - 0.5) * -5)
          rotateY(((event.clientX - bounds.left) / bounds.width - 0.5) * 6)
        }
        const reset = () => { rotateX(0); rotateY(0) }
        card.addEventListener("pointermove", move)
        card.addEventListener("pointerleave", reset)
        cleanups.push(() => {
          card.removeEventListener("pointermove", move)
          card.removeEventListener("pointerleave", reset)
        })
      })

      return () => cleanups.forEach((cleanup) => cleanup())
    }, root)

    let disposed = false
    void document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; stopIntroWait(); media.revert() }
  }, [])

  return <div ref={rootRef}>{children}</div>
}
