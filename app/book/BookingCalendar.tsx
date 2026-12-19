"use client"

import { useEffect, useRef, useState } from "react"
import { BOOKING_URL } from "@/lib/site"

const namespace = "intro-call"
const origin = "https://app.cal.com"

type Queue = ((...args: unknown[]) => void) & { q: unknown[][] }
type CalApi = Queue & {
  ns: Record<string, Queue>
  config: { forwardQueryParams: boolean }
  loaded: boolean
}

function queue(): Queue {
  const pending: unknown[][] = []
  return Object.assign((...args: unknown[]) => { pending.push(args) }, { q: pending })
}

// Cal drains both queues when embed.js loads. Keep the SDK across page visits.
function loadCal(onError: () => void) {
  const host = window as Window & { Cal?: CalApi }
  if (host.Cal) return host.Cal

  const api = queue()
  api("init", namespace, { origin })
  const cal = Object.assign(queue(), {
    ns: { [namespace]: api },
    config: { forwardQueryParams: true },
    loaded: true,
  })
  cal("initNamespace", namespace)
  host.Cal = cal

  const script = document.createElement("script")
  script.src = origin + "/embed/embed.js"
  script.onerror = () => {
    delete host.Cal
    script.remove()
    onError()
  }
  document.head.appendChild(script)
  return cal
}

export function BookingCalendar({ className }: { className: string }) {
  const container = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const element = container.current
    if (!element) return
    const frame = requestAnimationFrame(() => {
      const cal = loadCal(() => setFailed(true))
      const event = cal.ns[namespace]
      event("inline", {
        elementOrSelector: element,
        calLink: BOOKING_URL.replace(/^https?:\/\/(?:app\.)?cal\.com\//, ""),
        config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" },
      })
      event("ui", {
        cssVarsPerTheme: { light: { "cal-brand": "#292929" }, dark: { "cal-brand": "#1f18f1" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      })
    })
    return () => {
      cancelAnimationFrame(frame)
      element.replaceChildren()
    }
  }, [])

  return failed ? (
    <p role="status">Calendar unavailable. <a href={BOOKING_URL}>Open Cal.com directly</a>.</p>
  ) : (
    <div id="my-cal-inline-intro-call" ref={container} className={className}
      role="region" aria-label="Choose a time for a 20-minute call" />
  )
}
