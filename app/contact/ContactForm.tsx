"use client"

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react"
import Link from "next/link"
import {
  ArrowLeft, ArrowUpRight, Bot, Briefcase, CalendarDays, Check, CheckCircle2, Code2, Copy, HelpCircle,
  LoaderCircle, Mail, MapPin, Phone, Palette, Search, Send, Store, UtensilsCrossed,
} from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import type { LucideIcon } from "lucide-react"
import { ContactMotion } from "@/components/contact/ContactMotion"
import { validateContactPayload } from "@/lib/contact-validation"
import { getVisit } from "@/lib/attribution"
import { trackEvent } from "@/lib/analytics"
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_E164, WHATSAPP_URL } from "@/lib/site"
import styles from "./page.module.css"

type Option = { value: string; hint?: string; icon?: LucideIcon }
type StepKey = "projectType" | "budget" | "start" | "stage"

const SERVICES: Option[] = [
  { value: "Website design", hint: "New site or redesign", icon: Store },
  { value: "Brand design", hint: "Logo, colours, voice", icon: Palette },
  { value: "SEO, AI search & Google profile", hint: "Get found nearby", icon: Search },
  { value: "SaaS / Product MVP", hint: "Software & dashboards", icon: Code2 },
  { value: "AI Automation", hint: "Less repetitive work", icon: Bot },
  { value: "Restaurant system", hint: "POS & kitchen display", icon: UtensilsCrossed },
  { value: "Team / Hiring opportunity", hint: "A role on your team", icon: Briefcase },
  { value: "Other / Not sure yet", hint: "Let’s work it out", icon: HelpCircle },
]
const BUDGETS: Option[] = [
  { value: "Under $2,500" }, { value: "$2,500 – $5,000" }, { value: "$5,000 – $15,000" }, { value: "$15,000+" }, { value: "Not sure yet" },
]
const ROLES: Option[] = [{ value: "Full-time" }, { value: "Contract" }, { value: "Part-time" }, { value: "Not sure yet" }]
const STARTS: Option[] = [
  { value: "As soon as possible" }, { value: "Within a month" }, { value: "In 1–3 months" }, { value: "Just exploring" },
]
const STAGES: Option[] = [
  { value: "Just an idea", hint: "Nothing built yet" },
  { value: "Improving what I have", hint: "An existing site or tool" },
  { value: "A brief is ready", hint: "Scope mostly known" },
  { value: "Replacing a tool or spreadsheet", hint: "Moving to something better" },
]
const ARRANGEMENTS: Option[] = [{ value: "Remote" }, { value: "Hybrid" }, { value: "On-site" }, { value: "Flexible" }]

const EMPTY = { projectType: "", budget: "", start: "", stage: "" }

function RollingText({ children }: { children: string }) {
  return <span className={styles.roll}><span>{children}</span><span aria-hidden="true">{children}</span></span>
}

type Offer = { name: string; price: string }

export default function ContactForm({ offer }: { offer?: Offer }) {
  const [answers, setAnswers] = useState({
    ...EMPTY, projectType: offer?.name ?? "", budget: offer?.price ?? "",
  })
  const [step, setStep] = useState(0)
  const [contact, setContact] = useState({ name: "", email: "" })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState("")
  const [copied, setCopied] = useState(false)
  const questionRef = useRef<HTMLHeadingElement>(null)
  const firstRender = useRef(true)
  const submitLock = useRef(false)
  const isHiring = answers.projectType === "Team / Hiring opportunity"
  const [localTime, setLocalTime] = useState("")

  // Owner's local time, rendered on the client only so server and client markup match.
  useEffect(() => {
    const format = () => setLocalTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()))
    format()
    const timer = window.setInterval(format, 30_000)
    return () => window.clearInterval(timer)
  }, [])

  const questions: { key: StepKey; question: string; options: Option[]; columns: 2 | 3 }[] = [
    { key: "projectType", question: "What can I help you with?", options: SERVICES, columns: 3 },
    isHiring
      ? { key: "budget", question: "What kind of role is it?", options: ROLES, columns: 2 }
      : { key: "budget", question: "What budget do you have in mind?", options: BUDGETS, columns: 2 },
    { key: "start", question: "When would you like to start?", options: STARTS, columns: 2 },
    isHiring
      ? { key: "stage", question: "How does your team work?", options: ARRANGEMENTS, columns: 2 }
      : { key: "stage", question: "Where are you starting from?", options: STAGES, columns: 2 },
  ]

  // Move focus to each new question so keyboard and screen reader users follow the flow.
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return }
    questionRef.current?.focus({ preventScroll: true })
  }, [step, submitted])

  const steps = offer ? questions.slice(2) : questions
  const stepCount = steps.length + 1

  const summary = useMemo(() => {
    const lines = [
      `Interested in: ${answers.projectType}`,
      answers.budget && `${offer ? "Listed price" : isHiring ? "Role" : "Budget"}: ${answers.budget}`,
      answers.start && `Start: ${answers.start}`,
      answers.stage && `${isHiring ? "Work arrangement" : "Starting point"}: ${answers.stage}`,
    ].filter(Boolean) as string[]
    return lines.join("\n")
  }, [answers, isHiring, offer])

  const choose = (key: StepKey, value: string) => {
    setAnswers((previous) => {
      const next = { ...previous, [key]: value }
      // Switching between a project and a hiring enquiry changes the later questions.
      if (key === "projectType" && (value === "Team / Hiring opportunity") !== (previous.projectType === "Team / Hiring opportunity")) {
        next.budget = ""; next.stage = ""
      }
      return next
    })
    setFormError("")
    window.setTimeout(() => setStep((current) => Math.min(current + 1, stepCount - 1)), 220)
  }

  const mailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Enquiry: ${answers.projectType}`)}&body=${encodeURIComponent(`Hi Ubaidullah,\n\n${summary}\n\n`)}`

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(CONTACT_EMAIL); setCopied(true); window.setTimeout(() => setCopied(false), 3000) }
    catch { setCopied(false) }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitLock.current) return
    const validation = validateContactPayload({
      name: contact.name, email: contact.email, projectType: answers.projectType,
      budget: isHiring || offer ? "" : answers.budget, message: summary,
    })
    if (!validation.ok) { setFormError(validation.error); return }
    submitLock.current = true
    setFormError("")
    setLoading(true)
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...validation.data, visit: getVisit() }) })
      const result = await response.json().catch(() => null)
      if (!response.ok || result?.success !== true) throw new Error(result?.error || `Your message could not be sent. Please email ${CONTACT_EMAIL} directly.`)
      trackEvent("generate_lead", { lead_type: isHiring ? "hiring" : "project", project_type: validation.data.projectType, budget: validation.data.budget || "unspecified" })
      setSubmitted(true)
    } catch (error) {
      trackEvent("contact_submit_error", { project_type: validation.data.projectType })
      setFormError(error instanceof Error ? error.message : `Please email ${CONTACT_EMAIL} directly.`)
    } finally { setLoading(false); submitLock.current = false }
  }

  const restart = () => { setAnswers({ ...EMPTY, projectType: offer?.name ?? "", budget: offer?.price ?? "" }); setContact({ name: "", email: "" }); setSubmitted(false); setStep(0) }
  const current = steps[step]
  const progress = submitted ? stepCount : step + 1

  return (
    <ContactMotion className={styles.page}>
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="contact-heading">
        <div className={styles.heroCopy} data-offer={offer ? "" : undefined}>
          <p className={styles.chip}><span className={styles.liveDot} aria-hidden="true" />Get in touch · booking new projects</p>
          <h1 id="contact-heading" className={styles.title} aria-label="Let’s start a conversation.">
            <span className={styles.titleLine}><span data-contact-line>Let’s start a</span></span>
            <span className={styles.titleLine}><span data-contact-line className={styles.accentWord}>conversation.
              <svg className={styles.underline} viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true"><path d="M3 13C70 5 160 3 297 9" pathLength="1" /></svg>
            </span></span>
          </h1>
          <p className={styles.lead}>{offer ? (
            <><strong>{offer.name} · {offer.price}</strong><br />Two quick questions, then your contact details. <Link href="/services#pricing" style={{ textDecoration: "underline" }}>Compare offers</Link></>
          ) : (
            <>Tell me about your project in four quick steps. Looking for a <Link href="/audit" style={{ textDecoration: "underline" }}>free visibility audit</Link> instead?</>
          )}</p>
          <ul className={styles.pills}>
            <li><button type="button" onClick={copyEmail} className={styles.pill} aria-label={copied ? "Email address copied" : `Copy ${CONTACT_EMAIL}`}><Mail size={16} aria-hidden="true" /><span>{CONTACT_EMAIL}</span>{copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}</button></li>
            <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.pill} data-track="contact_method_click" data-track-label="whatsapp_pill"><FaWhatsapp size={16} aria-hidden="true" /><span>WhatsApp</span></a></li>
            <li><a href={`tel:${PHONE_E164}`} className={styles.pill} data-track="contact_method_click" data-track-label="phone_pill"><Phone size={16} aria-hidden="true" /><span>{PHONE_DISPLAY}</span></a></li>
            <li><span className={styles.pill}><MapPin size={16} aria-hidden="true" /><span>Pakistan · UTC+5 · Worldwide</span></span></li>
          </ul>
          <p className={styles.srStatus} role="status">{copied ? "Email address copied" : ""}</p>
          <dl className={styles.facts}>
            <div><dt>Reply time</dt><dd>Within one business day</dd></div>
            <div><dt>First call</dt><dd>Free · 20 minutes</dd></div>
          </dl>
        </div>

        <div className={styles.planner} data-contact-planner>
          <div className={styles.plannerHead}>
            <span className={styles.stepCount}>{submitted ? "Sent" : `Step ${progress} of ${stepCount}`}</span>
            <ol className={styles.progress} aria-hidden="true">{Array.from({ length: stepCount }).map((_, i) => <li key={i} data-done={i < progress} />)}</ol>
          </div>

          {offer && !submitted && <p className={styles.quickLabel}>{offer.name} · {offer.price}</p>}
          {submitted ? (
            <div className={styles.success} role="status">
              <CheckCircle2 size={44} strokeWidth={1.25} aria-hidden="true" />
              <h2 ref={questionRef} tabIndex={-1}>Thanks, {contact.name.split(" ")[0]}.</h2>
              <p>Your enquiry is in my inbox. I’ll reply to <strong>{contact.email}</strong> within one business day.</p>
              <a href="/book" className={styles.primaryAction} data-track="book_call_click" data-track-label="contact_success"><RollingText>Skip the wait: book a call</RollingText><ArrowUpRight size={18} aria-hidden="true" /></a>
              <button type="button" className={styles.ghostButton} onClick={restart}>Start over</button>
            </div>
          ) : step < steps.length ? (
            <div key={current.key + step} className={styles.stepPane}>
              <h2 ref={questionRef} tabIndex={-1} className={styles.question}>{current.question}</h2>
              <div role="radiogroup" aria-label={current.question} className={`${styles.options} ${current.columns === 3 ? styles.optionsWide : ""}`}>
                {current.options.map(({ value, hint, icon: Icon }) => {
                  const selected = answers[current.key] === value
                  return (
                    <button key={value} type="button" role="radio" aria-checked={selected} className={styles.option} data-selected={selected} onClick={() => choose(current.key, value)}>
                      {Icon && <span className={styles.optionIcon}><Icon size={18} aria-hidden="true" /></span>}
                      <span className={styles.optionText}><span className={styles.optionLabel}>{value}</span>{hint && <span className={styles.optionHint}>{hint}</span>}</span>
                      <span className={styles.optionCheck} aria-hidden="true"><Check size={13} /></span>
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <div key="reply" className={styles.stepPane}>
              <h2 ref={questionRef} tabIndex={-1} className={styles.question}>Where should I send my reply?</h2>
              <ul className={styles.summary} aria-label="Your answers">
                {steps.map((item, index) => answers[item.key] && (
                  <li key={item.key}><button type="button" onClick={() => setStep(index)} aria-label={`Change: ${answers[item.key]}`}>{answers[item.key]}</button></li>
                ))}
              </ul>
              <form className={styles.quickSend} onSubmit={handleSubmit} aria-label="Send your answers from this page" aria-busy={loading}>
                <p className={styles.quickLabel}>Your answers are attached. Just add your name and email.</p>
                <div className={styles.quickFields}>
                  <label className="sr-only" htmlFor="contact-name">Your name</label>
                  <input id="contact-name" name="name" autoComplete="name" required maxLength={120} placeholder="Your name" value={contact.name} onChange={(event) => setContact((c) => ({ ...c, name: event.target.value }))} disabled={loading} />
                  <label className="sr-only" htmlFor="contact-email">Email address</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@company.com" value={contact.email} onChange={(event) => setContact((c) => ({ ...c, email: event.target.value }))} disabled={loading} />
                  <button type="submit" className={styles.sendButton} disabled={loading} aria-label="Send enquiry">
                    {loading ? <LoaderCircle size={18} className={styles.spinner} aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}<span>{loading ? "Sending…" : "Send enquiry"}</span>
                  </button>
                </div>
                {formError && <p className={styles.formError} role="alert">{formError} <a href={mailHref}>Email me instead</a></p>}
              </form>
            </div>
          )}

          {!submitted && step > 0 && (
            <button type="button" className={styles.backButton} onClick={() => setStep((s) => Math.max(0, s - 1))}><ArrowLeft size={16} aria-hidden="true" />Back</button>
          )}
        </div>
      </section>

      <section className={styles.fast} aria-labelledby="contact-fast-heading" data-contact-next>
        <div className={styles.container}>
          <div className={styles.fastHeading}>
            <p className={styles.chip}><span className={styles.liveDot} aria-hidden="true" />Fast replies</p>
            <h2 id="contact-fast-heading" data-contact-reveal>A real person.<br />A direct reply.</h2>
          </div>
          <ul className={styles.bento}>
            <li className={styles.clockCard}>
              <span className={styles.bigNumber}>1<small> day</small></span>
              <p>I aim to reply personally within one business day.</p>
              <p className={styles.clock}><span className={styles.liveDot} aria-hidden="true" />{localTime ? <>It&apos;s <strong>{localTime}</strong> in Faisalabad</> : <>Faisalabad, Pakistan</>} · UTC+5</p>
            </li>
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.channelCard} data-track="contact_method_click" data-track-label="whatsapp_fast">
                <span className={styles.channelIcon}><FaWhatsapp size={22} aria-hidden="true" /></span>
                <strong>WhatsApp</strong><span>{PHONE_DISPLAY} · the quickest way to reach me.</span><ArrowUpRight className={styles.channelArrow} size={20} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={styles.channelCard} data-track="contact_method_click" data-track-label="email_fast">
                <span className={styles.channelIcon}><Mail size={20} aria-hidden="true" /></span>
                <strong>Email</strong><span>{CONTACT_EMAIL}</span><ArrowUpRight className={styles.channelArrow} size={20} aria-hidden="true" />
              </a>
            </li>
            <li>
              <Link href="/book" className={`${styles.channelCard} ${styles.channelFeature}`} data-track="book_call_click" data-track-label="contact_fast">
                <span className={styles.channelIcon}><CalendarDays size={20} aria-hidden="true" /></span>
                <strong>Free 20-minute call</strong><span>Pick a time. Leave with a clear next step.</span><ArrowUpRight className={styles.channelArrow} size={20} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </ContactMotion>
  )
}
