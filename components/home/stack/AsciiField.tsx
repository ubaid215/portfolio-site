"use client"

import { useEffect, useRef } from "react"

/* Characters from low ground to high ground. */
const RAMP = ".·:-=+*#"
const INK = "#151514"
const JADE = "#0F8763"
const GLYPH = 24 // sprite cell size in CSS pixels; drawn smaller with distance
const FRAME_MS = 1000 / 30

/* The terrain, in world units. The camera sits above it looking toward the
   horizon; rows run from near (bottom of the hero) to far (the horizon). */
const COLS = 190
const ROWS = 40
const X_SPAN = 7
const Z_NEAR = 1.1
const Z_FAR = 10
const CAMERA_Y = 0.62
/* Where the beacon stands on the ground. */
const BEACON_X = 2.1
const BEACON_Z = 3.9

/**
 * The hero background: a wide ASCII landscape. A grid of characters is laid
 * over rolling ground seen in perspective, so rows shrink and fade toward a
 * horizon, and each character stands for the height of the ground beneath
 * it, which draws the hills as contour bands. A jade beacon marks one spot
 * and sends rings out across the ground, the "get found" of the headline.
 *
 * Every character is drawn once into a sprite sheet and then copied at the
 * size its distance calls for. It drifts slowly at 30 fps, pauses off screen,
 * and shows one still frame for visitors who prefer reduced motion.
 */
export function AsciiField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) return

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let ratio = 1
    let width = 0
    let height = 0
    let sheet: HTMLCanvasElement | null = null

    const buildSheet = () => {
      sheet = document.createElement("canvas")
      const size = GLYPH * ratio
      sheet.width = RAMP.length * size
      sheet.height = size * 2
      const brush = sheet.getContext("2d")
      if (!brush) return
      brush.font = `500 ${Math.round(size * 0.78)}px ${getComputedStyle(canvas).fontFamily}`
      brush.textAlign = "center"
      brush.textBaseline = "middle"
      const glyphs = RAMP
      ;[INK, JADE].forEach((colour, row) => {
        brush.fillStyle = colour
        for (let i = 0; i < glyphs.length; i++) brush.fillText(glyphs[i], i * size + size / 2, row * size + size / 2)
      })
    }

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, 2)
      const box = canvas.getBoundingClientRect()
      width = box.width
      height = box.height
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      buildSheet()
    }

    const ground = (x: number, z: number, t: number) => {
      const zw = z + t * 0.28
      return (
        0.2 * Math.sin(x * 0.8 + zw * 0.55) +
        0.13 * Math.sin(x * 1.9 - zw * 1.05 + 1.3) +
        0.07 * Math.cos(zw * 2.2 + x * 0.35)
      )
    }

    const draw = (time: number) => {
      if (!sheet) return
      const t = still ? 0 : time / 1000
      context.setTransform(1, 0, 0, 1, 0, 0)
      context.clearRect(0, 0, canvas.width, canvas.height)

      const focal = Math.max(width, height * 0.9) * 0.62
      const horizon = height * 0.6
      const cx = width / 2
      const size = GLYPH * ratio
      const ringPeriod = 3.2
      const rings = [0, 1, 2].map((k) => ((t / ringPeriod + k / 3) % 1) * 2.4)

      /* Far rows first so nearer characters sit on top. */
      for (let j = ROWS - 1; j >= 0; j--) {
        const z = Z_NEAR + (Z_FAR - Z_NEAR) * Math.pow(j / (ROWS - 1), 1.35)
        const near = 1 - (z - Z_NEAR) / (Z_FAR - Z_NEAR)
        const glyph = Math.max(7, Math.min(26, (focal * 0.05) / z)) * ratio
        const baseAlpha = 0.06 + Math.pow(near, 1.2) * 0.42
        for (let i = 0; i < COLS; i++) {
          const x = (i / (COLS - 1) - 0.5) * X_SPAN * 2
          const sx = cx + (x / z) * focal
          if (sx < -20 || sx > width + 20) continue
          const y = ground(x, z, t)
          const sy = horizon + ((CAMERA_Y - y) / z) * focal
          if (sy > height + 20) continue

          /* Height picks the character. */
          const level = Math.max(0, Math.min(RAMP.length - 1, Math.floor(((y + 0.4) / 0.8) * RAMP.length)))

          /* Rings travelling out from the beacon light the ground in jade. */
          const reach = Math.hypot(x - BEACON_X, (z - BEACON_Z) * 1.1)
          let ring = 0
          for (let k = 0; k < rings.length; k++) {
            const gap = Math.abs(reach - rings[k])
            if (gap < 0.16) ring = Math.max(ring, (1 - gap / 0.16) * (1 - rings[k] / 2.4))
          }

          const jade = ring > 0.12
          const alpha = jade ? Math.min(1, 0.45 + ring * 0.55) : baseAlpha * (0.55 + (level / RAMP.length) * 0.6)
          const index = jade ? Math.max(level, 5) : level
          context.globalAlpha = alpha
          context.drawImage(sheet, index * size, jade ? size : 0, size, size, sx * ratio - glyph / 2, sy * ratio - glyph / 2, glyph, glyph)
        }
      }

      /* The beacon: one continuous jade line rising from a small ring on the
         ground, fading in from its base, with a solid marker and a soft
         pulsing halo at the top. */
      const groundY = ground(BEACON_X, BEACON_Z, t)
      const bx = cx + (BEACON_X / BEACON_Z) * focal
      const mast = 0.7 + Math.sin(t * 1.4) * 0.04
      const baseY = horizon + ((CAMERA_Y - groundY) / BEACON_Z) * focal
      const topY = horizon + ((CAMERA_Y - groundY - mast) / BEACON_Z) * focal
      const unit = Math.max(1, Math.min(1.6, focal / 700)) * ratio
      context.globalAlpha = 1

      context.strokeStyle = JADE
      context.lineWidth = 1.2 * unit
      context.globalAlpha = 0.5
      context.beginPath()
      context.ellipse(bx * ratio, baseY * ratio, 10 * unit, 3 * unit, 0, 0, Math.PI * 2)
      context.stroke()

      const line = context.createLinearGradient(0, baseY * ratio, 0, topY * ratio)
      line.addColorStop(0, "rgba(15, 135, 99, 0.1)")
      line.addColorStop(1, "rgba(15, 135, 99, 0.95)")
      context.globalAlpha = 1
      context.strokeStyle = line
      context.lineWidth = 1.5 * unit
      context.beginPath()
      context.moveTo(bx * ratio, baseY * ratio)
      context.lineTo(bx * ratio, topY * ratio)
      context.stroke()

      const pulse = (t * 0.6) % 1
      context.fillStyle = JADE
      context.globalAlpha = (1 - pulse) * 0.25
      context.beginPath()
      context.arc(bx * ratio, topY * ratio, (5 + pulse * 14) * unit, 0, Math.PI * 2)
      context.fill()
      context.globalAlpha = 1
      context.beginPath()
      context.arc(bx * ratio, topY * ratio, 4.5 * unit, 0, Math.PI * 2)
      context.fill()
      context.fillStyle = "#F8F8F6"
      context.beginPath()
      context.arc(bx * ratio, topY * ratio, 1.8 * unit, 0, Math.PI * 2)
      context.fill()
      context.globalAlpha = 1
    }

    resize()
    draw(0)
    const sizes = new ResizeObserver(() => { resize(); draw(performance.now()) })
    sizes.observe(canvas)
    if (still) return () => sizes.disconnect()

    let frame = 0
    let last = 0
    const loop = (time: number) => {
      frame = requestAnimationFrame(loop)
      if (time - last < FRAME_MS) return
      last = time
      draw(time)
    }
    const start = () => { if (!frame) frame = requestAnimationFrame(loop) }
    const stop = () => { cancelAnimationFrame(frame); frame = 0 }
    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
    visibility.observe(canvas)

    return () => {
      stop()
      visibility.disconnect()
      sizes.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
