"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap, ScrollTrigger, SplitText, MOTION_OK, setupReveals, whenIntroDone } from "@/lib/scroll-motion"

const DESKTOP = "(min-width: 901px) and (prefers-reduced-motion: no-preference)"
const FINE_POINTER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"

/**
 * Agency-style motion for a case study. Everything is readable without it,
 * and reduced-motion users get the static page.
 * - Title letters rise in; hero copy fades up; the hero drifts up faster than the page.
 * - Hero image: the frame opens out while the picture moves slower than the page (parallax).
 * - Marquee loops, speeds up and leans with scroll velocity, and reverses with scroll direction.
 * - Approach cards stick and stack, each one shrinking back as the next arrives.
 * - Product screens float at different depths over a giant background word.
 * - Outcome opens as a growing jade circle; the next project image parallaxes.
 * - A "View" cursor follows the pointer over images; the main button is magnetic.
 */
export function CaseStudyMotion({ children, className }: { children: ReactNode; className: string }) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    let disposed = false
    let cleanReveals = () => {}
    let stopIntro = () => {}
    let titleSplit: SplitText | null = null
    const media = gsap.matchMedia()
    const q = <T extends Element = HTMLElement>(selector: string) => root.querySelector<T>(selector)

    media.add(MOTION_OK, () => {
      const title = q("[data-case-title]")
      if (title) {
        titleSplit = SplitText.create(title, { type: "lines,chars", mask: "lines" })
        gsap.set(titleSplit.chars, { yPercent: 115 })
      }
      gsap.set("[data-case-fade]", { y: 28, autoAlpha: 0 })
      stopIntro = whenIntroDone(() => {
        if (titleSplit) gsap.to(titleSplit.chars, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.022 })
        gsap.to("[data-case-fade]", { y: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out", stagger: 0.1, delay: 0.4 })
      })

      gsap.fromTo("[data-case-progress]", { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.3 },
      })

      cleanReveals = setupReveals(root)

      // Marquee: endless loop whose speed, direction and lean follow the scroll.
      const marquee = q("[data-case-marquee]")
      if (marquee) {
        const loop = gsap.to(marquee, { xPercent: -50, duration: 28, ease: "none", repeat: -1 })
        const skewTo = gsap.quickTo(marquee, "skewX", { duration: 0.5, ease: "power3.out" })
        ScrollTrigger.create({
          trigger: marquee, start: "top bottom", end: "bottom top",
          onUpdate: (self) => {
            const velocity = self.getVelocity()
            const direction = self.direction
            gsap.to(loop, { timeScale: direction * Math.min(6, 1 + Math.abs(velocity) / 300), duration: 0.4, overwrite: true })
            skewTo(gsap.utils.clamp(-10, 10, velocity / -180))
          },
          onLeave: () => skewTo(0), onLeaveBack: () => skewTo(0),
        })
      }

      // Stacking cards: each card shrinks back as the next one slides over it.
      const cards = gsap.utils.toArray<HTMLElement>("[data-case-stack-card]", root)
      cards.slice(0, -1).forEach((card, i) => {
        gsap.fromTo(card, { scale: 1 }, {
          scale: 0.9 + i * 0.015, ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 30%", scrub: true },
        })
      })

      // Collage screens unmask as they arrive.
      gsap.utils.toArray<HTMLElement>("[data-case-clip]", root).forEach((image) => {
        gsap.fromTo(image, { clipPath: "inset(18% 0% 0% 0%)", scale: 1.12 }, {
          clipPath: "inset(0% 0% 0% 0%)", scale: 1, ease: "none",
          scrollTrigger: { trigger: image, start: "top 95%", end: "top 50%", scrub: 0.8 },
        })
      })

      // Outcome: a jade circle grows from the centre to fill the band.
      gsap.fromTo("[data-case-outcome]", { clipPath: "circle(12% at 50% 50%)" }, {
        clipPath: "circle(75% at 50% 50%)", ease: "none",
        scrollTrigger: { trigger: "[data-case-outcome]", start: "top 90%", end: "top 15%", scrub: 0.8 },
      })

      // Next project: picture moves slower than the page, title slides in.
      gsap.fromTo("[data-case-next-image]", { yPercent: -10 }, {
        yPercent: 10, ease: "none",
        scrollTrigger: { trigger: "[data-case-next-frame]", start: "top bottom", end: "bottom top", scrub: true },
      })
      gsap.fromTo("[data-case-next-title]", { xPercent: 12 }, {
        xPercent: 0, ease: "none",
        scrollTrigger: { trigger: "[data-case-next-title]", start: "top bottom", end: "top 55%", scrub: 0.8 },
      })
    }, root)

    media.add(DESKTOP, () => {
      // Hero layers: copy rises faster than the page while the image opens out.
      gsap.to("[data-case-hero]", {
        yPercent: -18, autoAlpha: 0.2, ease: "none",
        scrollTrigger: { trigger: "[data-case-hero]", start: "top top", end: "bottom top", scrub: true },
      })
      gsap.fromTo("[data-case-hero-frame]", { clipPath: "inset(0% 7% 0% 7% round 1.75rem)" }, {
        clipPath: "inset(0% 0% 0% 0% round 1.75rem)", ease: "none",
        scrollTrigger: { trigger: "[data-case-hero-media]", start: "top 85%", end: "top 10%", scrub: true },
      })
      gsap.fromTo("[data-case-hero-image]", { yPercent: -5, scale: 1.1 }, {
        yPercent: 5, scale: 1, ease: "none",
        scrollTrigger: { trigger: "[data-case-hero-media]", start: "top bottom", end: "bottom top", scrub: true },
      })

      // Collage: each screen drifts at its own depth; the giant word moves the other way.
      gsap.utils.toArray<HTMLElement>("[data-depth]", root).forEach((item) => {
        const depth = Number(item.dataset.depth) || 0
        gsap.fromTo(item, { y: () => -depth * window.innerHeight * 0.6 }, {
          y: () => depth * window.innerHeight * 0.6, ease: "none",
          scrollTrigger: { trigger: "[data-case-collage]", start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
        })
      })
      gsap.fromTo("[data-case-collage-word]", { xPercent: -38 }, {
        xPercent: -62, ease: "none",
        scrollTrigger: { trigger: "[data-case-collage]", start: "top bottom", end: "bottom top", scrub: true },
      })
    }, root)

    media.add(FINE_POINTER, () => {
      // Cursor label over images and links that ask for one.
      const cursor = q("[data-case-cursor]")
      const label = q("[data-case-cursor-label]")
      if (cursor && label) {
        const xTo = gsap.quickTo(cursor, "x", { duration: 0.45, ease: "power3.out" })
        const yTo = gsap.quickTo(cursor, "y", { duration: 0.45, ease: "power3.out" })
        const move = (event: PointerEvent) => {
          xTo(event.clientX)
          yTo(event.clientY)
          const target = (event.target as Element | null)?.closest<HTMLElement>("[data-cursor]")
          if (target) {
            label.textContent = target.dataset.cursor ?? "View"
            cursor.setAttribute("data-visible", "")
          } else {
            cursor.removeAttribute("data-visible")
          }
        }
        const hide = () => cursor.removeAttribute("data-visible")
        window.addEventListener("pointermove", move, { passive: true })
        document.addEventListener("pointerleave", hide)
        return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", hide) }
      }
    }, root)

    media.add(FINE_POINTER, () => {
      // Magnetic buttons lean towards the pointer.
      const cleanups = gsap.utils.toArray<HTMLElement>("[data-magnetic]", root).map((button) => {
        const xTo = gsap.quickTo(button, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" })
        const yTo = gsap.quickTo(button, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" })
        const move = (event: PointerEvent) => {
          const box = button.getBoundingClientRect()
          xTo((event.clientX - box.left - box.width / 2) * 0.35)
          yTo((event.clientY - box.top - box.height / 2) * 0.35)
        }
        const reset = () => { xTo(0); yTo(0) }
        button.addEventListener("pointermove", move)
        button.addEventListener("pointerleave", reset)
        return () => { button.removeEventListener("pointermove", move); button.removeEventListener("pointerleave", reset) }
      })
      return () => cleanups.forEach((cleanup) => cleanup())
    }, root)

    void document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; stopIntro(); cleanReveals(); titleSplit?.revert(); media.revert() }
  }, [])

  return <div ref={rootRef} className={className}>{children}</div>
}
