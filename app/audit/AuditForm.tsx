"use client"

import { useRef, useState, type FormEvent } from "react"
import Link from "next/link"
import { CheckCircle2, Send } from "lucide-react"
import { getVisit } from "@/lib/attribution"
import { trackEvent } from "@/lib/analytics"
import { AUDIT_TYPE, validateContactPayload } from "@/lib/contact-validation"
import { CONTACT_EMAIL } from "@/lib/site"
import styles from "../contact/page.module.css"

export default function AuditForm() {
  const [noLink, setNoLink] = useState(false)
  const [status, setStatus] = useState<"ready" | "sending" | "sent">("ready")
  const [error, setError] = useState("")
  const locked = useRef(false)
  const sending = status === "sending"

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (locked.current) return
    const payload = { ...Object.fromEntries(new FormData(event.currentTarget)), intent: "audit", noLink }
    const validation = validateContactPayload(payload)
    if (!validation.ok) return setError(validation.error)
    locked.current = true
    setError("")
    setStatus("sending")
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, visit: getVisit() }),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok || result?.success !== true) {
        throw new Error(result?.error || "Your request could not be sent.")
      }
    } catch (err) {
      locked.current = false
      setStatus("ready")
      setError(err instanceof Error ? err.message : "Please try again.")
      trackEvent("contact_submit_error", { project_type: AUDIT_TYPE })
      return
    }
    setStatus("sent")
    trackEvent("generate_lead", { lead_type: "audit", project_type: AUDIT_TYPE })
  }

  return (
    <div className={styles.planner}>
      {status === "sent" ? (
        <div className={styles.success} role="status">
          <CheckCircle2 aria-hidden="true" />
          <h2>Audit requested.</h2>
          <p>I’ll reply within one business day to confirm the details and let you know when to expect your review.</p>
        </div>
      ) : (
        <form onSubmit={submit} aria-busy={sending} aria-labelledby="request-title">
          <h2 className={styles.question} id="request-title">Request your free audit</h2>
          <fieldset disabled={sending} className={styles.quickFields}>
            <label htmlFor="name">First name</label>
            <input required name="name" id="name" autoComplete="given-name" maxLength={120} />
            <label htmlFor="email">Business email</label>
            <input required type="email" id="email" name="email" autoComplete="email" maxLength={254} />
            {noLink ? (
              <>
                <label htmlFor="business">Business name</label>
                <input required id="business" name="business" autoComplete="organization" maxLength={160} />
                <label htmlFor="location">Town or service area</label>
                <input required id="location" name="location" maxLength={160} />
              </>
            ) : (
              <>
                <label htmlFor="link">Website or Google Maps link</label>
                <input required id="link" name="link" inputMode="url" autoCapitalize="none" placeholder="example.com" maxLength={2048} />
              </>
            )}
            <label className={styles.noLink}>
              <input type="checkbox" checked={noLink} onChange={e => { setNoLink(e.target.checked); setError("") }} />
              I don’t have a link
            </label>
            <label htmlFor="challenge">Biggest challenge (optional)</label>
            <input name="challenge" id="challenge" placeholder="People visit but rarely book" maxLength={500} />
            <button type="submit" className={styles.sendButton}>
              <Send size={18} aria-hidden="true" />{sending ? "Sending…" : "Request my free audit"}
            </button>
          </fieldset>
          {error && <p role="alert" className={styles.formError}>{error} <a href={"mailto:" + CONTACT_EMAIL}>Email me instead</a></p>}
          <p className={styles.quickLabel}>I’ll reply within one business day. <Link href="/privacy">Privacy policy</Link></p>
        </form>
      )}
    </div>
  )
}
