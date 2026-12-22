import { INDUSTRIES } from "./industry-websites"
import type { LucideIcon } from "lucide-react"
import {
  BellRing, EyeOff, FileText, ImageOff, MapPin, MonitorSmartphone,
  Palette, SearchX, Star, ThumbsUp,
} from "lucide-react"

export interface NichePage {
  slug: "clinics" | "home-services" | "roofing-website-design" | "hvac-website-design" | "restaurant-website-design"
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
  { title: "Nothing to manage", detail: "I handle design and setup. You can choose ongoing help after launch." },
  { title: "You own it", detail: "Your website, your accounts, your data. Nothing locked to me." },
  { title: "One person", detail: "The person who answers your message is the one who built and fixes it." },
]

export const NICHE_PROMISES = SHARED_PROMISES

export const NICHES: Record<NichePage["slug"], NichePage> = {
  ...INDUSTRIES,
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
      "Offer optional website and SEO support after launch",
    ],
    proofTitle: "Websites already working for real businesses.",
    proofBody:
      "I built websites for two tax firms with clear service pages and a direct path from a mobile search to an enquiry. Your clinic's site is built the same way.",
    steps: [
      { title: "Free visibility audit", detail: "I look at your Google profile, website and brand the way a new patient would. You get a short written report, whether or not you hire me." },
      { title: "Fixed written quote", detail: "What your clinic needs, what each part does and one price. No surprises later." },
      { title: "Design and build", detail: "Brand first, then the website and Google profile, and you review each step before anything goes live." },
      { title: "Launch and hand over", detail: "We test calls and forms together. You can manage the site yourself or agree on monthly support." },
    ],
    faqs: [
      { question: "I already have a logo. Do I need a new brand?", answer: "Not always. If your logo works, I build on it with consistent colours, type and photo style. If it's holding you back, I'll say so in the audit and explain why." },
      { question: "How do you help patients find my clinic online?", answer: "I check that your clinic name, address, phone number and hours match your Google Business Profile. I organise treatment pages around patient questions, add booking links and mark up the information patients can read on the page. Search rankings and AI citations are never guaranteed." },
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
    eyebrow: "For roofing, HVAC, plumbing and electrical contractors",
    title: "Websites for home service contractors",
    lead:
      "I build contractor websites that make it easy to request a roof estimate or call for AC repair. I also help with local SEO, Google Business Profiles and enquiry tracking.",
    rail: ["Websites from $900 USD", "Up to five pages in 2–3 weeks", "Fixed written quote"],
    problemsTitle: "What does a homeowner need to do next?",
    problemsIntro:
      "A roof replacement takes research. An AC breakdown calls for a quick answer. Here’s how I’d design each visit around the job you want to book.",
    problems: [
      { icon: ImageOff, title: "Roofing website design", detail: "Separate leak repairs from replacements. Pair real job photos with the roof type, town and work completed, then offer an estimate request beside the project." },
      { icon: MonitorSmartphone, title: "HVAC website design", detail: "Show the service area, hours and a tap-to-call number first on repair pages. Give installation and maintenance customers a separate way to schedule a visit." },
      { icon: MapPin, title: "Local SEO for contractors", detail: "Match your service areas and hours across your site and Google listing. Use local projects to show which jobs your crew handles in each area." },
      { icon: BellRing, title: "Quote requests and follow-up", detail: "Ask for the job type, ZIP or postal code and contact details. Tell the homeowner when to expect a reply and route the request to the right person." },
    ],
    systemTitle: "From a local search to a booked job",
    systemIntro: "I review what customers see on Google, the page they land on and how requests reach your team. We agree on the parts you need before I quote.",
    system: [
      { icon: Palette, title: "Brand consistency", detail: "Use the same name, logo and colours on your van, quotes and website so referrals recognise your business." },
      { icon: MonitorSmartphone, title: "Mobile service pages", detail: "Explain the repair or installation, show examples and make the phone number easy to reach." },
      { icon: MapPin, title: "Google Business Profile", detail: "Check categories, service areas, hours and the link customers use to contact you." },
      { icon: FileText, title: "Useful local content", detail: "Build a page for an area when you have specific jobs, photos or service details to share there." },
      { icon: BellRing, title: "Enquiry tracking", detail: "Track phone link clicks and completed forms separately. Compare them with booked work to see which enquiries turn into jobs." },
    ],
    yourPart: ["One conversation about your business and the areas you cover", "Approve the brand direction and the plan", "Send a few job photos, and review the site before launch"],
    myPart: [
      "Design your brand: logo, colours and type for van, uniform and web",
      "Design and build your website and quote request form",
      "Set up and complete your Google Business Profile",
      "Write the structure for service and area pages",
      "Offer optional website and SEO support after launch",
    ],
    proofTitle: "How I structure a service website",
    proofBody:
      "For two tax firms, I connected individual service pages to email enquiry forms. The case study shows the layout I’d adapt for roofing estimates and HVAC service requests.",
    steps: [
      { title: "Free visibility audit", detail: "I look at your Google profile, website and brand the way a homeowner would. You get a short written report, whether or not you hire me." },
      { title: "Fixed written quote", detail: "What your business needs, what each part does and one price. No surprises later." },
      { title: "Design and build", detail: "Brand first, then the website and Google profile, and you review each step before anything goes live." },
      { title: "Launch and hand over", detail: "We test calls and forms together. You can manage the site yourself or agree on monthly support." },
    ],
    faqs: [
      { question: "How much does a roofing or HVAC website cost?", answer: "My business website package is $900–$1,500 USD for up to five pages, an enquiry form, phone links, basic search setup and tracking. Allow 2–3 weeks. A website with local service pages, Google profile work, booking and automated follow-up is $2,500–$4,500 and typically takes 4–6 weeks." },
      { question: "Which five pages would you start with for a roofing company?", answer: "For a roofer focused on residential work, I’d start with a homepage, roof repair, roof replacement, a local project gallery and a request-an-estimate page. I’d use actual photos and describe the work your crew completed." },
      { question: "Can my HVAC website handle emergency repairs and planned installations?", answer: "Yes. I’d give urgent repair calls a prominent phone number and your actual dispatch hours. Installation customers can use a separate form for the property, equipment and preferred timing. Any connection to existing scheduling software depends on the tools you use." },
      { question: "Why does my roofing website get visitors but few estimate requests?", answer: "Check which pages people land on and try requesting an estimate on your phone. A homeowner with a leak should see your service area, a repair example and a clear way to call or ask for a visit. Compare form starts with completed requests to see where people stop." },
      { question: "What should an HVAC emergency repair page show first?", answer: "Put the phone number, dispatch hours and areas you cover near the top. Explain what happens after hours and when someone will call back. Only advertise 24-hour service if your team provides it." },
      { question: "Do I need a page for every town I serve?", answer: "No. Start with a clear service area and your main services. Add a town page when you can answer a local question or show relevant work there. Changing the town name on identical pages adds little for a homeowner." },
      { question: "Can you improve my existing contractor website?", answer: "Yes. The free audit looks at your Google presence and the steps it takes to call or request a quote on mobile. I’ll send three priorities in writing so you can decide whether a small fix is enough." },
      { question: "Can you work with US contractors remotely?", answer: "Yes. I work from Pakistan and agree on meeting times with you. You provide service details, job photos and the areas you cover. I handle the agreed design, build and handover." },
    ],
    closingTitle: "See how your business looks to local customers.",
    closingBody: "Free, no obligation. You keep the written audit, whether or not we work together.",
  },
}
