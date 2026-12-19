"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react"
import { PROJECTS, type Project } from "@/lib/projects"
import { CaseStudyMotion } from "@/components/work/CaseStudyMotion"
import styles from "./page.module.css"

interface Props {
  project: Project
  adjacent: { prev: Project | null; next: Project | null }
}

// How far each collage screen drifts while scrolling: negative rises faster than the page.
const DEPTHS = [-0.18, 0.22, -0.3, 0.14]

function ProjectImage({ src, alt, sizes, eager = false }: { src: string; alt: string; sizes: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <span className={styles.imageFallback}><span>Preview unavailable</span><span>{alt}</span></span>
  ) : (
    <Image src={src} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} onError={() => setFailed(true)} />
  )
}

/** A CSS device around a raw screenshot: a laptop for the lead screen, a browser window for the rest. */
function DeviceFrame({ kind, label, children }: { kind: "laptop" | "browser"; label: string; children: ReactNode }) {
  if (kind === "laptop") {
    return (
      <span className={styles.laptop}>
        <span className={styles.laptopLid}><span className={styles.deviceScreen}>{children}</span></span>
        <span className={styles.laptopBase} />
      </span>
    )
  }
  return (
    <span className={styles.browser}>
      <span className={styles.browserBar}>
        <i /><i /><i />
        <span className={styles.browserUrl}>{label}</span>
      </span>
      <span className={styles.deviceScreen}>{children}</span>
    </span>
  )
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <p className={styles.sectionLabel}><span>{number}</span>{children}</p>
}

export function CaseStudyClient({ project, adjacent }: Props) {
  const [selectedShot, setSelectedShot] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const shots: Project["screenshots"] = [
    ...project.screenshots,
    { src: project.mockupImage ?? project.coverImage, alt: "Project overview", caption: project.solution },
  ]
  const viewerOpen = selectedShot !== null
  const currentShot = shots[selectedShot ?? 0]
  const next = adjacent.next ?? PROJECTS[0]
  const marquee = [project.title, project.sector, "Client project", project.year]

  useEffect(() => {
    if (!viewerOpen) return
    const dialog = dialogRef.current
    if (!dialog) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    dialog.showModal()
    return () => {
      document.body.style.overflow = originalOverflow
      if (dialog.open) dialog.close()
    }
  }, [viewerOpen])

  function moveShot(direction: number) {
    setSelectedShot((current) => current === null ? null : (current + direction + shots.length) % shots.length)
  }

  return (
    <CaseStudyMotion className={styles.page}>
      <div className={styles.progress} aria-hidden="true"><span data-case-progress /></div>
      <div className={styles.cursor} data-case-cursor aria-hidden="true"><span data-case-cursor-label>View</span></div>

      {/* ── Hero ── */}
      <header className={`${styles.container} ${styles.hero}`} data-case-hero>
        <div className={styles.topline} data-case-fade>
          <Link href="/work" className={styles.backLink}><ArrowLeft size={16} aria-hidden="true" />All projects</Link>
          <span>Case study {project.index} / {String(PROJECTS.length).padStart(2, "0")}</span>
        </div>
        <h1 className={styles.title} data-case-title>{project.title}</h1>
        <div className={styles.heroRow}>
          <dl className={styles.facts} data-case-fade>
            <div><dt>Sector</dt><dd>{project.sector}</dd></div>
            <div><dt>Year</dt><dd>{project.year}</dd></div>
            <div><dt>Role</dt><dd>{project.role}</dd></div>
          </dl>
          <div className={styles.heroProblem} data-case-fade>
            <h2>The problem</h2>
            <p>{project.challenge}</p>
            <button type="button" className={styles.tour} onClick={() => setSelectedShot(0)} aria-haspopup="dialog">
              Explore the screens <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <section className={styles.heroMedia} aria-label={`${project.title} overview`} data-case-hero-media>
        <button type="button" className={styles.heroFrame} data-case-hero-frame data-cursor="Inspect" onClick={() => setSelectedShot(shots.length - 1)} aria-label={`Inspect ${project.title} overview`}>
          <span className={styles.heroImage} data-case-hero-image>
            <ProjectImage src={project.mockupImage ?? project.coverImage} alt={`${project.title} interface`} sizes="100vw" eager />
          </span>
        </button>
      </section>

      {/* ── Marquee: speeds up and leans with scroll velocity ── */}
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack} data-case-marquee>
          {[0, 1].map((copy) => (
            <span className={styles.marqueeGroup} key={copy}>
              {marquee.map((word) => <span key={word}>{word}<i>✦</i></span>)}
              {marquee.map((word) => <span key={`${word}-2`}>{word}<i>✦</i></span>)}
            </span>
          ))}
        </div>
      </div>

      {/* ── 01 Problem ── */}
      <section id="story" className={`${styles.container} ${styles.problem}`} aria-labelledby="problem-heading">
        <SectionLabel number="01">The problem</SectionLabel>
        <h2 id="problem-heading" className={styles.statement} data-scroll-words>{project.problem}</h2>
        <ol className={styles.painList} data-reveal-group>
          {project.problemPoints.map((point, i) => (
            <li key={point} data-reveal><span>{String(i + 1).padStart(2, "0")}</span><p>{point}</p></li>
          ))}
        </ol>
      </section>

      {/* ── 02 Approach: cards stack as you scroll ── */}
      <section className={`${styles.container} ${styles.approach}`} aria-labelledby="approach-heading">
        <div className={styles.approachHead}>
          <SectionLabel number="02">The approach</SectionLabel>
          <h2 id="approach-heading" data-split>How it works.</h2>
          <p data-reveal>{project.approach}</p>
        </div>
        <div className={styles.stack}>
          {project.approachPoints.map((point, i) => (
            <article className={styles.stackCard} key={point.title} data-case-stack-card style={{ top: `calc(6.5rem + ${i * 1.25}rem)` }}>
              <span className={styles.stackNumber}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{point.title}</h3>
                <p>{point.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── 03 Product: screens float at different depths (skipped when a project has no extra screens) ── */}
      {project.screenshots.length > 0 && <section className={styles.collage} aria-labelledby="product-heading" data-case-collage>
        <p className={styles.collageWord} data-case-collage-word aria-hidden="true">Inside</p>
        <div className={styles.container}>
          <div className={styles.collageHead}>
            <SectionLabel number="03">The product</SectionLabel>
            <h2 id="product-heading" data-split>Inside the product.</h2>
          </div>
          <ul className={styles.collageGrid}>
            {project.screenshots.slice(0, 4).map((shot, i) => (
              <li key={shot.src} className={styles.collageItem} data-depth={DEPTHS[i % DEPTHS.length]}>
                <button type="button" data-cursor="View" onClick={() => setSelectedShot(i)} aria-label={`Inspect ${shot.alt}`}>
                  {shot.mockup ? (
                    <span className={styles.mockupImage} data-case-clip style={shot.mockupAspect ? { aspectRatio: shot.mockupAspect } : undefined}><ProjectImage src={shot.mockup} alt={shot.alt} sizes="(max-width: 900px) 92vw, 50vw" /></span>
                  ) : (
                    <DeviceFrame kind={i === 0 ? "laptop" : "browser"} label={`${project.title} · ${shot.alt}`}>
                      <span className={styles.collageImage} data-case-clip><ProjectImage src={shot.src} alt={shot.alt} sizes="(max-width: 900px) 92vw, 50vw" /></span>
                    </DeviceFrame>
                  )}
                </button>
                <p><span>{String(i + 1).padStart(2, "0")}</span>{shot.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>}

      {/* ── 04 Outcome: a jade circle opens over the page ── */}
      <section className={styles.outcome} aria-labelledby="outcome-heading" data-case-outcome>
        <div className={`${styles.container} ${styles.outcomeInner}`}>
          <SectionLabel number="04">What I delivered</SectionLabel>
          <h2 id="outcome-heading" className={styles.outcomeLead} data-scroll-words>{project.solution}</h2>
          <div className={styles.outcomeBody}>
            <p data-reveal>{project.outcome}</p>
            {project.results && project.results.length > 0 && (
              <dl className={styles.results} data-reveal-group>
                {project.results.map((result) => <div key={result.label} data-reveal><dt>{result.label}</dt><dd>{result.value}</dd></div>)}
              </dl>
            )}
          </div>
          <div className={styles.outcomeFoot} data-reveal>
            <p className={styles.builtWith}><span>Built with</span>{project.stack.join(" · ")}</p>
            <Link href={project.nextStep.href} className={styles.outcomeAction} data-magnetic data-track="service_cta_click" data-track-label={project.slug}>
              <span>{project.nextStep.label}</span><ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Next project ── */}
      <section className={styles.next} aria-labelledby="next-heading">
        <Link href={`/work/${next.slug}`} className={styles.nextLink} data-cursor="Next">
          <span className={`${styles.container} ${styles.nextCopy}`}>
            <span className={styles.nextLabel}>Next project · {next.sector}</span>
            <span id="next-heading" className={styles.nextTitle} data-case-next-title>{next.title}</span>
            <span className={styles.nextChallenge}>{next.challenge}</span>
          </span>
          <span className={styles.nextFrame} data-case-next-frame>
            <span className={styles.nextImage} data-case-next-image>
              <ProjectImage src={next.mockupImage ?? next.coverImage} alt="" sizes="100vw" />
            </span>
          </span>
        </Link>
      </section>

      <dialog ref={dialogRef} className={styles.viewer} aria-labelledby="case-viewer-title" data-lenis-prevent
        onClose={() => setSelectedShot(null)}
        onClick={(event) => { if (event.target === event.currentTarget) setSelectedShot(null) }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); moveShot(-1) }
          if (event.key === "ArrowRight") { event.preventDefault(); moveShot(1) }
        }}>
        <div className={styles.viewerHeader}><div><p>{project.title}</p><h2 id="case-viewer-title" aria-live="polite">{currentShot.alt}</h2></div><button type="button" autoFocus onClick={() => setSelectedShot(null)} aria-label="Close screenshot viewer"><X size={22} aria-hidden="true" /></button></div>
        <p className={styles.viewerCaption} aria-live="polite">{currentShot.caption}</p>
        {viewerOpen && (
          <div key={currentShot.src} className={styles.viewerMedia} tabIndex={currentShot.scrollAspect ? 0 : undefined}>
            <div className={styles.viewerCanvas} style={{ aspectRatio: currentShot.scrollAspect }}>
              <ProjectImage src={currentShot.src} alt={currentShot.alt} sizes="95vw" eager />
            </div>
          </div>
        )}
        <p className={styles.viewerNote}>Figures in these screens illustrate the interface. They don’t measure the project’s impact.</p>
        <div className={styles.viewerFooter}><a href={currentShot.src} target="_blank" rel="noopener noreferrer" className={styles.viewerLink}>Open image</a><div><button type="button" onClick={() => moveShot(-1)} aria-label="Previous screenshot"><ArrowLeft size={20} aria-hidden="true" /></button><span aria-live="polite">{(selectedShot ?? 0) + 1} / {shots.length}</span><button type="button" onClick={() => moveShot(1)} aria-label="Next screenshot"><ArrowRight size={20} aria-hidden="true" /></button></div></div>
      </dialog>
    </CaseStudyMotion>
  )
}
