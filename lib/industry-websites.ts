import { BellRing, CalendarDays, Camera, Clock, FileText, MapPin, MenuSquare, MonitorSmartphone, Phone, Search, Wrench } from "lucide-react"
import type { NichePage } from "./niches"
import { PROJECT_OFFERS } from "./offers"

const website = PROJECT_OFFERS[0]
const rail = [`${website.price} USD`, `Up to five pages in ${website.time}`, "30 days of fixes"]
const steps = [
  { title: "Free visibility audit", detail: "I follow a customer’s route from Google to your website and send three priorities in writing." },
  { title: "Scope and price", detail: "We agree on the pages, content and any outside tools. I send a fixed quote before work begins." },
  { title: "Mobile review", detail: "You try the site on your phone while I check links, forms and tracking." },
  { title: "Launch and handover", detail: "I hand over your accounts and show you how to maintain the site. You get 30 days of fixes for the agreed features." },
]
const cost = `My business website package costs ${website.price} USD for up to five pages. It includes an enquiry form, phone links, basic search setup and enquiry tracking. Allow ${website.time} for the build.`
const tradeProof = "I built service pages and email enquiry forms for two tax firms."
const common = { rail, steps, closingBody: "Get three priorities in writing. The audit is free and requires no call." }

export const INDUSTRIES = {
  "roofing-website-design": {
    ...common,
    slug: "roofing-website-design",
    label: "Roofing website design",
    eyebrow: "For residential roofing contractors",
    title: "Roofing website design",
    lead: "I build roofing websites that help homeowners compare repair and replacement work, see jobs near them and request an estimate from your crew.",
    problemsTitle: "What would you show a neighbour who needs a new roof?",
    problemsIntro: "Start with the questions you hear on the first call. Each one gives a homeowner a reason to keep reading.",
    problems: [
      { icon: Wrench, title: "Do you handle small leaks?", detail: "Give repairs their own page. Explain the problems you inspect, the jobs you take and how to arrange a visit." },
      { icon: Camera, title: "Have you worked on a roof like mine?", detail: "Pair before and after photos with the roof material, the problem and the work your crew completed." },
      { icon: MapPin, title: "Do you cover my town?", detail: "List the towns you serve beside the estimate button. Include a local project where you have permission to share it." },
      { icon: CalendarDays, title: "When will someone visit?", detail: "Explain who calls back, how inspections work and when the homeowner can expect a written estimate." },
    ],
    systemTitle: "From a project photo to an estimate request",
    systemIntro: "For a five-page site I’d start with a homepage, repairs, replacements, a project gallery and an estimate form.",
    system: [
      { icon: Search, title: "Local search", detail: "Match your business name, phone and coverage to the details customers see on Google." },
      { icon: FileText, title: "Replacement options", detail: "Describe the materials you install and what your quotes cover, including removal and cleanup where applicable." },
      { icon: Camera, title: "Job gallery", detail: "Link a finished roof to the relevant service and let visitors request similar work." },
      { icon: MonitorSmartphone, title: "Short mobile form", detail: "Ask for the job type, postal code and a way to reach the homeowner. Leave detailed measurements for the inspection." },
      { icon: BellRing, title: "Office handoff", detail: "Email the request to your estimator and record a completed enquiry separately from a phone tap." },
    ],
    yourPart: ["Confirm the jobs and areas you cover", "Share approved project photos and warranty wording", "Choose who receives estimate requests"],
    myPart: ["Organise repairs and replacements into separate pages", "Write project captions from your job notes", "Build and test the estimate form on mobile"],
    proofTitle: "How a service enquiry reaches the right inbox",
    proofBody: `${tradeProof} For a roofing business I’d adapt that structure so the estimator sees the job type and location with each request.`,
    faqs: [
      { question: "How much does a roofing website cost?", answer: `${cost} A roof measurement tool or an instant estimate calculator needs a separate quote.` },
      { question: "Can homeowners request an estimate without knowing their roof size?", answer: "Yes. Ask what they need, where the property is and how to contact them. Your crew can confirm dimensions and access during the site visit." },
      { question: "Should roof repair and replacement have separate pages?", answer: "Yes, if you offer both. A repair page can explain the inspection process and availability. A replacement page can show materials, completed projects and what the quote includes." },
      { question: "How can a roofer show local work without sharing a customer’s address?", answer: "Use approved photos and name the town or general area. Remove location metadata and crop out house numbers, people and licence plates before publishing." },
      { question: "Can I keep my domain when redesigning my roofing website?", answer: "Yes, if you control the domain. I review the existing service URLs, keep useful paths and map redirects for pages that move." },
    ],
    closingTitle: "Can a homeowner request an estimate on your site?",
  },
  "hvac-website-design": {
    ...common,
    slug: "hvac-website-design",
    label: "HVAC website design",
    eyebrow: "For heating and cooling contractors",
    title: "HVAC website design",
    lead: "I build HVAC websites with a direct call option for urgent repairs and separate requests for installations, tune-ups and maintenance plans.",
    problemsTitle: "A broken AC and a planned upgrade need different answers",
    problemsIntro: "Someone with no cooling needs to reach dispatch quickly. A homeowner replacing a system may spend days comparing options.",
    problems: [
      { icon: Phone, title: "No cooling today", detail: "Show your repair number, dispatch hours and service area before asking anyone to fill out a form." },
      { icon: Clock, title: "After-hours calls", detail: "Explain whether calls reach a technician, an answering service or voicemail and when callers can expect a response." },
      { icon: Wrench, title: "A new installation", detail: "Explain how you assess the property, what affects the quote and how to request a consultation." },
      { icon: CalendarDays, title: "Routine maintenance", detail: "List what a tune-up covers, how often you offer visits and how customers can ask about a plan." },
    ],
    systemTitle: "Plan the site around your dispatch desk",
    systemIntro: "A five-page build can cover your homepage, emergency repairs, installations, maintenance and service requests.",
    system: [
      { icon: MapPin, title: "Coverage", detail: "List the neighbourhoods your technicians reach and flag any limits on out-of-hours travel." },
      { icon: Phone, title: "Repair calls", detail: "Put a tap-to-call link beside your hours on every repair page." },
      { icon: FileText, title: "Equipment details", detail: "Let customers choose heating, cooling or another system and describe the issue in their own words." },
      { icon: CalendarDays, title: "Visit requests", detail: "Collect a preferred time and explain that your office will confirm the appointment." },
      { icon: BellRing, title: "Enquiry tracking", detail: "Count repair number taps separately from submitted installation requests. Compare those with your dispatch records." },
    ],
    yourPart: ["Confirm seasonal hours and dispatch coverage", "List equipment types and maintenance plans", "Show me your current booking process"],
    myPart: ["Separate urgent calls from planned work", "Build the service request form and phone links", "Test the customer journey during and after office hours"],
    proofTitle: "A service form your office can act on",
    proofBody: `${tradeProof} For HVAC I’d use the same approach for planned visits and give urgent callers a direct route to dispatch.`,
    faqs: [
      { question: "How much does an HVAC website cost?", answer: `${cost} Live dispatch or scheduling integrations are quoted separately.` },
      { question: "Can my HVAC site connect to my existing scheduling software?", answer: "If your provider offers a public booking link, I can use it on your service pages. For live availability or job creation I first check the provider’s integration options and your account plan." },
      { question: "Should I offer online booking for emergency AC repairs?", answer: "Only if your schedule reflects actual technician availability. Otherwise, show a staffed phone number for urgent repairs and use appointment requests for routine visits." },
      { question: "Can I promote air conditioning in summer and heating in winter?", answer: "Yes. Keep both service URLs available year-round and change which service appears first on the homepage as demand shifts." },
      { question: "How do I know which HVAC calls became jobs?", answer: "A phone tap shows intent. To count booked jobs, match calls and forms against your dispatch records. Call tracking software can help identify the source of answered calls and may have separate fees." },
    ],
    closingTitle: "How quickly can a caller reach dispatch?",
  },
  "restaurant-website-design": {
    ...common,
    slug: "restaurant-website-design",
    label: "Restaurant website design",
    eyebrow: "For restaurants, cafés and takeaways",
    title: "Restaurant website design",
    lead: "I build mobile restaurant websites where guests can read the menu, check kitchen hours, reserve a table or order through your existing provider.",
    problemsTitle: "What does a guest need before dinner?",
    problemsIntro: "Try planning tonight’s visit from a phone. A guest should be able to answer these questions before calling the restaurant.",
    problems: [
      { icon: MenuSquare, title: "What’s on the menu?", detail: "Put dishes, prices and descriptions on the page so guests can read them without zooming into a photo." },
      { icon: Clock, title: "Is the kitchen still open?", detail: "Show last orders alongside opening times and explain any breaks between lunch and dinner." },
      { icon: CalendarDays, title: "Can we get a table for six?", detail: "Link to your reservation provider and explain how to enquire about larger parties." },
      { icon: MapPin, title: "Where do I collect my order?", detail: "Show the right branch, pickup entrance and directions beside your ordering link." },
    ],
    systemTitle: "One menu, three ways to visit",
    systemIntro: "A five-page site can cover your homepage, menu, reservations, takeaway and location. We pick the most prominent action based on how you serve guests.",
    system: [
      { icon: MenuSquare, title: "Readable menus", detail: "Organise dishes by course and keep prices in text. Publish dietary details your kitchen has confirmed." },
      { icon: CalendarDays, title: "Table reservations", detail: "Open the booking tool guests already use or collect an enquiry for your host to confirm." },
      { icon: MonitorSmartphone, title: "Pickup and delivery", detail: "Separate collection from delivery so customers reach the correct ordering screen." },
      { icon: MapPin, title: "Local discovery", detail: "Give each location accurate hours, a phone number and a map link guests can open on the way." },
      { icon: Search, title: "Guest actions", detail: "Track menu views, direction clicks and reservation links. Use provider reports to check completed bookings." },
    ],
    yourPart: ["Share your current menu and approved food photos", "Confirm hours, locations and last orders", "Send reservation and ordering links"],
    myPart: ["Build a mobile menu with readable prices", "Connect the right booking and ordering links", "Test directions, phone links and guest enquiries"],
    proofTitle: "What happens after an order reaches the kitchen?",
    proofBody: "My restaurant POS project covers staff orders and kitchen tickets. It shows the operational side of a restaurant. A guest-facing website can work with your current tools independently.",
    faqs: [
      { question: "How much does a restaurant website cost?", answer: `${cost} A custom checkout, POS integration or editable menu dashboard needs a separate quote.` },
      { question: "Can I keep my current reservation system?", answer: "Yes. I can link to your existing booking page. If the provider offers a compatible widget, we can also review an embedded calendar." },
      { question: "Should my restaurant menu be a PDF?", answer: "Use a web page as the main menu so guests can read dish names and prices on a phone. Keep a downloadable PDF for printing if you need one." },
      { question: "Can my team update prices and daily specials?", answer: "Yes, if we include an editable menu or connect a compatible menu provider. I check where your staff already update prices before quoting that work." },
      { question: "Do I need a new POS to accept online orders?", answer: "No. If your ordering provider already takes online orders, the website can link directly to it. Sending tickets automatically to your kitchen depends on the provider and POS integration." },
    ],
    closingTitle: "Can a guest find tonight’s menu in one tap?",
  },
} satisfies Partial<Record<NichePage["slug"], NichePage>>
