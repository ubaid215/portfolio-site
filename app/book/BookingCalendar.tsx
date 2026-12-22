"use client"

import { useEffect, useRef, useState } from "react"
import { calendarTags } from "@/lib/attribution"
import { trackEvent } from "@/lib/analytics"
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
    config: { forwardQueryParams: false },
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

export function CalendarLink(props: React.ComponentPropsWithoutRef<"a">) {
  const ref = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    const url = new URL(BOOKING_URL)
    for (const [key, value] of Object.entries(calendarTags())) url.searchParams.set(key, value)
    if (ref.current) ref.current.href = url.href
  }, [])
  return <a {...props} ref={ref} href={BOOKING_URL} />
}

export function BookingCalendar({ className }: { className: string }) {
  const container = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const element = container.current
    if (!element) return
    let active = true
    let unsubscribe: (() => void) | undefined
    const seen = new Set<string>()
    const onBooking = (event: CustomEvent<{ data?: { uid?: string; status?: string; paymentRequired?: boolean } }>) => {
      const data = event.detail?.data
      if (!active || !data || seen.has(data.uid || "anonymous")) return
      seen.add(data.uid || "anonymous")
      const accepted = data.status?.toUpperCase() === "ACCEPTED" && !data.paymentRequired
      trackEvent(accepted ? "booking_confirmed" : "booking_submitted")
    }
    const frame = requestAnimationFrame(() => {
      const cal = loadCal(() => setFailed(true))
      const event = cal.ns[namespace]
      const listener = { action: "bookingSuccessfulV2", callback: onBooking }
      event("on", listener)
      unsubscribe = () => event("off", listener)
      event("inline", {
        elementOrSelector: element,
        calLink: BOOKING_URL.replace(/^https?:\/\/(?:app\.)?cal\.com\//, ""),
        config: { ...calendarTags(), layout: "month_view", useSlotsViewOnSmallScreen: "true" },
      })
      event("ui", {
        cssVarsPerTheme: { light: { "cal-brand": "#292929" }, dark: { "cal-brand": "#1f18f1" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      })
    })
    return () => {
      active = false
      unsubscribe?.()
      cancelAnimationFrame(frame)
      element.replaceChildren()
    }
  }, [])

  return failed ? (
    <p role="status">Calendar unavailable. <CalendarLink data-track="book_call_click">Open Cal.com directly</CalendarLink>.</p>
  ) : (
    <div id="my-cal-inline-intro-call" ref={container} className={className}
      role="region" aria-label="Choose a time for a 20-minute call" />
  )
}
