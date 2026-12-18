/** Fixed-price restaurant system packages, shown on /restaurants and summarised in /llms.txt. */
export const RESTAURANT_PACKAGES = [
  {
    name: "Kitchen Flow",
    price: 1490,
    timing: "Live in 3–4 weeks",
    description: "For cafés and takeaways that need orders to reach the kitchen without mistakes.",
    features: [
      "Menu manager: change an item or price once, everywhere",
      "Order-taking screen for tablet or laptop",
      "Live kitchen display: chefs mark items ready",
      "Daily sales summary",
      "Staff logins for front of house and kitchen",
      "Setup and a training call for your team",
      "30 days of fixes after launch",
    ],
  },
  {
    name: "Full Service",
    price: 2990,
    timing: "Live in 5–6 weeks",
    featured: true,
    description: "For sit-down restaurants that want the whole service in one system.",
    features: [
      "Everything in Kitchen Flow",
      "Floor plan with live table status: free, seated, billed",
      "Billing from the table order",
      "Revenue dashboard: best sellers, peak hours, average ticket",
      "Exports ready for your accountant",
      "Owner, manager, server and kitchen roles",
      "60 days of fixes after launch",
    ],
  },
  {
    name: "Multi-Branch",
    price: 5900,
    from: true,
    timing: "8–12 weeks",
    description: "For groups running more than one location or brand from one kitchen.",
    features: [
      "Everything in Full Service",
      "One central menu with branch-level prices",
      "Reporting per branch and for the whole group",
      "Integrations scoped with you: online ordering, delivery, accounting",
      "Priority support during rollout",
      "90 days of fixes after launch",
    ],
  },
] as const
