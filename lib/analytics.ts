// lib/analytics.ts
// GA4 events. Parameters carry categories only (service, budget band, page),
// never a visitor's name, email or message.

import { getVisit } from "@/lib/attribution"
import { sendGAEvent } from "@next/third-parties/google"
import { GA_MEASUREMENT_ID } from "./site"

export type AnalyticsEvent =
  | "booking_confirmed"
  | "booking_submitted"
  | "audit_click"
  | "generate_lead"
  | "contact_submit_error"
  | "book_call_click"
  | "contact_method_click"
  | "service_cta_click"

export function trackEvent(name: AnalyticsEvent, params: Record<string, string> = {}) {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return
  try {
    sendGAEvent("event", name, { ...getVisit(), ...params })
  } catch { /* Analytics must never interrupt a successful submission. */ }
}
