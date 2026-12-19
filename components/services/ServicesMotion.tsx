"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap, ScrollTrigger, SplitText, whenIntroDone } from "@/lib/scroll-motion"

/**
 * Scroll motion for /services. Every effect lives in a gsap.matchMedia context,
 * so reduced motion keeps the server-rendered page as it is and nothing is hidden.
 */
export function ServicesMotion({ children, className }: { children: ReactNode; className: string }) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const media = gsap.matchMedia()
    // The badge ring spins with SVG animation; hold it still for reduced motion.
    const badge = root.querySelector<SVGSVGElement>("[data-services-badge]")
    if (badge && window.matchMedia("(prefers-reduced-motion: reduce)").matches) badge.pauseAnimations()
    const q = <T extends Element = HTMLElement>(selector: string) => Array.from(root.querySelectorAll<T>(selector))

    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      // Headings rise line by line; supporting copy fades up.
      q("[data-services-line]").forEach((line) => {
        gsap.fromTo(line, { yPercent: 110 }, {
          yPercent: 0, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: line.parentElement, start: "top 90%", once: true },
        })
      })
      // Supporting text rises line by line from a mask, like the hero heading.
      // The hero lead waits for the site intro; the rest play as they scroll in.
      // Split once fonts are ready (so lines break where they will stay), inside
      // this context so cleanup undoes it. Each split is undone when its reveal
      // ends, so the text rewraps normally if the window is resized.
      let stopIntroWait = () => {}
      let cancelled = false
      const reveal = (lines: Element[], split: SplitText, vars: gsap.TweenVars) =>
        gsap.fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: "power3.out", stagger: 0.08, onComplete: () => split.revert(), ...vars })
      const runSplits = () => context.add(() => {
        q("[data-services-split]").forEach((element) => {
          const split = SplitText.create(element, { type: "lines", mask: "lines" })
          // Room for descenders, so the mask never clips g, y or p.
          gsap.set(split.masks, { paddingBottom: "0.12em", marginBottom: "-0.12em" })
          if (element.dataset.servicesSplit === "hero") {
            gsap.set(split.lines, { yPercent: 110 })
            // Waits for the intro and any page wipe, like the hero heading.
            stopIntroWait = whenIntroDone(() => reveal(split.lines, split, { delay: 0.5 }))
          } else {
            reveal(split.lines, split, { scrollTrigger: { trigger: element, start: "top 90%", once: true } })
          }
        })
      })
      document.fonts.ready.then(() => { if (!cancelled) runSplits() })

      q("[data-services-reveal]").forEach((element) => {
        gsap.fromTo(element, { y: 50, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 90%", once: true },
        })
      })
      q("[data-services-stagger]").forEach((group) => {
        gsap.fromTo(group.children, { y: 70, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.09,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        })
      })

      // Hero mockups fan out as the page starts to scroll.
      const hero = root.querySelector("[data-services-hero]")
      const fan = { trigger: hero, start: "top top", end: "bottom top", scrub: 0.8 }
      gsap.fromTo("[data-services-hero-card='back']", { rotate: 6, x: 0, y: 0 }, { rotate: 12, x: 40, y: -40, ease: "none", scrollTrigger: fan })
      gsap.fromTo("[data-services-hero-card='mid']", { rotate: -5, x: 0, y: 0 }, { rotate: -11, x: -40, y: -20, ease: "none", scrollTrigger: fan })
      gsap.fromTo("[data-services-hero-card='front']", { y: 0, scale: 1 }, { y: 60, scale: 1.04, ease: "none", scrollTrigger: fan })
      // Entrance uses clip-path only, so it never fights the scrubbed transforms above.
      gsap.fromTo("[data-services-hero-card]", { clipPath: "inset(100% 0% 0% 0% round 20px)" }, { clipPath: "inset(0% 0% 0% 0% round 20px)", duration: 1.4, ease: "power4.inOut", stagger: 0.15, delay: 0.3, clearProps: "clipPath" /* so the cards' shadows show */ })
      // The badge spins on its own in CSS (page.module.css).

      // Ticker drifts with the scroll.
      const ticker = root.querySelector("[data-services-ticker]")
      if (ticker) gsap.fromTo(ticker, { xPercent: 0 }, {
        xPercent: -50, ease: "none",
        scrollTrigger: { trigger: ticker.parentElement, start: "top bottom", end: "bottom top", scrub: 0.5 },
      })
      // ...and leans into fast scrolling, settling back when the scroll stops.
      if (ticker) {
        const skewTo = gsap.quickTo(ticker, "skewX", { duration: 0.5, ease: "power3.out" })
        ScrollTrigger.create({
          trigger: ticker.parentElement, start: "top bottom", end: "bottom top",
          onUpdate: (self) => skewTo(gsap.utils.clamp(-12, 12, self.getVelocity() / -160)),
          onLeave: () => skewTo(0), onLeaveBack: () => skewTo(0),
        })
      }

      // Closing band opens as a growing circle; its photo drifts slower than the page.
      const closingBand = root.querySelector("[data-services-closing]")
      if (closingBand) {
        gsap.fromTo(closingBand, { clipPath: "circle(14% at 50% 60%)" }, {
          clipPath: "circle(80% at 50% 50%)", ease: "none",
          scrollTrigger: { trigger: closingBand, start: "top 95%", end: "top 20%", scrub: 0.8 },
        })
        gsap.fromTo("[data-services-closing-image]", { yPercent: -8, scale: 1.15 }, {
          yPercent: 8, scale: 1.05, ease: "none",
          scrollTrigger: { trigger: closingBand, start: "top bottom", end: "bottom top", scrub: true },
        })
      }

      // Process steps reveal one after another: the title rises from its mask,
      // the text comes in word by word, then the label pops in.
      q("[data-services-step]").forEach((step, index) => {
        const reveal = gsap.timeline({
          delay: index * 0.18,
          scrollTrigger: { trigger: "[data-services-process]", start: "top 65%", once: true },
        })
        reveal.fromTo(step.querySelector("[data-step-title]"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "power3.out" })
        reveal.fromTo(step.querySelectorAll("[data-step-word]"), { autoAlpha: 0, y: 12, filter: "blur(0.25rem)" },
          { autoAlpha: 1, y: 0, filter: "blur(0rem)", duration: 0.5, stagger: 0.03, ease: "power2.out" }, 0.25)
        reveal.fromTo(step.querySelector("[data-step-label]"), { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, "-=0.2")
      })
      return () => { cancelled = true; stopIntroWait() }
    }, root)

    // Mouse only: the closing band's light tracks the pointer and the main
    // button leans toward it.
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cleanups: (() => void)[] = []
      const listen = (el: Element, type: string, fn: (e: PointerEvent) => void) => {
        el.addEventListener(type, fn as EventListener)
        cleanups.push(() => el.removeEventListener(type, fn as EventListener))
      }
      const closing = root.querySelector<HTMLElement>("[data-services-closing]")
      if (closing) listen(closing, "pointermove", (e) => {
        const box = closing.getBoundingClientRect()
        closing.style.setProperty("--mx", `${e.clientX - box.left}px`)
        closing.style.setProperty("--my", `${e.clientY - box.top}px`)
      })
      q("[data-services-magnetic]").forEach((wrap) => {
        const mx = gsap.quickTo(wrap, "x", { duration: 0.5, ease: "power3.out" })
        const my = gsap.quickTo(wrap, "y", { duration: 0.5, ease: "power3.out" })
        listen(wrap, "pointermove", (e) => {
          const box = wrap.getBoundingClientRect()
          mx((e.clientX - (box.left + box.width / 2)) * 0.35)
          my((e.clientY - (box.top + box.height / 2)) * 0.35)
        })
        listen(wrap, "pointerleave", () => { mx(0); my(0) })
      })
      // A "View" label follows the pointer over the build rows.
      const cursor = root.querySelector<HTMLElement>("[data-services-cursor]")
      if (cursor) {
        const cx = gsap.quickTo(cursor, "x", { duration: 0.45, ease: "power3.out" })
        const cy = gsap.quickTo(cursor, "y", { duration: 0.45, ease: "power3.out" })
        listen(window as unknown as Element, "pointermove", (e) => {
          cx(e.clientX); cy(e.clientY)
          const over = (e.target as Element | null)?.closest("[data-cursor]")
          if (over) cursor.setAttribute("data-visible", "")
          else cursor.removeAttribute("data-visible")
        })
      }
      return () => cleanups.forEach((fn) => fn())
    })

    // Every screen size: the services track pins and scrolls sideways (phones
    // included); the builds frame swaps images on wide screens.
    media.add("(min-height: 500px) and (prefers-reduced-motion: no-preference)", () => {
      const pin = root.querySelector<HTMLElement>("[data-services-pin]")
      const rail = root.querySelector<HTMLElement>("[data-services-rail]")
      const cards = q("[data-services-card]")
      let cancelJump = () => {}
      if (pin && rail) {
        pin.setAttribute("data-pinned", "")
        const distance = () => Math.max(0, rail.scrollWidth - window.innerWidth)
        const slide = gsap.to(rail, {
          x: () => -distance(), ease: "none",
          scrollTrigger: {
            trigger: pin, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.8,
            anticipatePin: 1, invalidateOnRefresh: true,
          },
        })
        // Native fragment scrolling cannot account for the translated horizontal rail.
        const target = cards.find(card => "#" + card.id === window.location.hash)
        if (target) {
          cancelJump = whenIntroDone(() => {
            void document.fonts.ready.then(() => {
              const trigger = slide.scrollTrigger
              if (!root.isConnected || !trigger || !ScrollTrigger.getAll().includes(trigger)) return
              ScrollTrigger.refresh()
              const offset = target.offsetLeft - (window.innerWidth - target.offsetWidth) / 2
              window.scrollTo({ top: trigger.start + gsap.utils.clamp(0, distance(), offset), behavior: "instant" })
              ScrollTrigger.update()
              trigger.getTween()?.progress(1)
            })
          })
        }
        // Cards tilt in from the right as the track moves.
        gsap.fromTo(cards, { rotate: 4, y: 40 }, {
          rotate: 0, y: 0, ease: "none", stagger: 0.1,
          scrollTrigger: { trigger: pin, start: "top 80%", end: "top top", scrub: 0.8 },
        })
      }

      // The images are a stack of cards. The project whose row is in the
      // middle of the screen comes to the front; the others wait behind it in
      // order, and the card that was in front drops away to the back.
      const images = q("[data-services-build-image]")
      const show = (active: number) => images.forEach((image, i) => {
        image.style.setProperty("--d", String((i - active + images.length) % images.length))
      })
      q("[data-services-build]").forEach((row, index) => {
        ScrollTrigger.create({
          trigger: row, start: "top 60%", end: "bottom 60%",
          onEnter: () => show(index), onEnterBack: () => show(index),
        })
      })
      show(0)
      return () => {
        cancelJump()
        pin?.removeAttribute("data-pinned")
      }
    }, root)

    let disposed = false
    const refresh = () => { if (!disposed) ScrollTrigger.refresh() }
    void document.fonts.ready.then(refresh)
    window.addEventListener("load", refresh)
    return () => { disposed = true; window.removeEventListener("load", refresh); media.revert() }
  }, [])

  return <div ref={rootRef} className={className}>{children}</div>
}
