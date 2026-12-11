"use client"

/**
 * ThemeToggle.tsx
 * motion v12 — imports from "motion/react", not "motion"
 * Delay theme-specific controls until after hydration.
 */

import { useTheme } from "next-themes"
import { useSyncExternalStore } from "react"
import { motion, AnimatePresence } from "motion/react"

interface ThemeToggleProps {
  /** "bare": no box of its own, for use inside another control such as the menu pill. */
  variant?: "boxed" | "bare"
}

export function ThemeToggle({ variant = "boxed" }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false)

  const size = variant === "bare" ? 34 : 40
  if (!mounted) return <div style={{ width: size, height: size, flexShrink: 0 }} />

  const isDark = theme === "dark"

  return (
    <motion.button
      data-framer-motion
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={variant === "bare" ? "theme-toggle-bare" : undefined}
      style={{
        width: size,
        height: size,
        borderRadius: variant === "bare" ? 9999 : "var(--radius-md)",
        background: variant === "bare" ? "transparent" : "var(--bg-card)",
        border: variant === "bare" ? "1px solid transparent" : "1px solid var(--border-sub)",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--fg-sub)",
        flexShrink: 0,
      }}
      whileHover={{ scale: 1.05, borderColor: "var(--accent)", color: "var(--accent-ink)" }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            data-framer-motion
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4"/>
              <line x1="12" y1="2" x2="12" y2="4"/>
              <line x1="12" y1="20" x2="12" y2="22"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="2" y1="12" x2="4" y2="12"/>
              <line x1="20" y1="12" x2="22" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            data-framer-motion
            initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
