// lib/projects.ts
// Central data source for all project pages

export type ProjectCategory = "Full Stack" | "Frontend" | "SaaS" | "Client Work"

export interface Project {
  slug: string
  index: string
  title: string
  tagline: string
  year: string
  role: string
  categories: ProjectCategory[]
  stack: string[]
  // Work page: the business problem in plain words, and what changed. No tech stack here.
  sector: string
  challenge: string
  solution: string
  // Case Study
  problem: string
  problemPoints: string[]
  approach: string
  approachPoints: { title: string; desc: string }[]
  outcome: string
  nextStep: { label: string; href: string }
  // Measured results confirmed by the client, e.g. { value: "0", label: "missed kitchen orders in the first month" }.
  // Leave unset until a client supplies the number; nothing is estimated.
  results?: { value: string; label: string }[]
  // Visuals
  heroBg: string          // gradient or color for hero
  accentColor: string     // per-project accent override
  mockupColor: string     // bg color for screenshot placeholders
  coverImage: string      // card cover — /public/projects/{slug}/cover.png
  mockupImage?: string    // the same work shown on devices, for showcase cards
  screenshots: {
    src: string           // /public/images/projects/{slug}/screen-1.png …
    alt: string
    caption: string
    scrollAspect?: string
    span?: boolean        // true = full-width (16/9), false = half-width (4/3)
    // A finished device mockup of this screen (e.g. /images/projects/{slug}/mockup-1.webp).
    // When set it is shown as is; otherwise the page draws a laptop or browser frame around src.
    mockup?: string
    mockupAspect?: string // CSS aspect-ratio for a mockup that is not 3:2, e.g. "2 / 3" for portrait
  }[]
}

export const PROJECTS: Project[] = [
  {
    slug: "ecommerce-platform",
    index: "01",
    title: "E-Commerce Platform + CMS",
    tagline: "Full retail engine with custom content management",
    year: "2025",
    role: "Solo Full Stack Developer",
    categories: ["Full Stack", "Client Work"],
    stack: ["React", "Node.js", "MongoDB", "Redux", "Express", "Cloudinary", "Stripe", "JWT"],
    sector: "Retail",
    challenge: "Orders came in through WhatsApp while stock counts lived in spreadsheets.",
    solution: "A storefront and back office share the same product, stock and order records.",
    problem: "Taking an order meant matching a customer’s message to a product variant, then checking a separate stock sheet. The team needed to follow the same item from listing to sale.",
    problemPoints: [
      "Which variant did the customer choose?",
      "Is that item still in stock?",
      "Which order belongs to the payment?",
      "Which products sold over a given period?",
    ],
    approach: "I used the product variant as the link between the shop and the back office. That lets staff follow an item through checkout, stock updates and sales reports.",
    approachPoints: [
      { title: "List a product", desc: "Staff can upload products in bulk and give each variant its own stock code." },
      { title: "Connect checkout", desc: "Stripe payment events feed into the corresponding order." },
      { title: "Update stock", desc: "Recording an order updates the stock level shown in the inventory view." },
      { title: "Review sales", desc: "Staff can filter by product, category or date and export the report as a CSV file." },
    ],
    outcome: "A shop manager can check a variant’s remaining stock and review sales for that product without switching between the shop and a separate reporting tool.",
    nextStep: { label: "Discuss my online store", href: "/book" },
    heroBg: "linear-gradient(135deg, #0D1520 0%, #0A1628 50%, #061018 100%)",
    accentColor: "#00D9A6",
    mockupColor: "#111827",
    coverImage: "/images/projects/ecommerce-platform/cover.png",
    mockupImage: "/images/mockups/ecommerce-platform.webp",
    screenshots: [
      { src: "/images/projects/ecommerce-platform/screen-1.png", alt: "Dashboard overview", caption: "The dashboard groups order and sales totals above a chart of activity.", span: true, mockup: "/images/projects/ecommerce-platform/mockup-1.webp" },
      { src: "/images/projects/ecommerce-platform/screen-2.png", alt: "Product inventory", caption: "Each row puts a product’s stock level beside its price and editing controls.", span: false, mockup: "/images/projects/ecommerce-platform/mockup-2.webp" },
      { src: "/images/projects/ecommerce-platform/screen-3.png", alt: "Retail storefront", caption: "Shoppers can start with a category or browse the featured products.", span: false, mockup: "/images/projects/ecommerce-platform/mockup-3.webp" },
      { src: "/images/projects/ecommerce-platform/screen-4.png", alt: "Product browsing", caption: "Category filters sit alongside the catalogue so shoppers can narrow the selection.", span: false, mockup: "/images/projects/ecommerce-platform/mockup-4.webp" },
    ],
  },
  {
    slug: "school-management",
    index: "02",
    title: "School Management System",
    tagline: "Multi-portal platform — students, teachers, parents, admin",
    year: "2026",
    role: "Solo Full Stack Developer",
    categories: ["Full Stack", "SaaS", "Client Work"],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "WebSocket", "Redis", "BullMQ", "JWT"],
    sector: "Education",
    challenge: "Attendance, grades and fees were recorded on paper and shared by phone.",
    solution: "Four portals give teachers, families, students and administrators different views of shared records.",
    problem: "Teachers marked attendance on paper, staff wrote fee receipts by hand and families relied on phone calls for updates. Each group needed access to a different part of the same record.",
    problemPoints: [
      "How does a teacher record an absence?",
      "How can a parent check a grade?",
      "Where can staff review overdue fees?",
      "What should each person be allowed to see?",
    ],
    approach: "I started with who enters each record and who needs to read it. The portals use the same underlying data, with access determined by the person’s role.",
    approachPoints: [
      { title: "Take attendance", desc: "Teachers mark a class register on a phone. An absence can trigger a notification to the parent." },
      { title: "Share grades", desc: "Teachers enter marks that families can review in their portal. Term reports can be exported as PDFs." },
      { title: "Track fees", desc: "Administrators manage fee schedules, due dates and overdue alerts." },
      { title: "Separate access", desc: "The sign-in system opens the appropriate student, teacher, parent or administrator view." },
    ],
    outcome: "A teacher can enter a grade once. A parent can then check that grade in the family portal, while the accounts team handles fee deadlines in its own view.",
    nextStep: { label: "Discuss a school portal", href: "/book" },
    heroBg: "linear-gradient(135deg, #0A0E1A 0%, #0E1628 50%, #080C18 100%)",
    accentColor: "#00D9A6",
    mockupColor: "#1C2333",
    coverImage: "/images/projects/school-management/cover.png",
    mockupImage: "/images/mockups/school-management.webp",
    screenshots: [
      { src: "/images/projects/school-management/screen-1.png", alt: "Admin dashboard", caption: "The administrator can review school totals and recent activity together.", span: true, mockup: "/images/projects/school-management/mockup-1.webp" },
      { src: "/images/projects/school-management/screen-2.png", alt: "Teacher portal — student overview", caption: "A teacher can search the class list and open an individual student’s details.", span: false, mockup: "/images/projects/school-management/mockup-2.webp" },
      { src: "/images/projects/school-management/screen-4.png", alt: "Student portal", caption: "The student view brings attendance, academic progress and announcements together.", span: false, mockup: "/images/projects/school-management/mockup-3.webp" },
    ],
  },
  {
    slug: "restaurant-pos",
    index: "03",
    title: "Restaurant POS + CMS",
    tagline: "Full point-of-sale with kitchen flow and revenue analytics",
    year: "2026",
    role: "Solo Full Stack Developer",
    categories: ["Full Stack", "Client Work"],
    stack: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS", "WebSocket", "Mongoose", "JWT"],
    sector: "Hospitality",
    challenge: "The floor and kitchen used separate tools to follow the same order.",
    solution: "The till, kitchen display and sales dashboard follow the same table order.",
    problem: "A server needs to know what the kitchen is preparing. The kitchen needs the items for each table. At closing time the owner needs a record of what sold.",
    problemPoints: [
      "Which dishes belong to each table?",
      "What is ready for the server to collect?",
      "Where should staff change a menu item?",
      "Which items sold during the shift?",
    ],
    approach: "I connected the menu, till and kitchen display around a shared order. A server and a cook see different details, but each works from the same ticket.",
    approachPoints: [
      { title: "Take the order", desc: "The server selects a table and adds dishes from the shared menu." },
      { title: "Send the ticket", desc: "The kitchen display receives the order. A cook can mark items ready for the floor team." },
      { title: "Follow the table", desc: "The floor plan distinguishes available, occupied and billed tables." },
      { title: "Review service", desc: "The owner can check sales by period, best-selling dishes, peak hours and average ticket size." },
    ],
    outcome: "An order starts at the till, appears on the kitchen screen and carries a status back to the floor. The owner can review the day’s sales in the same system.",
    nextStep: { label: "Compare restaurant packages", href: "/restaurants" },
    heroBg: "linear-gradient(135deg, #100A0A 0%, #1A0E0E 50%, #0D0808 100%)",
    accentColor: "#00D9A6",
    mockupColor: "#1C1010",
    coverImage: "/images/projects/restaurant-pos/cover.png",
    mockupImage: "/images/mockups/restaurant-pos.webp",
    screenshots: [
      { src: "/images/projects/restaurant-pos/screen-1.png", alt: "POS order view", caption: "The cashier can add a dish from the menu and check the current order alongside it.", span: true, mockup: "/images/projects/restaurant-pos/mockup-1.webp" },
      { src: "/images/projects/restaurant-pos/screen-2.png", alt: "Restaurant menu", caption: "The customer menu groups dishes by category and shows prices beside each item.", span: false, mockup: "/images/projects/restaurant-pos/mockup-2.webp", mockupAspect: "2 / 3" },
      { src: "/images/projects/restaurant-pos/screen-4.png", alt: "Revenue dashboard", caption: "The owner can check daily totals, order activity and menu shortcuts in one view.", span: false, mockup: "/images/projects/restaurant-pos/mockup-3.webp" },
    ],
  },
  {
    slug: "donation-dashboard",
    index: "04",
    title: "Donation Manager + WhatsApp Bot",
    tagline: "Campaign dashboard with official WhatsApp Business API",
    year: "2026",
    role: "Solo Full Stack Developer",
    categories: ["Full Stack", "SaaS", "Client Work"],
    stack: ["React", "Node.js", "MongoDB", "Meta API", "BullMQ", "Redis", "Mongoose", "JWT"],
    sector: "Non-profit",
    challenge: "Donor records lived in spreadsheets and campaigns ran through personal WhatsApp accounts.",
    solution: "Donor history, campaign messages and acknowledgements share one dashboard.",
    problem: "A donation and the messages about it were managed in different places. The organisation needed a way to connect each contribution to the donor and follow up from a business account.",
    problemPoints: [
      "Is this donor already on file?",
      "Which campaign does the donation support?",
      "Which message templates are approved?",
      "How should the team send an acknowledgement?",
    ],
    approach: "I linked donation records to donor profiles and connected the dashboard to the WhatsApp Business API. Staff can prepare a message while the system handles delivery through a queue.",
    approachPoints: [
      { title: "Find the donor", desc: "Staff can look up a donor, check donation history and review earlier communications." },
      { title: "Record the gift", desc: "The entry form captures the amount, purpose and payment method." },
      { title: "Choose a template", desc: "The team can submit templates for approval and see which are available for a campaign." },
      { title: "Queue the message", desc: "A recorded donation can trigger an acknowledgement. The queue controls how quickly messages are dispatched." },
    ],
    outcome: "Staff can look up a returning donor, record a contribution and queue a WhatsApp confirmation from the same workflow. The donor profile keeps the history available for later campaigns.",
    nextStep: { label: "Discuss a messaging workflow", href: "/services/ai-automation" },
    heroBg: "linear-gradient(135deg, #0A0E1A 0%, #0A1018 50%, #060C14 100%)",
    accentColor: "#00D9A6",
    mockupColor: "#1A2030",
    coverImage: "/images/mockups/donation-dashboard.webp",
    mockupImage: "/images/mockups/donation-dashboard.webp",
    screenshots: [
      { src: "/images/projects/donation-dashboard/screen-4.png", alt: "Donation entry and WhatsApp confirmation", caption: "The form starts with a donor lookup and ends with a choice of WhatsApp confirmation template.", span: true },
    ],
  },
  {
    slug: "tax-websites",
    index: "05",
    title: "Tax Firm Websites",
    tagline: "Service pages and enquiry forms for two tax firms",
    year: "2025",
    role: "Frontend Developer",
    categories: ["Frontend", "Client Work"],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript", "Vercel", "Resend"],
    sector: "Professional services",
    challenge: "Visitors had to find the right tax service and work out how to contact the firm.",
    solution: "Two responsive websites guide visitors from a service description to an enquiry form.",
    problem: "Both firms needed to explain their services to visitors who might arrive on a phone and land directly on a service page. Each page had to make sense on its own.",
    problemPoints: [
      "Which service fits my situation?",
      "Who will handle my enquiry?",
      "Where can I check the firm’s credentials?",
      "How do I get in touch from my phone?",
    ],
    approach: "I organised both sites around the questions a prospective client asks before making contact. Service descriptions, firm information and the next step work together on smaller screens.",
    approachPoints: [
      { title: "Find a service", desc: "Dedicated service pages have descriptive titles and metadata so each page can stand on its own." },
      { title: "Check the firm", desc: "The layouts place credentials and information about the team alongside service details." },
      { title: "Read on mobile", desc: "Responsive layouts adapt navigation, images and service content for smaller screens." },
      { title: "Send an enquiry", desc: "The enquiry forms send an email notification to the firm when a visitor submits their details." },
    ],
    outcome: "A visitor who opens a service page can check what the firm offers and send an enquiry from there. Both sites use this structure. The screens here show Tax Praxis.",
    nextStep: { label: "Plan my business website", href: "/contact?offer=website" },
    heroBg: "linear-gradient(135deg, #0A0C14 0%, #0E1020 50%, #080A12 100%)",
    accentColor: "#00D9A6",
    mockupColor: "#12151F",
    coverImage: "/images/projects/tax-websites/cover.png",
    mockupImage: "/images/mockups/tax-websites.webp",
    screenshots: [
      { src: "/images/projects/tax-websites/screen-2.png", alt: "Firm vision and approach", scrollAspect: "1920 / 6782", caption: "The firm’s approach, team imagery and contact options appear in a single scrolling page.", span: true, mockup: "/images/projects/tax-websites/mockup-1.webp", mockupAspect: "16 / 9" },
    ],
  },
]

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}

export function getAdjacentProjects(slug: string): { prev: Project | null; next: Project | null } {
  const idx = PROJECTS.findIndex((p) => p.slug === slug)
  return {
    prev: idx > 0 ? PROJECTS[idx - 1] : null,
    next: idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : null,
  }
}
