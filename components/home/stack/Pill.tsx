import Link from "next/link"
import type { ReactNode } from "react"
import s from "./Stack.module.css"

/* Kept apart from StackSections (which reads files on the server), so client
   components such as About can use it too. */

/* A diagonal arrow. The pill holds two: on hover one leaves to the top
   right while the other arrives from the bottom left. */
export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  )
}

/** The ink call-to-action button with a jade arrow. */
export function Pill({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={s.pill}>
      <span>{children}</span>
      <i className={s.pillIcon} aria-hidden="true">
        <Arrow />
        <Arrow />
      </i>
    </Link>
  )
}
