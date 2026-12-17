"use client"

import { useLayoutEffect, useRef, type ReactNode } from "react"
import { gsap, ScrollTrigger, MOTION_OK, setupReveals, whenIntroDone } from "@/lib/scroll-motion"
import s from "./Stack.module.css"

/**
 * Motion for the stacked-panel homepage, scoped to this wrapper and undone on
 * unmount. Visitors who prefer reduced motion get the finished page.
 *
 * - Panels (wide screens): each panel holds still at its bottom edge while the
 *   next one slides up over it, shrinking and dimming a little as it goes.
 * - Hero: the headline phrases rise; the lead and actions (painted from the
 *   first frame) slide up. The hero then scrolls
 *   away normally, with no overlay.
 * - Services: a photo of the service follows the pointer over its row.
 * - Work (wide screens): the row of projects sticks to the screen and moves
 *   sideways as you scroll, each picture drifting the other way; a round
 *   "View" label follows the pointer. Phones get a row to swipe.
 * - How it works: a line draws itself down the page as you scroll, winding
 *   and looping through the steps (each lights up when the line reaches its
 *   badge), then carries on into the About section and ends in a clip on the
 *   portrait. That panel joins flush, with no slide-over.
 * - Why: the two photos close in on the statement.
 * - Wall: the columns of the tilted wall drift in opposite directions.
 * - Who I help: a photo follows the pointer over the list.
 */
type Point = { x: number; y: number }

type JourneyLine = {
  path: SVGPathElement
  total: number
  /** How far along the line each step sits, to light it when the line arrives. */
  stepLength: number[]
  /** How much of the line is drawn once its tip has gone down to y. */
  lengthAtY: (y: number) => number
  /** Where the line was built to end, to spot when its end has moved. */
  end: Point
  /** The point at a given length, read from the samples (cheap). */
  pointAt: (length: number) => Point
  /** The layout it was built for: an unchanged layout needs no rebuild. */
  key: string
}

/** The centre of an element, measured from the top left of an ancestor. */
function pointIn(element: HTMLElement, ancestor: HTMLElement): Point {
  let x = element.offsetWidth / 2
  let y = element.offsetHeight / 2
  let node: HTMLElement | null = element
  while (node && node !== ancestor) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { x, y }
}

/**
 * Lays one smooth line through the journey's points: S-curves that leave
 * and arrive vertically, and on wide screens a loop halfway along every
 * other stretch. Loops are a single curve that starts and ends at the
 * midpoint, entered and left along the loop's own direction so there is no
 * kink.
 */
function buildJourney(journey: HTMLElement, previous?: JourneyLine | null): JourneyLine | null {
  const svg = journey.querySelector<SVGSVGElement>("[data-journey-svg]")
  const path = journey.querySelector<SVGPathElement>("[data-journey-path]")
  const glow = journey.querySelector<SVGPathElement>("[data-journey-glow]")
  if (!svg || !path || !glow) return null
  const anchors = [...journey.querySelectorAll<HTMLElement>("[data-journey-point]")].filter((el) => el.offsetParent !== null)
  const points = anchors.map((el) => pointIn(el, journey))
  if (points.length < 2) return null
  /* Reading points along a path is slow (a fraction of a millisecond each),
     so an unchanged layout reuses the line it already has. */
  const key = `${journey.offsetWidth}x${journey.offsetHeight}|${window.innerWidth}|${points.map((point) => `${Math.round(point.x)},${Math.round(point.y)}`).join(";")}`
  if (previous && previous.key === key) return previous
  svg.setAttribute("viewBox", `0 0 ${journey.offsetWidth} ${journey.offsetHeight}`)

  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
  const wide = window.innerWidth >= 768
  const loopEvery = journey.dataset.journeyLoops === "all"
  const f = (n: number) => n.toFixed(1)
  let d = `M${f(points[0].x)} ${f(points[0].y)}`
  let side = 1
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i]
    const b = points[i + 1]
    const length = Math.hypot(b.x - a.x, b.y - a.y)
    if (!wide || (!loopEvery && i % 2 === 0) || length < rem * 12) {
      const pull = (b.y - a.y) * 0.55
      d += ` C${f(a.x)} ${f(a.y + pull)} ${f(b.x)} ${f(b.y - pull)} ${f(b.x)} ${f(b.y)}`
      continue
    }
    const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
    const t = { x: (b.x - a.x) / length, y: (b.y - a.y) / length }
    const n = { x: -t.y * side, y: t.x * side }
    side = -side
    const r = Math.min(rem * 7.5, length * 0.26)
    const along = 2.6 * r
    const across = 2 * r
    const enter = { x: t.x * along + n.x * across, y: t.y * along + n.y * across }
    const leave = { x: t.x * along - n.x * across, y: t.y * along - n.y * across }
    const reach = length * 0.22 / Math.hypot(enter.x, enter.y)
    d += ` C${f(a.x)} ${f(a.y + (m.y - a.y) * 0.6)} ${f(m.x - enter.x * reach)} ${f(m.y - enter.y * reach)} ${f(m.x)} ${f(m.y)}`
    d += ` C${f(m.x + enter.x)} ${f(m.y + enter.y)} ${f(m.x - leave.x)} ${f(m.y - leave.y)} ${f(m.x)} ${f(m.y)}`
    d += ` C${f(m.x + leave.x * reach)} ${f(m.y + leave.y * reach)} ${f(b.x)} ${f(b.y - (b.y - m.y) * 0.6)} ${f(b.x)} ${f(b.y)}`
  }
  path.setAttribute("d", d)
  glow.setAttribute("d", d)

  /* Sample the line once. Each stretch costs scroll for how far it goes
     down, but never less than most of its length, so sideways runs and
     loops draw out gradually instead of appearing all at once. */
  const total = path.getTotalLength()
  /* About one sample every 6px: smooth enough, and read only once. */
  const count = Math.min(500, Math.max(120, Math.round(total / 6)))
  const lengths: number[] = [0]
  const cost: number[] = [0]
  const first = path.getPointAtLength(0)
  const xs: number[] = [first.x]
  const ys: number[] = [first.y]
  let deepest = first.y
  for (let i = 1; i <= count; i++) {
    const at = (total * i) / count
    const point = path.getPointAtLength(at)
    xs.push(point.x)
    ys.push(point.y)
    const down = Math.max(0, point.y - deepest)
    deepest = Math.max(deepest, point.y)
    lengths.push(at)
    cost.push(cost[i - 1] + Math.max(down, (at - lengths[i - 1]) * 0.75))
  }
  const span = Math.max(1, deepest - first.y)
  const lengthAtY = (y: number) => {
    const target = ((y - first.y) / span) * cost[count]
    if (target <= 0) return 0
    if (target >= cost[count]) return total
    let lo = 0
    let hi = count
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1
      if (cost[mid] < target) lo = mid
      else hi = mid
    }
    return lengths[lo] + ((target - cost[lo]) / (cost[hi] - cost[lo] || 1)) * (lengths[hi] - lengths[lo])
  }
  /* How far along the line each step's card sits. */
  const stepLength = [...journey.querySelectorAll<HTMLElement>("[data-journey-step] [data-journey-point]")].map((el) => {
    const centre = pointIn(el, journey)
    let best = 0
    let bestDistance = Infinity
    for (let i = 0; i <= count; i++) {
      const distance = Math.hypot(xs[i] - centre.x, ys[i] - centre.y)
      if (distance < bestDistance) { bestDistance = distance; best = lengths[i] }
    }
    return best
  })
  const pointAt = (length: number) => {
    const at = (Math.min(Math.max(length, 0), total) / total) * count
    const i = Math.min(count - 1, Math.floor(at))
    const f = at - i
    return { x: xs[i] + (xs[i + 1] - xs[i]) * f, y: ys[i] + (ys[i + 1] - ys[i]) * f }
  }
  return { path, total, stepLength, lengthAtY, end: points[points.length - 1], pointAt, key }
}

export function StackMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const journeyLines = useRef(new Map<HTMLElement, JourneyLine | null>())

  /* A layout effect, so its cleanup undoes the pins (which wrap panels in
     GSAP spacers) before React removes any of those panels. */
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const media = gsap.matchMedia()
    let stopIntroWait = () => {}

    /* Journey line: built for every visitor (with reduced motion it simply
       shows in full), and rebuilt whenever the section changes size. */
    const journeys = [...root.querySelectorAll<HTMLElement>("[data-journey]")]
    const journeyDraws = new Map<HTMLElement, () => void>()
    /* Rebuilt when the section or any block or step inside it changes size,
       so the line always passes through the centre of every badge. */
    const rebuildJourney = (journey: HTMLElement) => {
      journeyLines.current.set(journey, buildJourney(journey, journeyLines.current.get(journey)))
      journeyDraws.get(journey)?.()
    }
    const journeyObserver = new ResizeObserver((entries) => {
      new Set(entries.map(({ target }) => target.closest<HTMLElement>("[data-journey]"))).forEach((journey) => journey && rebuildJourney(journey))
    })
    journeys.forEach((journey) => {
      rebuildJourney(journey)
      journeyObserver.observe(journey)
      journey.querySelectorAll<HTMLElement>(":scope > *, [data-journey-step]").forEach((el) => journeyObserver.observe(el))
    })
    const rebuildAll = () => journeys.forEach(rebuildJourney)
    ScrollTrigger.addEventListener("refresh", rebuildAll)

    media.add(MOTION_OK, () => {
      /* Hero entrance */
      const title = root.querySelector<HTMLElement>("[data-hero-title]")
      const fades = root.querySelectorAll<HTMLElement>("[data-hero-fade]")
      /* Each phrase rises inside its own mask. The headline is not split
         by script, so its words and spaces are never touched. */
      const phrases = root.querySelectorAll<HTMLElement>("[data-hero-phrase]")
      gsap.set(phrases, { yPercent: 110 })
      // Visible from the first paint (LCP); only offset, then slid into place.
      gsap.set(fades, { y: 20 })
      stopIntroWait = whenIntroDone(() => {
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } })
        if (title) intro.set(title, { visibility: "visible" }).to(phrases, { yPercent: 0, duration: 1.3, stagger: 0.12 }, 0.1)
        intro.to(fades, { y: 0, duration: 1, stagger: 0.1 }, 0.5)
      })

      /* Work: each image opens from the bottom edge as the row arrives,
         settling from a slight zoom. */
      root.querySelectorAll<HTMLElement>("[data-shot-media]").forEach((media) => {
        const image = media.querySelector<HTMLElement>("[data-shot-image]")
        gsap.fromTo(media, { clipPath: "inset(100% 0% 0% 0% round 1.25rem)" }, {
          clipPath: "inset(0% 0% 0% 0% round 1.25rem)", duration: 1.4, ease: "expo.inOut",
          scrollTrigger: { trigger: media, start: "top 88%", once: true },
        })
        if (image) {
          gsap.fromTo(image, { scale: 1.15 }, { scale: 1, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: media, start: "top 88%", once: true } })
        }
      })

      /* Journey: the line draws itself down to a point a little below the
         middle of the screen, so its tip leads the reader through the
         steps; each step lights up once the tip has passed its badge. */
      journeys.forEach((journey) => {
        journey.setAttribute("data-animate", "")
        const steps = [...journey.querySelectorAll<HTMLElement>("[data-journey-step]")]
        const head = journey.querySelector<SVGCircleElement>("[data-journey-head]")
        const paths = [...journey.querySelectorAll<SVGPathElement>("[data-journey-path], [data-journey-glow]")]
        /* The scroll sets a target length; the drawn length eases toward
           it, so the tip glides smoothly through curves and loops. */
        const state = { length: 0 }
        const render = () => {
          const line = journeyLines.current.get(journey)
          if (!line) return
          const length = Math.min(state.length, line.total)
          paths.forEach((path) => {
            path.style.strokeDasharray = `${line.total} ${line.total}`
            path.style.strokeDashoffset = `${line.total - length}`
          })
          const drawing = length > 0.5 && length < line.total - 0.5
          journey.toggleAttribute("data-drawing", drawing)
          if (head && drawing) {
            const tip = line.pointAt(length)
            head.setAttribute("cx", `${tip.x}`)
            head.setAttribute("cy", `${tip.y}`)
          }
          steps.forEach((step, index) => step.toggleAttribute("data-reached", length >= (line.stepLength[index] ?? Infinity) - 2))
        }
        const ease = gsap.quickTo(state, "length", { duration: 0.6, ease: "power2.out", onUpdate: render })
        const draw = () => {
          let line = journeyLines.current.get(journey)
          /* The end can move without anything observed changing size (an
             image or font settling higher up); rebuild if it has. */
          const anchors = [...journey.querySelectorAll<HTMLElement>("[data-journey-point]")].filter((el) => el.offsetParent !== null)
          const last = anchors[anchors.length - 1]
          if (last && line) {
            const end = pointIn(last, journey)
            if (Math.abs(end.x - line.end.x) > 1 || Math.abs(end.y - line.end.y) > 1) {
              line = buildJourney(journey, line)
              journeyLines.current.set(journey, line)
            }
          }
          if (!line) return
          ease(line.lengthAtY(window.innerHeight * 0.62 - journey.getBoundingClientRect().top))
        }
        journeyDraws.set(journey, draw)
        draw()
        ScrollTrigger.create({ trigger: journey, start: "top bottom", end: "bottom top", onUpdate: draw, onRefresh: draw })
      })

      /* Why: the photos slide in toward the statement. */
      const why = root.querySelector<HTMLElement>("[data-why]")
      if (why) {
        const scrub = { trigger: why, start: "top bottom", end: "bottom top", scrub: 0.8 }
        gsap.fromTo("[data-why-left]", { xPercent: -60, yPercent: 20, rotate: -6 }, { xPercent: 0, yPercent: -10, rotate: 2, ease: "none", scrollTrigger: scrub })
        gsap.fromTo("[data-why-right]", { xPercent: 60, yPercent: -10, rotate: 6 }, { xPercent: 0, yPercent: 10, rotate: -2, ease: "none", scrollTrigger: scrub })
      }

      /* Wall: the columns drift against each other. */
      const wall = root.querySelector<HTMLElement>("[data-wall]")
      if (wall) {
        wall.querySelectorAll<HTMLElement>("[data-wall-column]").forEach((column, index) => {
          gsap.fromTo(column, { yPercent: index % 2 ? -22 : 0 }, {
            yPercent: index % 2 ? 0 : -22, ease: "none",
            scrollTrigger: { trigger: wall, start: "top bottom", end: "bottom top", scrub: 0.6 },
          })
        })
      }

      const undoReveals = setupReveals(root)
      return () => {
        undoReveals()
        journeyDraws.clear()
        journeys.forEach((journey) => {
          journey.removeAttribute("data-animate")
          journey.removeAttribute("data-drawing")
          journey.querySelectorAll<SVGPathElement>("[data-journey-path], [data-journey-glow]").forEach((path) => { path.style.strokeDasharray = ""; path.style.strokeDashoffset = "" })
        })
      }
    })

    /* Work row (every screen size): the row sticks to the screen and the page
       scroll moves it sideways, then the page carries on. Made before the
       panel pins so their positions include the extra scroll it adds. */
    media.add(MOTION_OK, () => {
      const scroller = root.querySelector<HTMLElement>("[data-work-scroller]")
      const track = root.querySelector<HTMLElement>("[data-work-track]")
      if (!scroller || !track) return
      scroller.setAttribute("data-pinned", "")
      /* Move only until the last card's right edge meets the page margin,
         then let the page carry on. Measured from the last card, not the
         track's scroll width, which zoomed images can make larger. */
      const distance = () => {
        const last = track.lastElementChild as HTMLElement | null
        if (!last) return 0
        const end = last.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(track).paddingRight)
        return Math.max(0, end - window.innerWidth)
      }
      const size = () => { scroller.style.height = `${window.innerHeight + distance()}px` }
      size()
      ScrollTrigger.addEventListener("refreshInit", size)

      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: scroller,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })

      /* Each picture drifts against the row's movement inside its card. */
      track.querySelectorAll<HTMLElement>("[data-gallery-item]").forEach((card) => {
        const image = card.querySelector<HTMLElement>("[data-shot-image]")
        if (!image) return
        gsap.fromTo(image, { xPercent: -3 }, {
          xPercent: 3, ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
        })
      })

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", size)
        scroller.removeAttribute("data-pinned")
        scroller.style.height = ""
      }
    })

    /* Panels stack over each other (wide screens). */
    media.add(`(min-width: 768px) and ${MOTION_OK}`, () => {
      /* The hero scrolls away normally: the first section follows it up
         with no overlay. The stacking starts from that section on. */
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", root).slice(1)
      /* How far a panel stays fully in view before the next one starts to
         slide over it. The next panel is pushed down by the same amount. */
      const hold = () => Math.round(window.innerHeight * 0.45)
      panels.slice(1).forEach((panel) => { if (!panel.hasAttribute("data-flow")) gsap.set(panel, { marginTop: "calc(45vh - 2rem)" }) })
      /* A panel joined flush (data-flow) is not slid over: the one before it
         simply scrolls on into it. */
      panels.slice(0, -1).forEach((panel, index) => {
        if (panels[index + 1].hasAttribute("data-flow")) return
        const inner = panel.querySelector<HTMLElement>("[data-panel-inner]")
        /* Panels taller than the screen hold at their bottom edge; shorter
           ones at their top. */
        const tall = () => panel.offsetHeight > window.innerHeight
        const start = () => (tall() ? "bottom bottom" : "top top")
        ScrollTrigger.create({
          trigger: panel,
          start,
          end: () => `+=${window.innerHeight + hold()}`,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        })
        if (inner) {
          /* Shrink toward the edge that stays on screen, once the hold is over. */
          gsap.set(inner, { transformOrigin: tall() ? "50% 100%" : "50% 0%" })
          gsap.fromTo(inner, { scale: 1, "--cover": 0 }, {
            scale: 0.94, "--cover": 0.45, ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: () => (tall() ? `bottom bottom-=${hold()}` : `top top-=${hold()}`),
              end: () => `+=${window.innerHeight}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
        }
      })
    })

    /* Pointer followers (desktop with a mouse). */
    media.add(`(min-width: 768px) and (hover: hover) and (pointer: fine) and ${MOTION_OK}`, () => {
      const cleanups: (() => void)[] = []
      const follow = (area: HTMLElement, follower: HTMLElement, onTarget: (target: Element | null) => boolean) => {
        const moveX = gsap.quickTo(follower, "x", { duration: 0.5, ease: "power3.out" })
        const moveY = gsap.quickTo(follower, "y", { duration: 0.5, ease: "power3.out" })
        const onMove = (event: PointerEvent) => {
          const box = area.getBoundingClientRect()
          moveX(event.clientX - box.left)
          moveY(event.clientY - box.top)
          follower.toggleAttribute("data-active", onTarget(event.target as Element))
        }
        const onLeave = () => follower.removeAttribute("data-active")
        area.addEventListener("pointermove", onMove)
        area.addEventListener("pointerleave", onLeave)
        cleanups.push(() => { area.removeEventListener("pointermove", onMove); area.removeEventListener("pointerleave", onLeave) })
      }

      const gallery = root.querySelector<HTMLElement>("[data-gallery]")
      const cursor = root.querySelector<HTMLElement>("[data-gallery-cursor]")
      if (gallery && cursor) follow(gallery, cursor, (target) => Boolean(target?.closest("[data-gallery-item]")))

      const services = root.querySelector<HTMLElement>("[data-service-list]")
      const servicePreview = root.querySelector<HTMLElement>("[data-service-preview]")
      if (services && servicePreview) {
        const photos = [...servicePreview.querySelectorAll<HTMLElement>("[data-service-photo]")]
        follow(services, servicePreview, (target) => {
          const row = target?.closest<HTMLElement>("[data-service-row]")
          const photo = row && photos.find((item) => item.dataset.servicePhoto === row.dataset.serviceRow)
          photos.forEach((item) => item.toggleAttribute("data-active", item === photo))
          return Boolean(photo)
        })
      }

      const list = root.querySelector<HTMLElement>("[data-audience]")
      const preview = root.querySelector<HTMLElement>("[data-audience-preview]")
      if (list && preview) {
        const photos = [...preview.querySelectorAll<HTMLElement>("[data-audience-photo]")]
        follow(list, preview, (target) => {
          const row = target?.closest<HTMLElement>("[data-audience-row]")
          if (row) photos.forEach((photo) => photo.toggleAttribute("data-active", photo.dataset.audiencePhoto === row.dataset.audienceRow))
          return Boolean(row)
        })
      }
      return () => cleanups.forEach((cleanup) => cleanup())
    })

    let disposed = false
    void document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })

    return () => {
      disposed = true
      stopIntroWait()
      journeyObserver.disconnect()
      ScrollTrigger.removeEventListener("refresh", rebuildAll)
      media.revert()
    }
  }, [])

  return <div ref={rootRef} className={s.deck}>{children}</div>
}
