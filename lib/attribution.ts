const storageKey = "ubaiddev.visit.v1"

function label(value: unknown) {
  return typeof value === "string" && /^[a-z0-9_.-]{1,80}$/i.test(value) ? value : ""
}

export function cleanVisit(input: unknown) {
  const data = (input ?? {}) as Record<string, unknown>
  const path = data.landing_path
  return {
    lead_source: label(data.lead_source),
    lead_medium: label(data.lead_medium),
    lead_campaign: label(data.lead_campaign),
    lead_content: label(data.lead_content),
    landing_path: typeof path === "string" && /^\/[a-z0-9/_-]{0,119}$/i.test(path) ? path : "",
  }
}

export function visitFrom(url: URL, referrer: string) {
  const params = url.searchParams
  let host = ""
  try {
    const ref = new URL(referrer)
    if (ref.hostname !== url.hostname) host = ref.hostname.replace(/^www\./, "")
  } catch { /* No usable referrer */ }
  const source = label(params.get("utm_source"))
  return cleanVisit({
    lead_source: source || host || "direct",
    lead_medium: label(params.get("utm_medium")) || (source ? "unknown" : host ? "referral" : "none"),
    lead_campaign: params.get("utm_campaign"),
    lead_content: params.get("utm_content"),
    landing_path: url.pathname,
  })
}

let current: ReturnType<typeof cleanVisit> | undefined

// Keep the entry page across client navigation. A fresh tagged entry takes priority.
export function getVisit() {
  if (current) return current
  const url = new URL(window.location.href)
  current = visitFrom(url, document.referrer)
  try {
    const previous = cleanVisit(JSON.parse(sessionStorage.getItem(storageKey) || "null"))
    if (previous.lead_source && !url.searchParams.has("utm_source") &&
        (current.lead_source === "direct" || document.referrer.startsWith(url.origin + "/"))) {
      current = previous
    }
    sessionStorage.setItem(storageKey, JSON.stringify(current))
  } catch { /* In-memory fallback when storage is disabled */ }
  return current
}

export function calendarTags() {
  const visit = getVisit()
  return Object.fromEntries(Object.entries({
    utm_source: visit.lead_source,
    utm_medium: visit.lead_medium,
    utm_campaign: visit.lead_campaign,
    utm_content: visit.lead_content,
  }).filter(([, value]) => value))
}

export function visitNote(input: unknown) {
  const v = cleanVisit(input)
  if (!v.lead_source) return ""
  return "\n\nVisit source (reported by browser)\n" + [
    "Source: " + v.lead_source, "Medium: " + v.lead_medium,
    "Campaign: " + v.lead_campaign, "Content: " + v.lead_content, "Landing page: " + v.landing_path,
  ].filter(line => !line.endsWith(": ")).join("\n")
}
