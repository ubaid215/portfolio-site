import s from "./Stack.module.css"

/* The drawn line of a journey (StackMotion builds and draws it). Place it
   first inside an element marked data-journey, with JourneyPoint spans for
   the points it passes through, in order. */
export function JourneyLine() {
  return (
    <svg className={s.journeyLine} aria-hidden="true" data-journey-svg>
      <path className={s.journeyGlow} data-journey-glow />
      <path className={s.journeyPath} data-journey-path />
      <circle className={s.journeyHead} cx="0" cy="0" data-journey-head />
    </svg>
  )
}

export function JourneyPoint({ className }: { className?: string }) {
  return <span className={`${s.journeyPoint} ${className ?? ""}`} data-journey-point aria-hidden="true" />
}
