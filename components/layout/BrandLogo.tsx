import { LogoMark } from "./LogoMark"

/**
 * Stacked "UD" mark + "Ubaid Dev" wordmark.
 * The mark is SVG and the wordmark is live Space Grotesk text; both colour from
 * the theme variables, so there is no flash before hydration. The box keeps the
 * previous PNG's 640:374 footprint, so swapping it in causes no layout shift.
 */
export function BrandLogo({ height }: { height: number; priority?: boolean }) {
  const width = Math.round((height * 640) / 374)
  return (
    <span className="brand-logo" style={{ height, width }} role="img" aria-label="Ubaid Dev">
      <LogoMark size="64%" />
      <svg className="brand-logo-word" viewBox="0 0 630 76" aria-hidden focusable="false">
        <text
          x="315"
          y="73"
          textAnchor="middle"
          textLength="626"
          lengthAdjust="spacingAndGlyphs"
          fontFamily="var(--font-display)"
          fontSize="100"
          fontWeight="700"
          letterSpacing="-2"
        >
          <tspan fill="var(--fg)">Ubaid</tspan>
          <tspan fill="var(--accent)"> Dev</tspan>
        </text>
      </svg>
    </span>
  )
}
