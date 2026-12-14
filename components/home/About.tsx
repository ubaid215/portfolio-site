"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

import Link from "next/link"
import { gsap, ScrollTrigger } from "@/lib/scroll-motion"
import { JourneyLine, JourneyPoint } from "./stack/JourneyLine"
import styles from "./About.module.css"

/* Only what the process above doesn't already say. */
const VALUES = [
  { title: "You talk to the person who builds it", desc: "No account managers. Whoever answers your message is the one who fixes it." },
  { title: "Plain language, no jargon", desc: "You hear what changed and what it means for your business." },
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
          <div className={styles.location}><span>Faisalabad, Pakistan</span><span>Working worldwide</span></div>
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Who builds it</p>
          <h2 id="about-heading" className={styles.heading} data-split>One person.<br />Brand, website, SEO.</h2>
          <p className={styles.lead} data-reveal>Hi, I&apos;m <strong>Muhammad Ubaidullah</strong>. I design the brand, build the website and set up local SEO myself, so nothing gets lost in hand-offs.</p>
          <div className={styles.values}>
            {VALUES.map((value) => (
              <div className={styles.value} key={value.title}>
                <div><h3>{value.title}</h3><p>{value.desc}</p></div>
              </div>
            ))}
          </div>
          <Link className={styles.link} href="/contact">Start a conversation</Link>
        </div>
      </div>
    </section>
  )
}