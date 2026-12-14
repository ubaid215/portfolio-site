import type { LucideIcon } from "lucide-react"
import {
  BellRing, EyeOff, FileText, ImageOff, MapPin, MonitorSmartphone,
  Palette, SearchX, Star, ThumbsUp,
} from "lucide-react"

/*
 * Two niche landing pages share one promise (get found, look trusted, get
 * chosen: brand, website and local SEO built together) in two vocabularies.
 * Booking and follow-up tools are an optional add-on, never the headline.
 * No timelines and no prices here on purpose: every project starts with the
 * free visibility audit and ends with a fixed written quote.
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
  { title: "Nothing to manage", detail: "I design, build and set up everything, then look after it after launch." },
  { title: "You own it", detail: "Your website, your accounts, your data. Nothing locked to me." },
  { title: "One person", detail: "The person who answers your message is the one who built and fixes it." },
]

export const NICHE_PROMISES = SHARED_PROMISES

export const NICHES: Record<NichePage["slug"], NichePage> = {
  clinics: {
    slug: "clinics",
    label: "Clinics",
    eyebrow: "For dental, aesthetic, skin and physio clinics",
    title: "Look like the clinic patients trust.",
    lead:
      "Before they ever call, patients search nearby, compare a few clinics and judge them on their website, photos and reviews. I design your brand, build your website and set up your SEO for Google and AI search, so your clinic is the one they find and choose.",
    rail: ["Brand design", "Clinic website", "SEO, AI search and Google profile"],
    problemsTitle: "Why good clinics get passed over.",
    problemsIntro:
      "The care you give doesn't show up in a search result. What patients see first is your listing, your website and your reviews.",
    problems: [
      { icon: SearchX, title: "Hard to find nearby", detail: "Your clinic doesn't appear when someone searches for a treatment near them, so they never see you at all." },
      { icon: EyeOff, title: "A brand that undersells you", detail: "An old logo, mismatched colours and stock photos make a modern clinic look tired next to the one down the road." },
      { icon: MonitorSmartphone, title: "A website that's hard to use on a phone", detail: "Treatments, prices and how to book are buried or slow to load, so patients go back to the search results." },
      { icon: Star, title: "Few reviews, thin Google profile", detail: "Missing photos, services and reviews make your profile look less trustworthy than the clinic really is." },
    ],
    systemTitle: "Everything a patient sees before they choose you.",
    systemIntro: "Designed and built together, so your brand, website and Google presence tell the same story.",
    system: [
      { icon: Palette, title: "A brand that earns trust", detail: "Logo, colours, type and photo style that feel calm, clean and professional everywhere you appear." },
      { icon: MonitorSmartphone, title: "A clinic website that converts", detail: "Fast and clear on a phone, with treatment pages that answer first questions and make booking easy." },
      { icon: MapPin, title: "Show up on Google", detail: "A complete Google Business Profile with the right categories, treatments, photos and updates." },
      { icon: FileText, title: "Treatment pages that rank", detail: "A page for each treatment and area, with the titles, structure and links that help you appear in local searches." },
      { icon: ThumbsUp, title: "Reviews, plus optional booking tools", detail: "An easy way to ask happy patients for a review. Online booking and reminders can be added when you need them." },
    ],
    yourPart: ["One conversation about your clinic and your patients", "Approve the brand direction and the plan", "Review the site before launch, and tell me what to improve"],
    myPart: [
      "Design your brand: logo, colours, type and photo style",
      "Design and build your clinic website",
      "Set up and complete your Google Business Profile",
      "Write the structure for treatment and area pages",
      "Look after the site and your SEO after launch",
    ],
    proofTitle: "Websites already working for real businesses.",
    proofBody:
      "I designed and built the website for Palan IT Consultants, and SEO-first websites for two tax firms: clear service pages, fast on a phone and structured to be found. Your clinic's site is built the same way.",
    steps: [
      { title: "Free visibility audit", detail: "I look at your Google profile, website and brand the way a new patient would. You get a short written report, whether or not you hire me." },
      { title: "Fixed written quote", detail: "What your clinic needs, what each part does and one price. No surprises later." },
      { title: "Design and build", detail: "Brand first, then the website and Google profile, and you review each step before anything goes live." },
      { title: "Launch and look after it", detail: "Your site goes live, and I stay on to update it and keep improving how you show up in search." },
    ],
    faqs: [
      { question: "I already have a logo. Do I need a new brand?", answer: "Not always. If your logo works, I build on it with consistent colours, type and photo style. If it's holding you back, I'll say so in the audit and explain why." },
      { question: "What does SEO and AI search actually include?", answer: "A complete Google Business Profile, a page for each treatment and area you serve, the titles and structure Google and AI assistants like ChatGPT read, and a simple way to collect reviews." },
      { question: "Can you add online booking?", answer: "Yes, as an add-on. It can link to the booking software you already use, or send requests to your team to confirm." },
      { question: "Can you work with a clinic outside Pakistan?", answer: "Yes. I work remotely with clients worldwide. The audit, design reviews and handover all happen over video calls, with overlap hours agreed at the start." },
      { question: "How much does it cost?", answer: "It depends on what your clinic needs, so you get a fixed written quote after the free audit. There is no hourly billing." },
    ],
    closingTitle: "See how your clinic looks to new patients.",
    closingBody: "Free, no obligation. You keep the written audit, whether or not we work together.",
  },
  "home-services": {
    slug: "home-services",
    label: "Home services",
    eyebrow: "For roofing, HVAC, plumbing and electrical businesses",
    title: "Be the name they call first.",
    lead:
      "A homeowner with a problem searches nearby, looks at a few companies and calls the one that looks most reliable. I design your brand, build your website and set up your SEO for Google and AI search, so that company is yours.",
    rail: ["Brand design", "Website with service pages", "SEO, AI search and Google profile"],
    problemsTitle: "Why good trades get passed over.",
    problemsIntro:
      "Your work speaks for itself once you're on site. Before that, homeowners judge you on your listing, your website and your reviews.",
    problems: [
      { icon: SearchX, title: "Not showing up in your area", detail: "Homeowners search for your service in their town and see your competitors, not you." },
      { icon: EyeOff, title: "A brand that doesn't look established", detail: "A different look on your van, your website and your quotes makes a solid business look small." },
      { icon: ImageOff, title: "A website that doesn't show your work", detail: "No photos of real jobs, no clear service list and no easy way to ask for a quote." },
      { icon: Star, title: "Great work, few reviews", detail: "Customers are happy but never asked, so your Google profile looks thinner than the business really is." },
    ],
    systemTitle: "Everything a homeowner sees before they call.",
    systemIntro: "Designed and built together, so your brand, website and Google presence all say you're the reliable choice.",
    system: [
      { icon: Palette, title: "A brand that looks reliable", detail: "Logo, colours and type that work on your van, uniforms, quotes and website." },
      { icon: MonitorSmartphone, title: "A website that wins the call", detail: "Fast on a phone, with your services, real job photos and a simple quote request form." },
      { icon: MapPin, title: "Show up on Google", detail: "A complete Google Business Profile for the towns you cover, with services, photos and updates." },
      { icon: FileText, title: "Service and area pages that rank", detail: "A page for each service and area, with the titles, structure and links that help you appear in local searches." },
      { icon: BellRing, title: "Reviews, plus optional follow-up tools", detail: "An easy way to ask happy customers for a review. Quote follow-ups and missed-call texts can be added when you need them." },
    ],
    yourPart: ["One conversation about your business and the areas you cover", "Approve the brand direction and the plan", "Send a few job photos, and review the site before launch"],
    myPart: [
      "Design your brand: logo, colours and type for van, uniform and web",
      "Design and build your website and quote request form",
      "Set up and complete your Google Business Profile",
      "Write the structure for service and area pages",
      "Look after the site and your SEO after launch",
    ],
    proofTitle: "Websites already working for real businesses.",
    proofBody:
      "I designed and built the website for Palan IT Consultants, and SEO-first websites for two tax firms: clear service pages, fast on a phone and structured to be found. Your site is built the same way.",
    steps: [
      { title: "Free visibility audit", detail: "I look at your Google profile, website and brand the way a homeowner would. You get a short written report, whether or not you hire me." },
      { title: "Fixed written quote", detail: "What your business needs, what each part does and one price. No surprises later." },
      { title: "Design and build", detail: "Brand first, then the website and Google profile, and you review each step before anything goes live." },
      { title: "Launch and look after it", detail: "Your site goes live, and I stay on to update it and keep improving how you show up in search." },
    ],
    faqs: [
      { question: "I already have a logo. Do I need a new brand?", answer: "Not always. If your logo works, I build on it with consistent colours and type for your van, uniforms and website. If it's holding you back, I'll say so in the audit." },
      { question: "What does SEO and AI search actually include?", answer: "A complete Google Business Profile, a page for each service and area you cover, the titles and structure Google and AI assistants like ChatGPT read, and a simple way to collect reviews." },
      { question: "Do you run Google Ads?", answer: "No. I focus on how you show up in local search and how your website turns visits into calls. If you run ads, a better site makes every click worth more." },
      { question: "Can you work with a business in the US or UK?", answer: "Yes. I work remotely with clients worldwide. The audit, design reviews and handover happen over video calls, with overlap hours agreed at the start." },
      { question: "How much does it cost?", answer: "It depends on what your business needs, so you get a fixed written quote after the free audit. There is no hourly billing." },
    ],
    closingTitle: "See how your business looks to local customers.",
    closingBody: "Free, no obligation. You keep the written audit, whether or not we work together.",
  },
}
