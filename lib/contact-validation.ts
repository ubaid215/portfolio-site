export interface ContactInquiry {
  name: string
  email: string
  projectType: string
  budget: string
  message: string
}

export type ContactValidation =
  | { ok: true; data: ContactInquiry }
  | { ok: false; error: string }

export function validateContactPayload(value: unknown): ContactValidation {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { ok: false, error: "Enter your contact details and project description." }
  }

  const input = value as Record<string, unknown>
  return input.intent === "audit" ? validateAudit(input) : validateInquiry(input)
}

function validateInquiry(input: Record<string, unknown>): ContactValidation {
  const fields = ["name", "email", "projectType", "message"] as const
  for (const field of fields) {
    if (typeof input[field] !== "string" || !input[field].trim()) {
      return { ok: false, error: "Complete all required fields before sending." }
    }
  }

  const name = (input.name as string).trim()
  const email = (input.email as string).trim()
  const projectType = (input.projectType as string).trim()
  const message = (input.message as string).trim()
  const budget = typeof input.budget === "string" ? input.budget.trim() : ""

  if (name.length > 120 || email.length > 254 || projectType.length > 120 || budget.length > 80 || message.length > 5000) {
    return { ok: false, error: "Shorten your message or contact details and try again." }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Enter a valid email address so I can reply." }
  }
  if (/[\r\n\u0000]/.test(name + projectType + budget)) {
    return { ok: false, error: "Use a single line for your name, service, and budget." }
  }

  return { ok: true, data: { name, email, projectType, budget, message } }
}

export const AUDIT_TYPE = "Free visibility audit"

function validateAudit(input: Record<string, unknown>): ContactValidation {
  const field = (key: string) => typeof input[key] === "string" ? input[key].trim() : ""
  const challenge = field("challenge")
  let business: string
  if (input.noLink === true) {
    const name = field("business")
    const location = field("location")
    if (!name || !location || name.length > 160 || location.length > 160 || /[\r\n]/.test(name + location)) {
      return { ok: false, error: "Enter your business name and the town or area you serve." }
    }
    business = "Business: " + name + "\nLocation: " + location
  } else {
    const link = field("link")
    const invalid = { ok: false as const, error: "Enter a website or Google Maps link, or choose the option without a link." }
    if (link.length > 2048 || /[\s\\]/.test(link)) return invalid
    let url: URL
    try {
      url = new URL(/^[a-z][\w+.-]*:/i.test(link) ? link : "https://" + link)
    } catch {
      return invalid
    }
    if (!["http:", "https:"].includes(url.protocol) || !/^[^.]+(?:\.[^.]+)+$/.test(url.hostname) ||
        url.username || url.password) return invalid
    business = "Website or listing: " + url.href
  }
  if (challenge.length > 500) return { ok: false, error: "Keep your main challenge to 500 characters or fewer." }
  return validateInquiry({
    name: input.name, email: input.email, projectType: AUDIT_TYPE,
    message: business + (challenge ? "\nMain challenge: " + challenge : ""),
  })
}
