"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { PROJECTS } from "@/lib/projects"
import { gsap, ScrollTrigger, MOTION_OK, whenIntroDone } from "@/lib/scroll-motion"
import styles from "./page.module.css"

const FINE_POINTER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
const SECTORS = Array.from(new Set(PROJECTS.map((project) => project.sector)))

function imageFor(project: (typeof PROJECTS)[number]) {
  return project.mockupImage ?? project.coverImage
}

export default function WorkGallery() {
  const rootRef = useRef<HTMLDivElement>(null)
  const indexRef = useRef<HTMLElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState<number | null>(null)

  // Scroll and entrance motion. Everything is visible without it.
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const media = gsap.matchMedia()
    let stopIntro = () => {}

    media.add(MOTION_OK, () => {
      gsap.set("[data-work-line] > span", { yPercent: 110 })
      gsap.set("[data-work-fade]", { y: 24, autoAlpha: 0 })
      stopIntro = whenIntroDone(() => {
        gsap.to("[data-work-line] > span", { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.09 })
        gsap.to("[data-work-fade]", { y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.08, delay: 0.35 })
      })

      gsap.utils.toArray<HTMLElement>("[data-index-row]").forEach((row, i) => {
        gsap.fromTo(row, { y: 40, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", delay: i * 0.05,
          scrollTrigger: { trigger: row, start: "top 92%", once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>("[data-case]").forEach((item) => {
        const mask = item.querySelector("[data-case-mask]")
        const image = item.querySelector("[data-case-image]")
        if (mask) {
          gsap.fromTo(mask, { clipPath: "inset(14% 10% 14% 10% round 1.5rem)" }, {
            clipPath: "inset(0% 0% 0% 0% round 1.5rem)", ease: "none",
            scrollTrigger: { trigger: item, start: "top 90%", end: "top 30%", scrub: 0.8 },
          })
        }
        if (image) {
          gsap.fromTo(image, { scale: 1.18, yPercent: 6 }, {
            scale: 1, yPercent: -4, ease: "none",
            scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: 1 },
          })
        }
        gsap.fromTo(item.querySelectorAll("[data-case-copy] > *"), { y: 36, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: item, start: "top 72%", once: true },
        })
      })

      gsap.fromTo("[data-work-closing]", { scale: 0.92, borderRadius: "3rem" }, {
        scale: 1, borderRadius: "1.5rem", ease: "none",
        scrollTrigger: { trigger: "[data-work-closing]", start: "top bottom", end: "top 40%", scrub: 0.8 },
      })
    }, root)

    let disposed = false
    void document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; stopIntro(); media.revert() }
  }, [])

  // The index preview follows the pointer on desktop.
  useEffect(() => {
    const section = indexRef.current
    const preview = previewRef.current
    if (!section || !preview) return
    const media = gsap.matchMedia()
    media.add(FINE_POINTER, () => {
      const xTo = gsap.quickTo(preview, "x", { duration: 0.6, ease: "power3.out" })
      const yTo = gsap.quickTo(preview, "y", { duration: 0.6, ease: "power3.out" })
      const move = (event: PointerEvent) => {
        const bounds = section.getBoundingClientRect()
        xTo(event.clientX - bounds.left)
        yTo(event.clientY - bounds.top)
      }
      section.addEventListener("pointermove", move, { passive: true })
      return () => section.removeEventListener("pointermove", move)
    })
    return () => media.revert()
  }, [])

  return (
    <div className={styles.page} ref={rootRef}>
      <section className={`${styles.hero} ${styles.container}`} aria-labelledby="work-heading">
        <p className={styles.chip} data-work-fade><span className={styles.dot} aria-hidden="true" />Selected work · 2025 to 2026</p>
        <h1 id="work-heading" className={styles.heading}>
          <span className={styles.line} data-work-line><span>Real problems,</span></span>
          <span className={styles.line} data-work-line><span><em>solved</em> for real</span></span>
          <span className={styles.line} data-work-line><span>businesses.</span></span>
        </h1>
        <div className={styles.heroFoot}>
          <p className={styles.intro} data-work-fade>
            Every project here started with something getting in the way: lost orders, paper registers,
            donors in spreadsheets, enquiries that never arrived. Here is what was wrong, and what changed.
          </p>
          <ul className={styles.sectors} aria-label="Sectors" data-work-fade>
            {SECTORS.map((sector) => <li key={sector}>{sector}</li>)}
          </ul>
        </div>
        <a href="#work-index" className={styles.scrollCue} data-work-fade>
          <ArrowDown size={18} aria-hidden="true" /><span>{PROJECTS.length} case studies</span>
        </a>
      </section>

      <section id="work-index" ref={indexRef} className={styles.index} aria-labelledby="work-index-heading" onPointerLeave={() => setHovered(null)}>
        <div className={styles.container}>
          <div className={styles.indexHead}>
            <h2 id="work-index-heading">Index</h2>
            <p>The problem, in one line. Open any project for the full story.</p>
          </div>
          <ol className={styles.indexList} data-hovering={hovered !== null ? "true" : undefined}>
            {PROJECTS.map((project, i) => (
              <li key={project.slug} data-index-row data-active={hovered === i ? "true" : undefined}>
                <Link
                  href={`/work/${project.slug}`}
                  className={styles.indexLink}
                  onPointerEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                >
                  <span className={styles.indexNumber}>{project.index}</span>
                  <span className={styles.indexText}>
                    <strong>{project.title}</strong>
                    <span>{project.challenge}</span>
                  </span>
                  <span className={styles.indexSector}>{project.sector}</span>
                  <ArrowUpRight className={styles.indexArrow} size={26} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <div ref={previewRef} className={styles.preview} data-visible={hovered !== null ? "true" : undefined} aria-hidden="true">
          {PROJECTS.map((project, i) => (
            <div key={project.slug} className={styles.previewImage} data-active={hovered === i ? "true" : undefined}>
              <Image src={imageFor(project)} alt="" fill sizes="24rem" />
            </div>
          ))}
        </div>
      </section>

      <section className={`${styles.cases} ${styles.container}`} aria-label="Case studies">
        {PROJECTS.map((project) => (
          <article key={project.slug} id={project.slug} className={styles.case} data-case>
            <Link href={`/work/${project.slug}`} className={styles.caseMedia} aria-label={`Read the ${project.title} case study`} style={{ "--case-surface": project.mockupColor } as CSSProperties}>
              <div className={styles.caseMask} data-case-mask>
                <div className={styles.caseImage} data-case-image>
                  <Image src={imageFor(project)} alt={`${project.title} on screen`} fill sizes="(max-width: 900px) 92vw, 55vw" />
                </div>
              </div>
            </Link>
            <div className={styles.caseCopy} data-case-copy>
              <p className={styles.caseMeta}><span>{project.index}</span><span>{project.sector}</span><span>{project.year}</span></p>
              <h2 className={styles.caseTitle}>{project.title}</h2>
              <div className={styles.caseBlock}>
                <h3>The problem</h3>
                <p className={styles.challenge}>{project.challenge}</p>
              </div>
              <div className={styles.caseBlock}>
                <h3>What changed</h3>
                <p>{project.solution}</p>
              </div>
              {project.results && project.results.length > 0 && (
                <dl className={styles.results}>
                  {project.results.map((result) => (
                    <div key={result.label}><dt>{result.label}</dt><dd>{result.value}</dd></div>
                  ))}
                </dl>
              )}
              <Link href={`/work/${project.slug}`} className={styles.caseLink}>
                <span>Read the case study</span><ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.container} aria-labelledby="work-closing-heading">
        <div className={styles.closing} data-work-closing>
          <p className={styles.closingEyebrow}>Your turn</p>
          <h2 id="work-closing-heading">Something getting in the way of your business?</h2>
          <p>Tell me what is slowing you down. I will tell you honestly whether a website, a system or an automation is the right fix.</p>
          <div className={styles.closingActions}>
            <Link href="/contact" className={styles.primaryAction} data-track="cta_click" data-track-label="work_closing_contact">
              <span>Tell me the problem</span><ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/book" className={styles.secondaryAction} data-track="book_call_click" data-track-label="work_closing_book">
              Book a free 20-minute call
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
