import type { LucideIcon } from "lucide-react"
import {
  BellRing, CalendarCheck, CalendarX, ClipboardList, Inbox, MessagesSquare,
  PhoneMissed, Search, Star, ThumbsUp,
} from "lucide-react"

/*
 * Two niche landing pages share one promise (easier: the owner explains the
 * business once, and the system does the chasing) in two vocabularies.
 * No timelines and no prices here on purpose: every project starts with the
 * free enquiry audit and ends with a fixed written quote.
 */

export interface NichePage {
  slug: "clinics" | "home-services"
  label: string
  eyebrow: string
  title: string
  lead: string
  rail: string[]
  problemsTitle: string
  problemsIntro: string
  problems: { icon: LucideIcon; title: string; detail: string }[]
  systemTitle: string
  systemIntro: string
  system: { icon: LucideIcon; title: string; detail: string }[]
  yourPart: string[]
  myPart: string[]
  proofTitle: string
  proofBody: string
  steps: { title: string; detail: string }[]
  faqs: { question: string; answer: string }[]
  closingTitle: string
  closingBody: string
}

const SHARED_PROMISES = [
  { title: "Fixed quote", detail: "A written scope and one price before any work starts. No hourly meter." },
  { title: "Nothing to manage", detail: "I set it up, connect your channels, train your team and look after it." },
  { title: "You own it", detail: "Your website, your accounts, your data. Nothing locked to me." },
  { title: "One person", detail: "The person who answers your message is the one who built and fixes it." },
]

export const NICHE_PROMISES = SHARED_PROMISES

export const NICHES: Record<NichePage["slug"], NichePage> = {
  clinics: {
    slug: "clinics",
    label: "Clinics",
    eyebrow: "For dental, aesthetic, skin and physio clinics",
    title: "Fill the chair. Cut the no-shows.",
    lead:
      "Patients call while you're treating someone, message at midnight and forget their appointment. I build one system that answers, books, reminds and brings them back, and I run it for you.",
    rail: ["Every call and message answered", "Reminders patients actually read", "Set up and run for you"],
    problemsTitle: "Where patients slip away.",
    problemsIntro:
      "None of these show up on a report. They show up as an empty chair, a quiet Tuesday and a competitor with more reviews.",
    problems: [
      { icon: PhoneMissed, title: "Calls go unanswered during treatment", detail: "Reception is busy or you're with a patient. The caller books with the next clinic that picks up." },
      { icon: MessagesSquare, title: "WhatsApp and Instagram pile up", detail: "Price questions and booking requests arrive overnight. By the time someone replies, the patient has moved on." },
      { icon: CalendarX, title: "No-shows and late cancellations", detail: "A reminder never went out, so the slot sits empty and nobody fills it." },
      { icon: Star, title: "Happy patients never leave a review", detail: "Nobody asks at the right moment, so your Google rating undersells the care you give." },
    ],
    systemTitle: "One system from first message to next visit.",
    systemIntro: "Each part works on its own. Together they make sure no patient falls through a gap between tools.",
    system: [
      { icon: Search, title: "Get found", detail: "A fast clinic website and a complete Google Business Profile, so nearby patients choose you." },
      { icon: Inbox, title: "Answer every enquiry", detail: "Calls, WhatsApp, Instagram and web forms in one inbox. Missed calls get an instant text back." },
      { icon: CalendarCheck, title: "Book online", detail: "Patients pick a time or request one, and the booking reaches your team without retyping." },
      { icon: BellRing, title: "Remind and recall", detail: "Automatic reminders before visits, and recall messages when check-ups or follow-ups are due." },
      { icon: ThumbsUp, title: "Earn the review", detail: "After a good visit, patients get a short message with a link to your Google profile." },
    ],
    yourPart: ["One conversation about how your clinic runs", "Approve the plan", "Use it, and tell me what to improve"],
    myPart: [
      "Build the website and set up your Google profile",
      "Connect your phone line, WhatsApp, Instagram and forms",
      "Set up booking, reminders, recalls and review requests",
      "Train your reception team in plain language",
      "Keep it running and improve it after launch",
    ],
    proofTitle: "The parts are already running for other businesses.",
    proofBody:
      "I've built automated WhatsApp messaging on the official Meta Business API, parent notifications for a school system, and real-time dashboards that update the moment something changes. Your clinic's system is built from the same proven pieces.",
    steps: [
      { title: "Free enquiry audit", detail: "I check your Google profile and website, then call and message your clinic the way a new patient would. You get a short written report, whether or not you hire me." },
      { title: "Fixed written quote", detail: "The parts your clinic needs, what each one does and one price. No surprises later." },
      { title: "Build and connect", detail: "I set everything up around your existing booking routine, and you test it before patients see it." },
      { title: "Launch, train and look after it", detail: "Your team gets a training call, and I stay on to fix, adjust and improve it." },
    ],
    faqs: [
      { question: "Does this replace my practice management software?", answer: "No. It works alongside it. Where your software allows connections, bookings flow into it automatically. Where it doesn't, booking requests land in one inbox for your team to confirm." },
      { question: "What about patient privacy?", answer: "The system handles appointments and contact details, not clinical notes or medical records. Messages and data live in accounts you own, and we choose providers that meet the privacy rules in your country during scoping." },
      { question: "Does WhatsApp messaging use the official API?", answer: "Yes. Reminders and replies go through the official WhatsApp Business Platform under your clinic's verified business name, not a personal number." },
      { question: "Can you work with a clinic outside Pakistan?", answer: "Yes. I work remotely with clients worldwide. The audit, setup and team training all happen over video calls, with overlap hours agreed at the start." },
      { question: "How much does it cost?", answer: "It depends on which channels and parts your clinic needs, so you get a fixed written quote after the free audit. There is no hourly billing." },
    ],
    closingTitle: "Find out where your clinic loses patients.",
    closingBody: "Free, no obligation. You keep the written audit, whether or not we work together.",
  },
  "home-services": {
    slug: "home-services",
    label: "Home services",
    eyebrow: "For roofing, HVAC, plumbing and electrical businesses",
    title: "Answer every call. Win more quotes.",
    lead:
      "You're on a roof or under a sink when the phone rings. I build one system that texts missed callers back, captures the job details, chases quotes and asks for reviews, and I run it for you.",
    rail: ["Missed calls texted back", "Quotes followed up for you", "Set up and run for you"],
    problemsTitle: "Where jobs slip away.",
    problemsIntro:
      "A homeowner with a leaking roof calls three companies. The one that answers first often gets the job.",
    problems: [
      { icon: PhoneMissed, title: "Missed calls while you're on a job", detail: "The call goes to voicemail. Many people don't leave a message; they call the next number on Google." },
      { icon: ClipboardList, title: "Quote requests with half the details", detail: "No photos, no address, no idea of the job size, so you waste a visit or a phone call finding out." },
      { icon: MessagesSquare, title: "Quotes go quiet", detail: "You send the price and never hear back. Nobody follows up, so the job goes to someone who did." },
      { icon: Star, title: "Great work, few reviews", detail: "Customers are happy but never asked, so your Google profile looks thinner than the business really is." },
    ],
    systemTitle: "One system from first call to five-star review.",
    systemIntro: "Each part works on its own. Together they make sure no job falls through a gap between tools.",
    system: [
      { icon: Search, title: "Get found locally", detail: "A fast website with service-area pages and a complete Google Business Profile for the towns you cover." },
      { icon: PhoneMissed, title: "Text back missed calls", detail: "Every missed call gets an instant text so the customer waits for you instead of calling a competitor." },
      { icon: ClipboardList, title: "Capture the job", detail: "Quote requests collect photos, address and job details up front, so you can price before you visit." },
      { icon: BellRing, title: "Chase the quote", detail: "Polite automatic follow-ups after a quote, and reminders before booked visits." },
      { icon: ThumbsUp, title: "Earn the review", detail: "When the job is done, customers get a short message with a link to your Google profile." },
    ],
    yourPart: ["One conversation about how your jobs come in", "Approve the plan", "Use it, and tell me what to improve"],
    myPart: [
      "Build the website, service-area pages and Google profile",
      "Connect your phone line, texting, forms and inbox",
      "Set up missed-call text back, quote follow-ups and review requests",
      "Train you and your office team in plain language",
      "Keep it running and improve it after launch",
    ],
    proofTitle: "The parts are already running for other businesses.",
    proofBody:
      "I've built automated messaging on the official Meta Business API, order and stock systems that update in real time, and dashboards that show an owner the numbers without a spreadsheet. Your system is built from the same proven pieces.",
    steps: [
      { title: "Free missed-job audit", detail: "I check your Google profile and website, then call and request a quote the way a homeowner would. You get a short written report, whether or not you hire me." },
      { title: "Fixed written quote", detail: "The parts your business needs, what each one does and one price. No surprises later." },
      { title: "Build and connect", detail: "I set everything up around how you already take jobs, and you test it before customers see it." },
      { title: "Launch, train and look after it", detail: "You get a training call, and I stay on to fix, adjust and improve it." },
    ],
    faqs: [
      { question: "Does it work with my job management software?", answer: "Where your software allows connections, new enquiries and jobs flow into it automatically. If you don't use one yet, the system can be your simple job inbox to start with." },
      { question: "Is business texting allowed where I work?", answer: "Yes, when it's set up properly. In the US, business texting has to be registered (A2P 10DLC), and I handle that registration as part of the setup so your messages get delivered." },
      { question: "Do you run Google Ads?", answer: "No. I make sure the calls and enquiries you already get turn into booked jobs, and that you show up well in local search. If you run ads, this makes every click worth more." },
      { question: "Can you work with a business in the US or UK?", answer: "Yes. I work remotely with clients worldwide. The audit, setup and training happen over video calls, with overlap hours agreed at the start." },
      { question: "How much does it cost?", answer: "It depends on which channels and parts you need, so you get a fixed written quote after the free audit. There is no hourly billing." },
    ],
    closingTitle: "Find out how many jobs you're missing.",
    closingBody: "Free, no obligation. You keep the written audit, whether or not we work together.",
  },
}
