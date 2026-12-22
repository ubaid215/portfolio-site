import test from "node:test"
import assert from "node:assert/strict"
import { visitFrom, visitNote, getVisit, calendarTags } from "../lib/attribution.ts"

test("referrals omit query strings and paths", () => {
  const url = new URL("https://ubaiddev.digital/audit?email=someone@example.com")
  assert.equal(visitFrom(url, "").lead_source, "direct")
  const visit = visitFrom(url, "https://www.linkedin.com/in/private?key=secret")
  assert.equal(visit.lead_source, "linkedin.com")
  assert.equal(visit.landing_path, "/audit")
  assert.doesNotMatch(visitNote(visit), /private|secret|email/)
})

test("server ignores unexpected and malformed fields", () => {
  assert.equal(visitNote(null), "")
  assert.equal(visitNote({ lead_source: "foo\nFake: value" }), "")
  assert.doesNotMatch(visitNote({ lead_source: "linkedin", landing_path: "/?secret", lead_content: "a@b.com" }), /secret|@/)
})

test("campaign survives navigation without storage and only tags reach Cal", () => {
  globalThis.document = { referrer: "" }
  globalThis.window = { location: { href: "https://ubaiddev.digital/roofing?utm_source=linkedin&utm_medium=social&utm_campaign=authority&utm_content=post11&name=private" } }
  const entry = getVisit()
  window.location.href = "https://ubaiddev.digital/book"
  assert.equal(getVisit().landing_path, "/roofing")
  assert.match(visitNote(entry), /Campaign: authority/)
  assert.deepEqual(calendarTags(), { utm_source: "linkedin", utm_medium: "social", utm_campaign: "authority", utm_content: "post11" })
})
