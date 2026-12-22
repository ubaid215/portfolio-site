"use client"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText)
// Phone address bars show and hide as you scroll, resizing the viewport. Don't
// recalculate every trigger for that; it makes pinned sections jump.
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, SplitText }

export const MOTION_OK = "(prefers-reduced-motion: no-preference)"

/** True once the first-load intro has finished and no page wipe covers the screen. */
export function entranceReady(): boolean {
  const { siteIntro, pageEnter } = document.documentElement.dataset
  return siteIntro !== "playing" && !pageEnter
}

/**
 * Runs `start` once the site intro has handed over and the page-change wipe
 * (PageTransition) has lifted, or straight away when neither is showing.
 */
export function whenIntroDone(start: () => void): () => void {
  const root = document.documentElement
  if (entranceReady()) {
    start()
    return () => {}
  }
  let fired = false
  const fire = () => {
    if (fired) return
    fired = true
    observer.disconnect()
    window.clearTimeout(fallback)
    start()
  }
  const observer = new MutationObserver(() => { if (entranceReady()) fire() })
  observer.observe(root, { attributes: true, attributeFilter: ["data-site-intro", "data-page-enter"] })
  const fallback = window.setTimeout(fire, 3600)
  return () => { observer.disconnect(); window.clearTimeout(fallback) }
}

/**
 * Shared scroll motion for any page:
 * - [data-split]  headings rise line by line from a mask as they enter.
 * - [data-reveal] blocks fade up; siblings inside [data-reveal-group] stagger.
 * - [data-scroll-words] text lights up word by word as it is scrolled through.
 * - [data-parallax] drifts at its own speed while scrolling.
 * - [data-reveal-clip] media unmasks from a rounded window as it enters.
 * Call inside gsap.matchMedia(MOTION_OK) so reduced-motion users get static text.
 */
export function setupReveals(root: HTMLElement) {
  const splits: SplitText[] = []

  root.querySelectorAll<HTMLElement>("[data-split]").forEach((element) => {
    splits.push(SplitText.create(element, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      linesClass: "split-line",
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 110,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
      }),
    }))
  })

  root.querySelectorAll<HTMLElement>("[data-scroll-words]").forEach((element) => {
    splits.push(SplitText.create(element, {
      type: "words",
      autoSplit: true,
      onSplit: (self) => gsap.fromTo(self.words, { opacity: 0.16 }, {
        opacity: 1,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: element, start: "top 80%", end: "bottom 45%", scrub: true },
      }),
    }))
  })

  const singles = gsap.utils.toArray<HTMLElement>("[data-reveal]", root)
    .filter((element) => !element.closest("[data-reveal-group]"))
  singles.forEach((element) => {
    gsap.from(element, {
      y: 40, autoAlpha: 0, duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 90%", once: true },
    })
  })

  root.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>("[data-reveal]")
    if (!items.length) return
    gsap.from(items, {
      y: 48, autoAlpha: 0, duration: 1, ease: "power3.out", stagger: 0.09,
      scrollTrigger: { trigger: group, start: "top 85%", once: true },
    })
  })

  /* [data-parallax="0.2"]: drifts against the scroll; bigger numbers move more,
     negative numbers move with the scroll. */
  root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((element) => {
    const speed = Number(element.dataset.parallax) || 0.15
    gsap.fromTo(element, { yPercent: speed * 100 }, {
      yPercent: -speed * 100,
      ease: "none",
      scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 0.5 },
    })
  })

  /* [data-reveal-clip]: a media block unmasks upward from a rounded window. */
  root.querySelectorAll<HTMLElement>("[data-reveal-clip]").forEach((element) => {
    gsap.fromTo(element, { clipPath: "inset(18% 10% 18% 10% round 28px)", scale: 0.96 }, {
      clipPath: "inset(0% 0% 0% 0% round 0px)",
      scale: 1,
      duration: 1.4,
      ease: "expo.out",
      clearProps: "clipPath,scale",
      scrollTrigger: { trigger: element, start: "top 85%", once: true },
    })
  })

  return () => splits.forEach((split) => split.revert())
}

// Animate the artwork alone. Its layout slot stays put, and the copy never moves.
export function setupHeroDepth(root: HTMLElement) {
  const art = root.querySelector<HTMLElement>("[data-hero-art]")
  const trigger = art?.closest("section")
  if (!art || !trigger) return
  gsap.to(art, {
    y: () => Math.min(42, art.offsetHeight * 0.08),
    ease: "none",
    scrollTrigger: {
      trigger, start: "top top", end: "bottom top",
      scrub: 0.45, invalidateOnRefresh: true,
    },
  })
}
