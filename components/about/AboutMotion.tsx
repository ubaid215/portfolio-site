"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap, ScrollTrigger } from "@/lib/scroll-motion"

export function AboutMotion({ children, className }: { children: ReactNode; className: string }) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const media = gsap.matchMedia()

    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      tallViewport: "(min-height: 601px)",
    }, (context) => {
      if (!context.conditions?.motion) return
      const stage = root.querySelector<HTMLElement>("[data-about-statement-stage]")
      if (!stage) return
      const reading = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: context.conditions.tallViewport ? "top top" : "top 20%",
          end: () => context.conditions?.tallViewport ? `+=${Math.round(window.innerHeight * 1.35)}` : "bottom 35%",
          pin: context.conditions.tallViewport,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      })
      reading.fromTo("[data-about-ink]", { clipPath: "inset(0% 100% 0% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", duration: 0.025, stagger: 0.025, ease: "none",
      }, 0.1)
      // Give the completed sentence a short reading pause before the pin releases.
      reading.to({}, { duration: 0.3 })
    }, root)

    media.add("(prefers-reduced-motion: no-preference)", () => {
      root.querySelectorAll<HTMLElement>("[data-about-line]").forEach((line) => {
        gsap.fromTo(line, { yPercent: 110 }, {
          yPercent: 0, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: line.parentElement, start: "top 90%", once: true },
        })
      })
      root.querySelectorAll<HTMLElement>("[data-about-reveal]").forEach((element) => {
        gsap.fromTo(element, { y: 60, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        })
      })
      // Groups whose children rise in one after another (capability cards).
      root.querySelectorAll<HTMLElement>("[data-about-stagger]").forEach((group) => {
        gsap.fromTo(group.children, { y: 90, autoAlpha: 0, rotate: 2 }, {
          y: 0, autoAlpha: 1, rotate: 0, duration: 1.1, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        })
      })
      // Ticker rows drift in opposite directions with the scroll.
      root.querySelectorAll<HTMLElement>("[data-about-ticker]").forEach((row) => {
        const toLeft = row.dataset.aboutTicker === "left"
        gsap.fromTo(row, { xPercent: toLeft ? 0 : -50 }, {
          xPercent: toLeft ? -50 : 0, ease: "none",
          scrollTrigger: { trigger: row.parentElement, start: "top bottom", end: "bottom top", scrub: 0.5 },
        })
      })
      // The circular badge spins on its own in CSS (page.module.css).
      // Stacking chapter cards: each card shrinks back and dims as the next one slides over it.
      const cards = gsap.utils.toArray<HTMLElement>("[data-about-chapter-card]", root)
      cards.forEach((card, index) => {
        const next = cards[index + 1]
        if (!next) return
        // Explicit start values: GSAP reads a missing filter as brightness(0).
        gsap.fromTo(card, { scale: 1, filter: "brightness(1)" }, {
          scale: 0.92, filter: "brightness(0.86)", ease: "none",
          scrollTrigger: { trigger: next, start: "top 70%", end: "top 20%", scrub: 0.6 },
        })
      })
      cards.forEach((card) => {
        const number = card.querySelector("span")
        if (number) gsap.fromTo(number, { yPercent: 40, autoAlpha: 0 }, {
          yPercent: 0, autoAlpha: 1, ease: "power3.out", duration: 1.2,
          scrollTrigger: { trigger: card, start: "top 80%", once: true },
        })
      })
      // The film grows from an inset card to full width as it rises into view.
      gsap.fromTo("[data-about-film]", { scale: 0.72, borderRadius: 40, yPercent: 8 }, {
        scale: 1, borderRadius: 12, yPercent: 0, ease: "none",
        scrollTrigger: { trigger: "[data-about-film]", start: "top bottom", end: "top 20%", scrub: 0.8 },
      })
      // Case-study screenshots wipe open from the left.
      root.querySelectorAll<HTMLElement>("[data-about-proof-frame]").forEach((frame) => {
        gsap.fromTo(frame, { clipPath: "inset(0% 100% 0% 0% round 8px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 8px)", duration: 1.4, ease: "power4.inOut", clearProps: "clipPath", // so the shadow shows once open
          scrollTrigger: { trigger: frame, start: "top 85%", once: true },
        })
      })
      gsap.fromTo("[data-about-process-progress]", { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: "[data-about-process]", start: "top 65%", end: "bottom 60%", scrub: 0.6 },
      })
    }, root)

    media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo("[data-about-portrait]", { yPercent: 0 }, {
        yPercent: 6, ease: "none",
        scrollTrigger: { trigger: "[data-about-hero]", start: "top top", end: "bottom top", scrub: 1 },
      })
      root.querySelectorAll<HTMLElement>("[data-about-proof-image]").forEach((image) => {
        gsap.fromTo(image, { yPercent: -5, scale: 1.08 }, {
          yPercent: 5, scale: 1.01, ease: "none",
          scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: 0.9 },
        })
      })
    }, root)

    // The page turns dark while the statement section is on screen. A colour
    // change, not movement, so it runs with reduced motion too.
    const statement = root.querySelector<HTMLElement>("#my-approach")
    const darken = statement ? ScrollTrigger.create({
      trigger: statement,
      start: "top 35%",
      end: "bottom 65%",
      onToggle: (self) => root.toggleAttribute("data-dark", self.isActive),
    }) : null

    let disposed = false
    const refresh = () => { if (!disposed) ScrollTrigger.refresh() }
    void document.fonts.ready.then(refresh)
    window.addEventListener("load", refresh)
    return () => { disposed = true; window.removeEventListener("load", refresh); darken?.kill(); root.removeAttribute("data-dark"); media.revert() }
  }, [])

  return <div ref={rootRef} className={className}>{children}</div>
}
