import test from "node:test"
import assert from "node:assert/strict"
import { validateContactPayload } from "../lib/contact-validation.ts"

const valid = {
  name: "  Jane Smith  ",
  email: "  jane@example.com  ",
  projectType: "Full Stack Web App",
  budget: "Let's discuss",
  message: "  We need an operations dashboard for our team.  ",
}

test("accepts and normalizes a complete inquiry", () => {
  assert.deepEqual(validateContactPayload(valid), {
    ok: true,
    data: {
      name: "Jane Smith",
      email: "jane@example.com",
      projectType: "Full Stack Web App",
      budget: "Let's discuss",
      message: "We need an operations dashboard for our team.",
    },
  })
})

test("rejects missing fields and malformed email addresses", () => {
  assert.equal(validateContactPayload({ ...valid, email: "not-an-email" }).ok, false)
  assert.equal(validateContactPayload({ ...valid, projectType: "" }).ok, false)
  assert.equal(validateContactPayload({ ...valid, message: "   " }).ok, false)
  assert.equal(validateContactPayload(null).ok, false)
})

test("rejects excessively long input before sending email", () => {
  assert.equal(validateContactPayload({ ...valid, message: "x".repeat(5001) }).ok, false)
})

const audit = { intent: "audit", name: "Sam", email: "sam@example.org" }

test("audit requests normalize links and exclude project qualification fields", () => {
  const result = validateContactPayload({ ...audit, link: "example.org", challenge: " Fewer calls ", budget: "$100" })
  assert.equal(result.ok, true)
  assert.equal(result.data.message, "Website or listing: https://example.org/\nMain challenge: Fewer calls")
  assert.equal(result.data.budget, "")
  assert.equal(result.data.projectType, "Free visibility audit")
})

test("business name and area are required together for a no-link audit", () => {
  const request = { ...audit, noLink: true, business: "Sam Plumbing" }
  assert.equal(validateContactPayload(request).ok, false)
  assert.equal(validateContactPayload({ ...request, location: "York" }).data.message, "Business: Sam Plumbing\nLocation: York")
})

test("invalid audit inputs cannot be submitted as a project", () => {
  for (const link of ["", "bad link", "javascript:alert(1)", "https://name@example.org", "ftp://example.org"]) {
    assert.equal(validateContactPayload({ ...valid, ...audit, link }).ok, false)
  }
})
