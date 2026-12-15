// lib/faqs.ts
// The FAQ copy is shared by the visible /services page and its FAQPage schema,
// so the structured data can never drift from what a visitor is shown.

export const SERVICE_FAQS = [
  {
    question: "What will it cost?",
    answer:
      "Websites and dashboards start from $900, booking systems from $1,200 and product MVPs from $2,500. After a free call you get a fixed quote, so the price is agreed before any work starts. Anything new you add later is quoted first.",
  },
  {
    question: "How soon can it go live?",
    answer:
      "Most websites go live in 2 to 5 weeks. Business systems take 3 to 8, software products 6 to 14. Your quote includes the timeline, and you see working progress along the way, not only at the end.",
  },
  {
    question: "Will customers find me on Google?",
    answer:
      "Every site is built to be found: fast pages, clear structure and the details Google and AI tools read. No honest developer can promise rankings, but you start on solid ground instead of paying to fix problems later.",
  },
  {
    question: "What do I need to get started?",
    answer:
      "Just the goal. More enquiries, fewer missed bookings, less admin. I turn it into a clear first version, so you never pay for features you don't need yet.",
  },
  {
    question: "Will I deal with you directly?",
    answer:
      "Yes, from the first call to launch. The person who plans your project designs and builds it too, so nothing gets lost between a salesperson and a developer.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You get a handover and simple documentation, and ownership is agreed in writing before work begins. If you want ongoing help with updates, SEO or new features, we agree a plan around clear priorities.",
  },
] as const
