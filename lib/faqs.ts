// lib/faqs.ts
// The FAQ copy is shared by the visible /services page and its FAQPage schema,
// so the structured data can never drift from what a visitor is shown.

export const SERVICE_FAQS = [
  {
    question: "What will it cost?",
    answer:
      "The five-page website package starts at $900. If you only need one tool, standalone dashboards start at $900, booking systems at $1,200 and product MVPs at $2,500. After a free call you get a fixed quote, so the price is agreed before any work starts. Anything new you add later is quoted first.",
  },
  {
    question: "How soon can it go live?",
    answer:
      "Allow 2–3 weeks for the business website, 4–6 weeks for the customer acquisition system and 8–14 weeks or more for connected operations software. Your quote includes the timeline, and you see working progress along the way, not only at the end.",
  },
  {
    question: "Can you work with the tools I already use?",
    answer:
      "Yes, where they support the connection you need. I check your existing site, calendar or CRM first. If a small change solves the problem, I’ll quote that separately.",
  },
  {
    question: "What if the scope changes?",
    answer:
      "We agree on what each milestone includes, how you’ll review it and when payment is due. If you ask for something extra, I’ll explain its cost and effect on the timeline before you decide.",
  },
  {
    question: "What do I own and what costs extra?",
    answer:
      "We list the files, account access and documentation you’ll receive in the agreement. After final payment I hand those over. Hosting, third-party subscriptions and any ongoing work are listed separately.",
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
