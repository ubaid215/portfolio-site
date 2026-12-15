"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap, ScrollTrigger } from "@/lib/scroll-motion"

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

    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Headings rise line by line; supporting copy fades up.
      q("[data-services-line]").forEach((line) => {
        gsap.fromTo(line, { yPercent: 110 }, {
          yPercent: 0, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: line.parentElement, start: "top 90%", once: true },
        })
      })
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

      // Budget prices count up when they arrive.
      q("[data-services-price]").forEach((element) => {
        const target = Number(element.dataset.servicesPrice)
        const counter = { value: 0 }
        gsap.to(counter, {
          value: target, duration: 1.6, ease: "power2.out",
          onUpdate: () => { element.textContent = Math.round(counter.value).toLocaleString("en-US") },
          scrollTrigger: { trigger: element, start: "top 90%", once: true },
        })
      })

      // Process line fills; each step lights up as the fill passes it.
      const steps = q("[data-services-step]")
      gsap.fromTo("[data-services-process-progress]", { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: {
          trigger: "[data-services-process]", start: "top 70%", end: "bottom 75%", scrub: 0.6,
          onUpdate: (self) => steps.forEach((step, i) => { step.dataset.active = String(self.progress >= i / steps.length) }),
        },
      })
      gsap.fromTo(steps, { y: 50, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.12,
        scrollTrigger: { trigger: "[data-services-process]", start: "top 70%", once: true },
      })
    }, root)

    // Every screen size: the services track pins and scrolls sideways (phones
    // included); the builds frame swaps images on wide screens.
    media.add("(min-height: 500px) and (prefers-reduced-motion: no-preference)", () => {
      const pin = root.querySelector<HTMLElement>("[data-services-pin]")
      const rail = root.querySelector<HTMLElement>("[data-services-rail]")
      const cards = q("[data-services-card]")
      if (pin && rail) {
        pin.setAttribute("data-pinned", "")
        const distance = () => Math.max(0, rail.scrollWidth - window.innerWidth)
        gsap.to(rail, {
          x: () => -distance(), ease: "none",
          scrollTrigger: {
            trigger: pin, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.8,
            anticipatePin: 1, invalidateOnRefresh: true,
          },
        })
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
    }, root)

    let disposed = false
    const refresh = () => { if (!disposed) ScrollTrigger.refresh() }
    void document.fonts.ready.then(refresh)
    window.addEventListener("load", refresh)
    return () => { disposed = true; window.removeEventListener("load", refresh); media.revert() }
  }, [])

  return <div ref={rootRef} className={className}>{children}</div>
}
