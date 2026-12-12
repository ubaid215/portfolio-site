"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

import Link from "next/link"
import { gsap, ScrollTrigger } from "@/lib/scroll-motion"
import styles from "./About.module.css"

const VALUES = [
  { title: "You talk to the person who builds it", desc: "No account managers and no hand-offs. The person who answers your message is the one who fixes it." },
  { title: "Plain language, no jargon", desc: "You hear what changed and what it means for your business, not which framework I used." },
  { title: "It keeps working after launch", desc: "I stay on to fix, adjust and improve the system as your business changes." },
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
      gsap.fromTo("[data-about-value]", { x: 40 }, {
        x: 0, stagger: 0.14, ease: "none",
        scrollTrigger: { trigger: "[data-about-values]", start: "top 90%", end: "top 48%", scrub: 0.7 },
      })
    }, section)
    let disposed = false
    void document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; media.revert() }
  }, [])

  return (
    <section ref={sectionRef} id="about" className={styles.section} aria-labelledby="about-heading">
      <div className={styles.layout}>
        <div className={styles.visual}>
          <div className={styles.photo} data-about-frame>
            <div className={styles.image} data-about-image>
              <Image src="/images/professional-img.png" alt="Muhammad Ubaidullah" fill sizes="(max-width: 800px) 90vw, 40vw" />
            </div>
          </div>
          <div className={styles.location}><span>Faisalabad, Pakistan</span><span>Working worldwide</span></div>
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Who builds it</p>
          <h2 id="about-heading" className={styles.heading} data-split>One developer.<br />The whole system.</h2>
          <p className={styles.lead} data-reveal>Hi, I&apos;m <strong>Muhammad Ubaidullah</strong>. I build the website, the booking flow, the automations and the dashboard myself, so nothing gets lost between people.</p>
          <p className={styles.description}>Before I build anything, I ask the same question: where does this business lose customers today, and what is the simplest fix?</p>
          <div className={styles.values} data-about-values>
            {VALUES.map((value) => (
              <div className={styles.value} key={value.title} data-about-value>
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