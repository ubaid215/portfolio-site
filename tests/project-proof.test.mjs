import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import test from "node:test"
import { PROJECTS, getProject } from "../lib/projects.ts"
import { PROJECT_OFFERS } from "../lib/offers.ts"
import { publishedFeedback } from "../lib/testimonials.ts"

test("each walkthrough has captioned screens and locally available images", () => {
  for (const project of PROJECTS) {
    assert.ok(project.screenshots.length, project.slug)
    const files = [project.coverImage, project.mockupImage]
    for (const shot of project.screenshots) {
      assert.ok(shot.alt.trim() && shot.caption.trim(), shot.src)
      files.push(shot.src, shot.mockup)
    }
    for (const path of files.filter(Boolean)) {
      assert.ok(existsSync(new URL("../public" + path, import.meta.url)), path)
    }
  }
})

test("each package references a real project", () => {
  for (const offer of PROJECT_OFFERS) assert.ok(getProject(offer.example.slug), offer.id)
})

test("internal stories, product notes and blank quotes are never published as feedback", () => {
  const note = { story: "Internal project note" }
  assert.deepEqual(publishedFeedback([note, { ...note, quote: "  " }, { ...note, product: true, quote: "Product note" }]), [])
})
