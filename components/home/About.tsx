"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

import { gsap, ScrollTrigger } from "@/lib/scroll-motion"
import { JourneyLine, JourneyPoint } from "./stack/JourneyLine"
import { Pill } from "./stack/Pill"
import styles from "./About.module.css"

const VALUES = [
  { title: "One point of contact. From start to finish.", desc: "Your ideas, decisions, and feedback go directly to the person doing the work. Nothing gets lost between departments or passed around between teams." },
  { title: "Technology explained in business terms.", desc: "No confusing technical jargon or unnecessary complexity. You'll understand what's being built, why it matters, and how it helps your business." },
  { title: "Built around your business, not a template.", desc: "Every project starts with understanding how your business works, what your customers need, and where technology can make a real difference." },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const media = gsap.matchMedia()
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo("[data-about-frame]", { clipPath: "inset(10% 7% 10% 7% round 1rem)" }, {
        clipPath: "inset(0% 0% 0% 0% round 1rem)", ease: "none",
        scrollTrigger: { trigger: section, start: "top 85%", end: "top 20%", scrub: 0.8 },
      })
      gsap.fromTo("[data-about-image]", { yPercent: -6, scale: 1.12 }, {
        yPercent: 6, scale: 1.04, ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
      })
    }, section)
    let disposed = false
    void document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; media.revert() }
  }, [])

  return (
    <section ref={sectionRef} id="about" className={styles.section} aria-labelledby="about-heading" data-journey data-journey-loops="all">
      {/* The process line carries on from the panel above and ends in a
          clip on the portrait. */}
      <JourneyLine />
      <JourneyPoint className={styles.lineStart} />
      <div className={styles.layout}>
        <div className={styles.visual}>
          <span className={styles.clip} aria-hidden="true"><JourneyPoint className={styles.clipPoint} /></span>
          <div className={styles.photo} data-about-frame>
            <div className={styles.image} data-about-image>
              <Image src="/images/professional-img.png" alt="Muhammad Ubaidullah" fill sizes="(max-width: 800px) 90vw, 40vw" />
            </div>
          </div>
        </div>
        <div className={styles.copy}>
          <h2 id="about-heading" className={styles.heading} data-split>Direct access to the person behind the work.</h2>
          <p className={styles.lead} data-reveal>I&apos;m <strong>Muhammad Ubaidullah</strong> — a developer and digital systems partner focused on helping businesses attract customers, improve their operations, and make better use of technology.</p>
          <p className={styles.description}>From the first strategy discussion to the final launch, you work directly with the person designing, building, and delivering your project. No layers of account managers. No unnecessary hand-offs.</p>
          <div className={styles.values}>
            {VALUES.map((value) => (
              <div className={styles.value} key={value.title}>
                <div><h3>{value.title}</h3><p>{value.desc}</p></div>
              </div>
            ))}
          </div>
          <div className={styles.cta}><Pill href="/contact">Let&apos;s talk about your project</Pill></div>
        </div>
      </div>
    </section>
  )
}