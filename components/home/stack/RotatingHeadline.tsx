"use client"

import { useEffect, useRef } from "react"
import { gsap, MOTION_OK, whenIntroDone } from "@/lib/scroll-motion"
import s from "./Stack.module.css"

/**
 * "Stop losing customers to [ending]." Only the ending changes. Its jade box
 * is exactly as wide as the ending it shows (in em, so it scales with the
 * font) and slides to the next one's width while the letters roll over like a
 * drum, one after another.
 *
 * The headline's label gives screen readers the whole sentence; the changing
 * part is hidden from them. With reduced motion the first ending stays.
 */
export function RotatingHeadline({ lead, endings, interval = 2.8 }: { lead: string; endings: string[]; interval?: number }) {
  const slotRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const slot = slotRef.current
    if (!slot || !window.matchMedia(MOTION_OK).matches) return

    const options = [...slot.querySelectorAll<HTMLElement>("[data-option]")]
    const letters = options.map((option) => [...option.querySelectorAll<HTMLElement>("[data-char]")])

    let current = 0
    let timer: gsap.core.Tween | null = null
    let visible = true
    /* React may run this effect twice in development, and a hot reload runs
       it again mid-animation. Once cleaned up, a copy never plays again. */
    let disposed = false

    /* Start from a known state every time: first ending shown, the rest
       waiting below, whatever an earlier run left behind. */
    gsap.killTweensOf([slot, ...letters.flat()])
    slot.setAttribute("data-live", "")
    gsap.set(options, { visibility: "visible" })
    gsap.set(letters[0], { rotateX: 0, yPercent: 0, autoAlpha: 1, filter: "blur(0px)" })
    gsap.set(letters.slice(1).flat(), { rotateX: -90, yPercent: 40, autoAlpha: 0, filter: "blur(0px)" })

    /* Measured in px, kept in em so it follows the font size on any screen. */
    const widthOf = (index: number) => {
      const style = getComputedStyle(slot)
      const measured = options[index].offsetWidth + parseFloat(style.paddingLeft) + parseFloat(style.paddingRight)
      return `${(measured / parseFloat(style.fontSize)).toFixed(4)}em`
    }
    const fit = () => gsap.set(slot, { width: widthOf(current) })
    fit()
    /* Measure again once the web font has loaded, in case the fallback was measured. */
    void document.fonts.ready.then(() => { if (!disposed) fit() })

    const next = () => {
      if (disposed) return
      const from = letters[current]
      current = (current + 1) % letters.length
      gsap.timeline({ defaults: { ease: "power3.inOut", duration: 0.7 } })
        .to(from, { rotateX: 90, yPercent: -40, autoAlpha: 0, filter: "blur(4px)", stagger: 0.02 }, 0)
        .fromTo(letters[current],
          { rotateX: -90, yPercent: 40, autoAlpha: 0, filter: "blur(4px)" },
          { rotateX: 0, yPercent: 0, autoAlpha: 1, filter: "blur(0px)", stagger: 0.02, ease: "power3.out", duration: 0.8 },
          0.18)
        .to(slot, { width: widthOf(current), duration: 0.85 }, 0.05)
      schedule()
    }
    const schedule = () => {
      if (disposed) return
      timer?.kill()
      timer = gsap.delayedCall(interval, () => (visible && !document.hidden ? next() : schedule()))
    }

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    observer.observe(slot)
    const stopIntroWait = whenIntroDone(() => { if (!disposed) timer = gsap.delayedCall(1.2, schedule) })

    return () => {
      disposed = true
      stopIntroWait()
      observer.disconnect()
      timer?.kill()
      gsap.killTweensOf([slot, ...letters.flat()])
      slot.removeAttribute("data-live")
      slot.style.width = ""
    }
  }, [endings, interval])

  return (
    <>
      {lead.split(" ").map((word, index) => (
        <span key={index}><span className={s.phrase}><span data-hero-phrase>{word}</span></span>{" "}</span>
      ))}
      {/* The changing ending always sits on its own line, below the lead. */}
      <br />
      <span className={s.phrase}>
        <span data-hero-phrase>
          <span ref={slotRef} className={s.rotator} aria-hidden="true">
            {endings.map((ending, index) => (
              <span key={ending} className={s.rotatorWord} data-option data-active={index === 0 || undefined}>
                {[...ending].map((char, i) => (
                  <span key={i} className={s.rotatorChar} data-char>{char === " " ? " " : char}</span>
                ))}
                <span className={`${s.rotatorChar} ${s.stop}`} data-char>.</span>
                {/* Trailing space collapses visually; it keeps the endings apart
                    as words in the raw HTML that crawlers and AI tools read. */}
                {" "}
              </span>
            ))}
          </span>
        </span>
      </span>
    </>
  )
}
