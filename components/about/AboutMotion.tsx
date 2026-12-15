"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap, ScrollTrigger, SplitText, whenIntroDone } from "@/lib/scroll-motion"

export function AboutMotion({ children, className }: { children: ReactNode; className: string }) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const media = gsap.matchMedia()
    // The badge ring spins with SVG animation; hold it still for reduced motion.
    const badge = root.querySelector<SVGSVGElement>("[data-about-badge]")
    if (badge && window.matchMedia("(prefers-reduced-motion: reduce)").matches) badge.pauseAnimations()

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
      // Words go from faint to full opacity, one after another, as you scroll.
      // Words rise out of their masks one by one, going from blurred to sharp.
      reading.fromTo(stage.querySelectorAll("[data-about-word]"),
        { yPercent: 110, rotate: 6, opacity: 0, filter: "blur(0.5rem)" },
        { yPercent: 0, rotate: 0, opacity: 1, filter: "blur(0rem)", duration: 0.12, stagger: 0.03, ease: "power2.out" },
        0.05)
      // A short jade line draws in beside each outcome as it appears.
      reading.fromTo(stage.querySelectorAll("[data-about-outcome-line]"),
        { scaleX: 0 }, { scaleX: 1, duration: 0.15, stagger: 0.12, ease: "power2.out" }, 0.55)
      // Give the completed sentence a short reading pause before the pin releases.
      reading.to({}, { duration: 0.3 })
    }, root)

    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      // Premium reveal timing (from the old practice project): long, slow-in,
      // slow-out moves with lines a beat apart, so text glides into place.
      const GLIDE = "expo.inOut"

      // Headings: each line rises from its mask, the lines of one heading a beat apart.
      const headings = new Set<HTMLElement>()
      root.querySelectorAll<HTMLElement>("[data-about-line]").forEach((line) => {
        const heading = line.closest<HTMLElement>("h1, h2, h3")
        if (heading) headings.add(heading)
      })
      headings.forEach((heading) => {
        gsap.fromTo(heading.querySelectorAll("[data-about-line]"), { yPercent: 110 }, {
          yPercent: 0, duration: 1.5, ease: GLIDE, stagger: 0.1,
          scrollTrigger: { trigger: heading, start: "top 88%", once: true },
        })
      })

      // Hero name and buttons fade up around the CSS heading entrance; both
      // wait for the intro and any page wipe to finish.
      const heroFades = root.querySelectorAll<HTMLElement>("[data-about-hero-fade]")
      gsap.set(heroFades, { y: 24, autoAlpha: 0 })
      const stopHeroFade = whenIntroDone(() => {
        gsap.to(heroFades[0] ?? [], { y: 0, autoAlpha: 1, duration: 1.4, ease: GLIDE, delay: 0.1 })
        gsap.to(heroFades[1] ?? [], { y: 0, autoAlpha: 1, duration: 1.4, ease: GLIDE, delay: 0.95 })
      })

      // Paragraphs: lines rise from masks after their heading. Split once fonts
      // are ready (so lines break where they will stay), inside this context so
      // cleanup undoes it; each split is undone when its reveal ends, so the
      // text rewraps normally on resize.
      let stopHeroLead = () => {}
      let cancelled = false
      const reveal = (split: SplitText, vars: gsap.TweenVars) =>
        gsap.fromTo(split.lines, { yPercent: 110 }, { yPercent: 0, duration: 1.3, ease: GLIDE, stagger: 0.09, onComplete: () => split.revert(), ...vars })
      const runSplits = () => context.add(() => {
        root.querySelectorAll<HTMLElement>("[data-about-split]").forEach((element) => {
          const split = SplitText.create(element, { type: "lines", mask: "lines" })
          // Room for descenders, so the mask never clips g, y or p.
          gsap.set(split.masks, { paddingBottom: "0.12em", marginBottom: "-0.12em" })
          if (element.dataset.aboutSplit === "hero") {
            gsap.set(split.lines, { yPercent: 110 })
            stopHeroLead = whenIntroDone(() => reveal(split, { delay: 0.55 }))
          } else {
            reveal(split, { delay: 0.2, scrollTrigger: { trigger: element, start: "top 90%", once: true } })
          }
        })
      })
      void document.fonts.ready.then(() => { if (!cancelled) runSplits() })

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
      // Case-study cards rise and fade in while the screenshot settles from a
      // slight zoom. It plays once, then the card stays still.
      root.querySelectorAll<HTMLElement>("[data-about-proof-frame]").forEach((frame) => {
        const image = frame.querySelector("[data-about-proof-image]")
        const reveal = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 85%", once: true } })
        reveal.fromTo(frame, { y: 60, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 1.1, ease: "power3.out", clearProps: "transform" })
        if (image) reveal.fromTo(image, { scale: 1.12 }, { scale: 1, duration: 1.6, ease: "power3.out", clearProps: "transform" }, 0)
      })
      gsap.fromTo("[data-about-process-progress]", { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: "[data-about-process]", start: "top 65%", end: "bottom 60%", scrub: 0.6 },
      })
      return () => { cancelled = true; stopHeroFade(); stopHeroLead() }
    }, root)

    media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo("[data-about-portrait]", { yPercent: 0 }, {
        yPercent: 6, ease: "none",
        scrollTrigger: { trigger: "[data-about-hero]", start: "top top", end: "bottom top", scrub: 1 },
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
