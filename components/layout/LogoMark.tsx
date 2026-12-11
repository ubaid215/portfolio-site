"use client"

import { motion, useReducedMotion } from "motion/react"
import { useId, type CSSProperties } from "react"
import {
  ARROW,
  DOTS,
  D_CURVE,
  FRAME,
  GLYPH_GT,
  GLYPH_LT,
  GLYPH_SLASH,
  MARK_ASPECT,
  MARK_VIEWBOX,
  SPINES,
} from "@/lib/logo-paths"

/*
 * Ubaid Dev mark: a browser-window "U" holding </>, joined to a "D" that a
 * growth arrow cuts through. With `draw`, each filled shape is masked by a
 * thick stroke along its centre line; the stroke runs pathLength 0 -> 1, so the
 * shape paints in from one end while keeping its real outline.
 */

type Tone = "auto" | "onInk" | "onStone" | "vars"

const TONES: Record<Tone, { base: string; jade: string }> = {
  // Follows the site theme: ink #0A0E1A / stone #F8F7F4, jade #009B76 / #00D9A6.
  auto: { base: "var(--fg)", jade: "var(--accent)" },
  onInk: { base: "#F8F7F4", jade: "#00D9A6" },
  onStone: { base: "#0A0E1A", jade: "#009B76" },
  // Set by a parent through --logo-base / --logo-jade (lets colours transition).
  vars: { base: "var(--logo-base)", jade: "var(--logo-jade)" },
}

const EASE_DRAW = [0.65, 0, 0.35, 1] as const
const EASE_OUT = [0.22, 1, 0.36, 1] as const
const MASK_BOX = { maskUnits: "userSpaceOnUse", x: 0, y: 0, width: 1600, height: 1100 } as const
const CENTRED: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" }

/** Default timeline (seconds, before `delay`). Scaled by `duration / 1.3`. */
const T = {
  frame: [0, 0.45],
  dots: [0.36, 0.44, 0.52],
  glyphs: [0.56, 0.66, 0.76],
  d: [0.6, 0.4],
  arrow: 0.92,
}

export function LogoMark({
  draw = false,
  delay = 0,
  size = 32,
  duration = 1.3,
  tone = "auto",
  className,
  style,
}: {
  /** Paint the mark in. Off: static mark whose arrow nudges on link hover. */
  draw?: boolean
  /** Seconds before the draw starts. */
  delay?: number
  /** Rendered height: px number or any CSS length. Width follows the aspect ratio. */
  size?: number | string
  /** Total draw time in seconds (about 1.3 by default). */
  duration?: number
  /** "auto" follows the theme; the others pin colours for a fixed ground. */
  tone?: Tone
  className?: string
  style?: CSSProperties
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "")
  const reduce = useReducedMotion()
  const { base, jade } = TONES[tone]
  const height = typeof size === "number" ? `${size}px` : size
  const svgStyle: CSSProperties = { height, width: "auto", aspectRatio: `${MARK_ASPECT}`, overflow: "visible", ...style }

  if (!draw || reduce) {
    return (
      <svg viewBox={MARK_VIEWBOX} className={className} style={svgStyle} aria-hidden focusable="false">
        <path d={FRAME} style={{ fill: base }} />
        <path d={D_CURVE} style={{ fill: base }} />
        {DOTS.map((dot) => <circle key={dot.cx} {...dot} style={{ fill: jade }} />)}
        <path d={GLYPH_LT} style={{ fill: jade }} />
        <path d={GLYPH_SLASH} style={{ fill: jade }} />
        <path d={GLYPH_GT} style={{ fill: jade }} />
        <path d={ARROW} style={{ fill: jade }} className="logo-mark-arrow" />
      </svg>
    )
  }

  const k = duration / 1.3
  const at = (t: number) => delay + t * k
  const spine = (key: keyof typeof SPINES, start: number, length: number, ease: readonly number[] = EASE_DRAW) => (
    <motion.path
      d={SPINES[key].d}
      fill="none"
      stroke="#fff"
      strokeWidth={SPINES[key].width}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: length * k, ease: [...ease] as [number, number, number, number], delay: at(start) }}
    />
  )

  return (
    <svg viewBox={MARK_VIEWBOX} className={className} style={svgStyle} aria-hidden focusable="false">
      <defs>
        <mask id={`${id}-frame`} {...MASK_BOX}>
          {spine("frameUp", T.frame[0], T.frame[1])}
          {spine("frameAcross", T.frame[0], T.frame[1])}
        </mask>
        <mask id={`${id}-d`} {...MASK_BOX}>{spine("d", T.d[0], T.d[1])}</mask>
        <mask id={`${id}-arrow`} {...MASK_BOX}>{spine("arrow", T.arrow, 0.24, EASE_OUT)}</mask>
      </defs>

      {/* 1. The frame paints in from its bottom-left corner, up and across. */}
      <path d={FRAME} style={{ fill: base }} mask={`url(#${id}-frame)`} />

      {/* 2. Window dots pop in one after another. */}
      {DOTS.map((dot, i) => (
        <motion.circle
          key={dot.cx}
          {...dot}
          style={{ ...CENTRED, fill: jade }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 520, damping: 15, delay: at(T.dots[i]) }}
        />
      ))}

      {/* 3. "<", "/", ">" appear like typed characters. */}
      {[GLYPH_LT, GLYPH_SLASH, GLYPH_GT].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          style={{ ...CENTRED, fill: jade }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.09, ease: "easeOut", delay: at(T.glyphs[i]) }}
        />
      ))}

      {/* 4. The D paints from the frame round the bowl to its tail. */}
      <path d={D_CURVE} style={{ fill: base }} mask={`url(#${id}-d)`} />

      {/* 5. The arrow shoots up and to the right, overshooting slightly. */}
      <motion.g
        initial={{ x: -46, y: 46 }}
        animate={{ x: 0, y: 0 }}
        transition={{ type: "spring", stiffness: 340, damping: 13, mass: 0.8, delay: at(T.arrow) }}
      >
        <path d={ARROW} style={{ fill: jade }} mask={`url(#${id}-arrow)`} />
      </motion.g>
    </svg>
  )
}
