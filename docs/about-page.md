# About page

## Direction and content (rebuilt 2026-12-14)

The owner asked to present Muhammad Ubaidullah as a full stack developer, professional storyteller and visual motion designer. The page is now story-led:

1. Hero: new white-background portrait (`public/images/about/portrait.webp`, from the owner-supplied "Professional Bearded Man Portrait.png"), the line "I build products. Then I make people feel them.", a low-commitment primary CTA (Book a free call → /book) and a Builder / Storyteller / Motion designer role rail.
2. Pinned belief statement that paints letter by letter.
3. "My story, in three chapters": builder → storyteller → motion designer, with a sticky intro and a scroll-linked progress bar.
4. Case film: the owner's 30-second Palan IT Consultants film (`public/videos/palan-case-film.mp4`, re-encoded from `public/project-showcase/ubaid-showcase.mp4`), muted autoplay in view, visible play and sound controls, paused under reduced motion.
5. Case-study rows, four capabilities (software, brand storytelling, motion & visual design, AI/search/growth), the four-step process and a closing invitation with a call, a message and a résumé link for hiring visitors.

The dark "quiet studio" photo band was replaced by the film band. No client-count, revenue, ranking or testimonial claims were added.

Research basis: treat About as a conversion page for interested-but-unconvinced visitors, keep the story specific and short per section, back claims with real work, and end every section with one clear next step; 2026 trends favour oversized editorial type, scroll-led motion narrative and purposeful micro-interactions that respect reduced motion.

## Motion

`components/about/AboutMotion.tsx` owns scoped GSAP matchMedia contexts and reverts them on unmount or motion-preference changes.

- Hero title and portrait entrance follow the shared first-visit intro.
- The statement is centered in a viewport-height stage and pins while its letters paint from muted to foreground text using scrubbed clip paths. Letter reveals run sequentially from the first character to the last, without overlapping, and word wrappers preserve natural line breaks. The completed sentence has a short reading pause before release. Viewports at most 600 px tall use an unpinned reveal; reduced motion skips the reveal and pin. The underlying sentence stays readable and follows theme changes.
- Section headings and selected paragraphs reveal with ScrollTrigger as they enter the viewport.
- Portrait and case-study image parallax run on desktop.
- The process progress line fills with the scroll position; the process introduction stays sticky on desktop.
- The photographic section uses `background-attachment: fixed` on desktop. Phone widths, coarse pointers, and reduced motion use a scrolling background.
- Buttons and case-study links use the requested 850 ms rolling text and arrow interactions.

Server-rendered content remains visible before motion initializes. Reduced motion skips the GSAP animations and CSS entrances.

## Original image

- Mode: built-in image generation tool.
- Final workspace asset: `public/images/about/quiet-studio.webp`.
- Dimensions: 1672 × 941 pixels.
- Size: 136,080 bytes.
- The generated PNG was converted to WebP at quality 88 without changing its dimensions. The original generated output remains in the Codex generated-images directory.
- The image provides decorative atmosphere and is not represented as the owner's actual office.

### Final generation prompt

Create a premium editorial architectural photograph for a full-width fixed background on an independent developer's About page. Photorealistic natural style, landscape 16:9 composition. A quiet contemporary workspace at dusk: a long dark oak desk and a single restrained monitor seen from the side occupy the far right, broad floor-to-ceiling windows, textured charcoal concrete walls, subtle warm natural light grazing the surfaces, thoughtful architectural shadow and tactile real materials. No people. Keep the central and left two-thirds dark and uncluttered with rich detail and negative space, so large white website text will be readable there. Palette is deep ink navy, warm stone, muted wood, very subtle cool teal light from outside; no saturated neon. Understated luxury, plausible architecture, cinematic photography, elegant wide lens composition, crisp realistic texture. Do not include text, watermarks, logos, interface screenshots, fake code, badges, robots, glowing abstract orbs, or branded products. This is decorative atmosphere, not a depiction of the portfolio owner's actual office.
