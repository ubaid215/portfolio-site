# Inspiration report

**Date:** 14 December 2026. **Status:** research only, nothing built.

I reviewed every page of the portfolio at desktop width (about 1013px) and the key pages at mobile width (375px), on the `next dev` server at localhost:3000.

The two reference projects were studied read-only:
- **Palan IT Consultancy:** I read its code and also ran it in the browser on port 3100.
- **Desired IT Solutions:** I read its code only.

Every idea below follows these rules:
- **Fonts:** Space Grotesk and Geist only.
- **Colours:** the light Porcelain & Jade palette only. That means no ember, no cobalt or lime, and no dark theme.
- **Claims:** no invented numbers, quotes or client counts.
- **Accessibility and speed:** each idea has a reduced-motion fallback, works with the keyboard and stays light on mobile.

---

## 1. Where the site stands, page by page

### Home (`app/page.tsx`, `components/home/stack/`)

**Works well:**
- The stacked panels give the site a clear rhythm. The colours alternate porcelain, ink and porcelain, and there is one jade panel (the Wall).
- The hero is calm and readable. The ASCII terrain with the jade beacon is distinctive, and it pauses when off screen.
- The headline "Get found. Look trusted. Get booked." and the audit offer speak to a business owner in their own terms.
- At 375px there is no horizontal overflow, and the panels stack cleanly.

**Feels weak:**
- There is no proof on the page that you can see quickly. Services, Process and Why are all copy. The first real screenshot of client work appears only in the Work panel.
- The hero gives no hint of the work itself. A hiring manager sees a landscape, not a product.
- The orange "N 1 Insight" badge in the bottom-left corner on mobile is the Next dev indicator, so it doesn't appear in production. It is also the only orange on screen.

### Services (`app/services/page.tsx`)

**Works well:**
- The sticky Build / Grow / Automate switcher with a project preview is the best explainer on the site.

**Feels weak:**
- The hero has a large empty dashed box on the right at desktop width. It reads as a missing image.
- The headline is "Get found. Look trusted. Get chosen." The homepage now says "Get booked", so the two pages disagree.
- The page still uses the earlier layout, not the panel language of the new homepage.

### Work (`/work`) and case studies (`/work/[slug]`)

**Works well:**
- The filter chips with counts.
- The two-column case grid.
- In the case studies, the sticky chapter nav (01 Challenge to 04 Delivery) and the "A closer look" screen viewer.

**Feels weak:**
- The case studies show the finished product but not the thinking behind it. There are no sketches or wireframes, no before-and-after comparison and no "what I changed and why" annotations.
- That process evidence is what both audiences look for: business owners want to see the change, and hiring managers want to see the reasoning.

### About (`/about`)

**Works well:**
- The portrait mask reveal.
- The scroll-lit statement (words light up as you scroll).

**Feels weak:**
- The page doesn't say what working with you is like day to day, for example communication, tools and handover.

### Contact (`/contact`)

**Works well:**
- A clear form with budget chips.
- Your response time and time zone are stated.
- WhatsApp, LinkedIn and GitHub links.

**Feels weak:**
- The orbit graphic ("Your idea / My attention / u.") is small and a little abstract.
- After the form is sent, the page doesn't show what happens next.

### Book (`/book`) ⚠️ critical

**Works well:**
- The copy "Pick a time. Leave with a plan." is good.

**Feels weak:**
- The Cal.com iframe shows **"Error 404 – This page does not exist"**.
- The cause is the placeholder link `https://cal.com/ubaidullah/intro-call` at `lib/site.ts:8`.
- Every "book a call" link sends people to a broken page. This is the single biggest conversion leak on the site.

### Clinics, Home services and Restaurants (`/clinics`, `/home-services`, `/restaurants`)

**Works well:**
- Problem cards such as "Why good clinics get passed over".
- An offer grid.
- Guarantees: fixed quote, nothing to manage, you own it, one person.
- An FAQ.

**Feels weak:**
- The pages are heavy on text and cards. Nothing visual shows a business owner what "found, trusted, booked" looks like for a business like theirs.

### Guides (`/guides`, `/guides/[slug]`)

**Works well:**
- "Decide with the facts, before you hire anyone." builds trust.
- The guide rows are clean.

**Feels weak:**
- There are only two guides, and the index doesn't show reading time.

### Across the site

- **Visual split:** the inner pages still use the earlier Porcelain layout, so they feel like a different site from the panel homepage.
- **Intro on every load:** `SiteIntro`, the 0–100% counter, replays on every full page load. Returning visitors and people arriving from Google wait every time.
- **Out-of-date docs:**
  - `DESIGN.md` still describes the dark theme.
  - `PRODUCT.md` says "supports light and dark themes".
  - `docs/homepage-sections.md` describes the old homepage.
- **Leftover tokens:** the `@theme` block in `app/globals.css` still has the old tokens (Electric Jade `#00D9A6`, abyss, void, slate, parchment, ivory) and a comment about next-themes.
- **Unused dependency:** `three` is installed but never imported. Either use it on purpose or remove it to keep the install lean.

---

## 2. What the portfolio already has (don't rebuild these)

These already exist, so none of the ideas below rebuild them:

| Technique | Where it already exists |
|---|---|
| Pinned panels that scale and dim | `StackMotion.tsx` |
| Words that light up as you scroll (Palan `ScrollWords`) | `data-scroll-words` in `lib/scroll-motion.ts` |
| Masked line or phrase rise (Palan `SplitWords`, Desired `LineReveal`) | `data-split`, hero phrase masks |
| Clip-path reveal on scroll (Desired `MaskReveal`, simple version) | `data-reveal-clip`, About portrait, Services and Contact motion |
| Photo that follows the pointer over a list (Palan `Industries`) | Audience hover photo follower |
| "View" label that follows the cursor over cards | Work gallery |
| Arrow that slides on hover (Palan `SlideArrow`) | `.pillIcon` with two arrows |
| Preloader with counter (Palan `Preloader`) | `SiteIntro` |
| Page transition curtain (Palan `template.tsx`) | `PageTransition` |
| Process rail that fills on scroll (Palan `Approach` progress line) | Process panel |
| Canvas hero, paused when off screen, still frame for reduced motion (Palan `HeroVisual`, `DotSphere`) | `AsciiField.tsx`, which uses the same pattern |
| Tilted image wall that drifts | Wall panel |
| Velocity marquee | Existed before and was removed on purpose, so I'm not suggesting it again |

---

## 3. Ideas, ranked by impact versus effort

| # | Idea | Impact | Effort |
|---|---|---|---|
| 1 | Fix booking: working Cal.com embed with a fallback | Very high | Very low |
| 2 | Play the intro once per session | High | Very low |
| 3 | Services hero: replace the dashed box with a live "three screens" stack | High | Low |
| 4 | "Before / after" slider in case studies | High | Medium |
| 5 | Proof strip from public, checkable signals | High | Medium |
| 6 | Magnetic primary buttons | Medium | Very low |
| 7 | Scroll-expand featured project | Medium–High | Medium |
| 8 | Hand-drawn jade underline on one key phrase per page | Medium | Low |
| 9 | Spotlight hover on cards | Medium | Low |
| 10 | Draggable card stack for the niche pages' offer | Medium | Medium |
| 11 | "What happens next" timeline after the form is sent | Medium | Low |
| 12 | Horizontal pinned process on `/services` | Medium | Medium |
| 13 | Converging tiles that zoom into one project | Medium | High |
| 14 | Tilt on case cards | Low–Medium | Very low |

---

### 1. Fix booking: working Cal.com embed with a fallback

- **What it is:** Swap the bare iframe for Cal.com's official inline embed, and show a clear fallback when the embed fails.
- **Source:** Cal.com React embed docs, https://cal.com/docs/core-features/embed/install-with-react, and the package `@calcom/embed-react`.
- **Where:**
  - `app/book/page.tsx:38`
  - `lib/site.ts:8`: create the real event first, or set `NEXT_PUBLIC_BOOKING_URL`.
- **Why it helps:** Right now every "book a call" visitor sees a 404. This has the highest return of anything in this report.
- **How to build it:**
  1. Create the free event and set the env var.
  2. Use `<Cal calLink="…" />` inside a client component.
  3. Add a `<noscript>` link, plus a "Prefer email or WhatsApp?" row underneath.
  4. In the same component, show the fallback if the embed hasn't loaded after about 8 seconds.
- **Reduced motion:** Not affected, because this is static content.

### 2. Play the intro once per session

- **What it is:** Play `SiteIntro` once per browser session. After that, skip it or show a 300ms logo fade.
- **Source:** Palan's `Preloader.tsx` triggers `finish()` from a single animation. The adaptation is to gate it on `sessionStorage`.
- **Where:** `components/layout/SiteIntro.tsx`.
- **Why it helps:** People arriving from Google on `/clinics` or a guide reach the content faster, and the first impression stays special.
- **How to build it:**
  1. Read `sessionStorage.getItem("intro-seen")` in a layout effect.
  2. If it is set, resolve `whenIntroDone` immediately.
- **Reduced motion:** Already short. Keep it skipped entirely.

### 3. Services hero: replace the dashed box with a live "three screens" stack

- **What it is:**
  - Fill the empty box with three real project screenshots in a fanned stack.
  - On load, the stack fans out. On hover, or on scroll at 375px, the cards shift so the next one comes to the front.
  - Each screen has a small label: Brand, Website, Local SEO.
- **Source:** Desired, `components/home/service-stack.tsx`: a stack of cards offset by depth, with the front card swapping in.
- **Where:** `app/services/page.tsx` hero and `components/services/ServicesMotion.tsx`.
- **Why it helps:**
  - A business owner sees the three deliverables as real things.
  - The page stops looking unfinished.
- **How to build it:**
  - Use absolute-positioned `next/image` cards with `transform: translateY(depth * -18px) scale(1 - depth * .05) rotate(depth * 2deg)`.
  - Use a GSAP timeline for the fan-out on load.
  - Reuse images from `public/project-showcase/`.
  - Use white cards, hairline borders and `--shadow-card`, with no cobalt.
- **Reduced motion:** The cards render already fanned out, and nothing swaps.

### 4. "Before / after" slider in case studies

- **What it is:** A draggable divider between the old site, or a plain starting point, and your delivered version. It can also be operated with the keyboard (arrow keys move the handle).
- **Source:** A common pattern in redesign case studies. The adaptation is a jade handle on a white card.
- **Where:** `/work/[slug]`, in the "03 Product" chapter. The new component would be `components/work/BeforeAfter.tsx`.
- **Why it helps:**
  - This is the most honest proof possible without testimonials.
  - It shows the change rather than claiming a result.
  - Only use it where you have a real "before" screenshot, and caption it plainly ("The client's previous homepage").
- **How to build it:**
  - Use `<input type="range">` for accessibility.
  - The input drives `clip-path: inset(0 calc(100% - var(--x)) 0 0)` on the top image.
  - It needs no GSAP.
- **Reduced motion:** Works as is, because nothing animates on its own.

### 5. Proof strip from public, checkable signals

- **What it is:** A thin strip of facts anyone can check on each project. For example:
  - Lighthouse scores, measured by you and dated.
  - "Live since 2025" with a link to the live site.
  - The stack used.
  - "Built and maintained by me".
- **Source:** Outside idea. The data could come from the Google PageSpeed Insights API, https://developers.google.com/speed/docs/insights/v5/get-started.
- **Where:**
  - On `/work` cards and at the top of each case study.
  - A short version on the homepage Work panel.
  - Data in `lib/projects.ts`.
- **Why it helps:**
  - Real, checkable numbers fit the brand voice rule: claims only with evidence.
  - A hiring manager reads Lighthouse scores and the stack as engineering quality.
  - A business owner reads "live site, maintained" as reliability.
- **How to build it:**
  - Run PSI once per project with a script, and store the score with its date in `lib/projects.ts`. Don't fetch it live.
  - Render the scores as mono-font chips.
  - Only show scores you actually measured.
- **Reduced motion:** No change, because the strip is static. If the numbers count up, show them already counted.

### 6. Magnetic primary buttons

- **What it is:** The primary pill button leans a few pixels toward the pointer and springs back.
- **Source:** Palan, `src/components/motion.tsx` → `Magnetic` (spring, strength 0.3, mouse pointer only).
- **Where:** The pill button used in the hero, the Contact panel and the niche CTAs, where `.pillIcon` lives.
- **Why it helps:** It gives the main call to action a feeling of quality and draws attention to it without adding anything visual.
- **How to build it:**
  - Use `gsap.quickTo(el, "x", {duration:.4, ease:"power3"})` with a matching `quickTo` for `y`, inside a small hook.
  - Set the strength to about 0.25.
  - Return the button to rest on `pointerleave`.
- **Reduced motion and keyboard:**
  - Skip it when `prefers-reduced-motion` is set, or when `pointer: coarse`.
  - The focus ring is unaffected.

### 7. Scroll-expand featured project

- **What it is:**
  - In the homepage Work panel, one featured project's screenshot starts as a rounded card inside a grid.
  - As you scroll, it opens to full width while the other cards fade away.
  - Then a short caption appears: the project name, what you built and a link.
- **Source:** Desired, `components/home/showcase.tsx`, which animates `inset(top% side% bottom% side% round r)` on a pinned section.
- **Where:** The homepage Work panel in `StackSections.tsx` and `StackMotion.tsx`.
- **Why it helps:** The hero says nothing about your work. This makes one real project the centrepiece without a carousel.
- **How to build it:**
  - Use a GSAP ScrollTrigger timeline inside the existing panel pin. Don't nest a second pin. Instead, scrub within the panel's own scroll distance.
  - Animate `clipPath` from `inset(16% 30% 16% 30% round 24px)` to `inset(0 0 0 0 round 0)`.
  - Fade sibling cards with `autoAlpha`.
  - At widths under 768px, render a plain card.
- **Reduced motion:** Show the full-width image and caption straight away.

### 8. Hand-drawn jade underline on one key phrase per page

- **What it is:** A loose, hand-drawn SVG stroke draws itself under a single phrase. For example:
  - "Get booked" on the home page.
  - "passed over" on `/clinics`.
- **Source:** Desired, `components/motion/doodles.tsx` → `Underline` and `CircleScribble` (`pathLength` 0 to 1).
- **Where:** A new `components/ui/Scribble.tsx`, used in headings.
- **Why it helps:** It adds a human touch that suits "one person, not an agency", and it points the eye at the promise.
- **How to build it:**
  - Inline the SVG path with `stroke="var(--jade-500)"`.
  - Animate it with GSAP using `strokeDasharray` and `strokeDashoffset` on ScrollTrigger. DrawSVG isn't needed.
  - Limit it to one per page so it stays special.
- **Reduced motion:** The stroke is drawn from the start, with no animation.

### 9. Spotlight hover on cards

- **What it is:** A soft jade radial glow follows the pointer inside a card's border, on the services and guarantees grids.
- **Source:** Outside idea. Brittany Chiang's portfolio (https://brittanychiang.com/) is a well-known example of a cursor-following spotlight. A CSS-only write-up is at https://frontendmasters.com/blog/css-spotlight-effect/.
- **Where:**
  - The `/clinics`, `/home-services` and `/restaurants` offer and guarantee grids.
  - The `/services` cards.
- **Why it helps:** It makes the text-heavy niche pages feel interactive at almost no cost.
- **How to build it:**
  - On `pointermove`, set `--mx` and `--my` on the card.
  - Use the background `radial-gradient(240px circle at var(--mx) var(--my), rgb(15 135 99 / .08), transparent 70%)`.
- **Reduced motion:** Leave it as is. It's a hover state, not motion. On touch devices, nothing happens.

### 10. Draggable card stack for the niche pages' offer

- **What it is:**
  - On mobile, the offer grid ("What you get") becomes a swipeable stack of cards.
  - It has Previous and Next buttons and a "02 / 05" counter.
- **Source:** Desired, `components/home/service-stack.tsx` (Motion `drag="x"`, `AnimatePresence`, arrow buttons, counter).
- **Where:** The `components/marketing/NicheLanding.tsx` offer section, under 768px only.
- **Why it helps:** On phones, a long column of cards is tiring. One card at a time is easier to read, and swiping feels natural.
- **How to build it:**
  - Motion is already installed, so use `drag="x"` with `dragConstraints={{left:0,right:0}}`.
  - Change cards at an offset of ±90px.
  - The buttons have `aria-label`s, and the counter is in an `aria-live="polite"` region.
- **Reduced motion and keyboard:**
  - The cards swap without the rotate or slide.
  - The buttons work with Tab and Enter.

### 11. "What happens next" timeline after the form is sent

- **What it is:** After sending, the form is replaced by three steps, each with the time it takes:
  1. "I read it today."
  2. "You get a written reply within one working day."
  3. "We book a 20-minute call if it's a fit."
- **Source:** Productized services such as Designjoy (https://designjoy.co/) explain the process step by step to lower the anxiety of a first contact.
- **Where:** `app/contact/page.tsx`, in the form's success state, and on `/book` below the embed.
- **Why it helps:** Business owners worry about being ignored or upsold. Use only promises you actually keep, matching the response time already stated on the page.
- **How to build it:** Use a static list with the existing `data-reveal-group`.
- **Reduced motion:** Show everything at once.

### 12. Horizontal pinned process on `/services`

- **What it is:**
  - The process steps sit on a horizontal track that moves sideways as you scroll.
  - A progress line fills underneath.
  - Card tones alternate: white, ink, and the last step jade-50.
- **Source:** Palan, `src/components/sections/home.tsx` → `Approach`. It measures `scrollWidth - innerWidth`, uses a sticky `h-svh`, and maps `x` to scroll progress.
- **Where:** `/services`, below the Build / Grow / Automate switcher. Don't put it on the homepage, which already has a process rail.
- **Why it helps:** It gives the inner pages some of the homepage's motion and ties the visual language together.
- **How to build it:**
  - Use GSAP `ScrollTrigger` with `pin: true`, `scrub: 1` and `x: () => -(track.scrollWidth - innerWidth)`.
  - Set `invalidateOnRefresh`.
  - At widths under 768px, show a vertical list.
- **Reduced motion:** A vertical list with no pin.

### 13. Converging tiles that zoom into one project

- **What it is:**
  - About eight small work screenshots, scattered around the edges, slide toward the centre and fade.
  - Then a centre image grows to fill the screen.
- **Source:** Desired, `components/home/zoom-tiles.tsx` (a 300vh sticky section, and the centre image's width and height go from 18vw/30vh to 100vw/100vh).
- **Where:** A possible transition between the homepage Wall panel and the Clients panel, or the hero of `/work`.
- **Why it helps:** It looks impressive to hiring managers. Don't do it before ideas 1–7, though, because it's heavy and the homepage already has a lot of scrolling.
- **How to build it:**
  - Use a GSAP timeline on a pinned panel.
  - Use small `sizes` on the tiles.
  - Use `will-change: transform` only while the section is active.
- **Reduced motion and mobile:** Show a static 2×2 grid of screenshots, as Desired does on mobile.

### 14. Tilt on case cards

- **What it is:** Cards tilt up to about 6° in 3D toward the pointer.
- **Source:** Palan, `src/components/motion.tsx` → `Tilt`.
- **Where:** The `/work` case grid only.
- **Why it helps:** It's a small touch of quality, but the effect is low, so do it last.
- **How to build it:** Use `gsap.quickTo` for `rotationX` and `rotationY` with `transformPerspective: 900`. Use mouse pointer only.
- **Reduced motion:** Off.

### Considered and dropped

| Idea | Why it was dropped |
|---|---|
| Palan's custom cursor (`Cursor.tsx`) | It hides the system cursor across the whole site. The portfolio already has two contextual cursor followers, and a third would be noise. |
| Desired's `text-arc.tsx` | It's playful but doesn't fit the calm Porcelain tone, and it relies on a serif italic tagline. |
| Desired's `torn-edge.tsx` and `polaroid.tsx` | The scrapbook look clashes with clean hairlines. The polaroid caption is also serif italic. |
| Palan's `ImageBand` | It needs strong photography and a quote. A quote from you would duplicate the About statement, and a client quote would need real testimonials. |
| Palan's `HeroVisual` cubes-to-network scene | It's a good technique, but the hero already has a canvas scene. Don't stack two. |

---

## 4. Outside references

| Site | URL | What to borrow |
|---|---|---|
| Cal.com embed docs | https://cal.com/docs/core-features/embed/install-with-react | The inline React embed, needed to fix `/book` (idea 1). |
| PageSpeed Insights API | https://developers.google.com/speed/docs/insights/v5/get-started | Script-generated, dated Lighthouse scores for the proof strip (idea 5). |
| Brittany Chiang | https://brittanychiang.com/ | Cursor spotlight and a restrained, list-based project layout (idea 9). |
| Frontend Masters, "CSS Spotlight Effect" | https://frontendmasters.com/blog/css-spotlight-effect/ | A CSS-variable radial-gradient spotlight with no library (idea 9). |
| Designjoy | https://designjoy.co/ | A step-by-step "how it works" explainer for non-technical buyers (idea 11). |
| Bruno Simon | https://bruno-simon.com/ | A canvas hero that shows the person and the skill at the same time, an argument for idea 7 over a decorative hero. Don't copy the 3D world. |
| Awwwards portfolio category | https://www.awwwards.com/websites/website_category_portfolio/ | An ongoing source of hero and case-study patterns. Filter by "Developer Award". |
| Olivier Larose | https://blog.olivierlarose.com/ | React and GSAP tutorials for magnetic buttons, sticky footers and the scroll-expand patterns behind ideas 6 and 7. |

> I found the outside sites through search and know them by their published techniques. I didn't open them in the browser during this review. Check each one before borrowing anything specific, and describe the technique rather than copying the look.

---

## 5. Suggested order for the top 3

1. **Fix booking (idea 1)**
   - Today it's a broken path in the funnel.
   - It's an hour of work: create the Cal.com event, set `NEXT_PUBLIC_BOOKING_URL`, swap in the embed, and add the email and WhatsApp fallback.
   - Test it on mobile.
2. **Intro once per session (idea 2)**
   - A small change that makes every inner page and every visitor from search feel faster.
   - Do it in the same sitting as idea 1.
3. **Services hero card stack (idea 3)**
   - Removes the most visible "unfinished" moment on the site and reuses images you already have.
   - While you're on that page, line up its headline with the homepage ("Get booked").

After those, ideas 5 (proof strip) and 4 (before/after) do the most for trust. Ideas 6, 8 and 9 are quick finishing touches that can go in together.

### Housekeeping to do alongside (not ideas, just cleanup)

- Update `DESIGN.md`, `PRODUCT.md` and `docs/homepage-sections.md` to match Porcelain & Jade and the stacked homepage.
- Remove the old dark and Electric Jade tokens from the `@theme` block in `app/globals.css`.
- Decide on `three`: use it on purpose or uninstall it.
