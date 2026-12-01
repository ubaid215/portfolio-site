import Image from "next/image"

/**
 * Stacked "UD" mark + "Ubaid Dev" wordmark.
 * Both theme variants render; CSS in globals.css shows the one that
 * matches [data-theme], so there is no flash before hydration.
 */
export function BrandLogo({ height, priority = false }: { height: number; priority?: boolean }) {
  const width = Math.round((height * 640) / 374)
  return (
    <span className="brand-logo" style={{ height, width }}>
      <Image
        src="/logos/ubaid-dev-logo-light.png"
        alt="Ubaid Dev"
        width={width}
        height={height}
        priority={priority}
        className="brand-logo-light"
      />
      <Image
        src="/logos/ubaid-dev-logo-dark.png"
        alt=""
        aria-hidden
        width={width}
        height={height}
        priority={priority}
        className="brand-logo-dark"
      />
    </span>
  )
}
