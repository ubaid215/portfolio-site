# Device mockup prompts for the case study pages

Each case study shows up to four screens in the "A closer look" collage.
Until a real mockup exists, the page draws a CSS laptop (first screen) or
browser window (the rest) around the raw screenshot. Generated mockups can
replace these screen by screen.

## How to use

1. Open ChatGPT (image generation), Gemini or another image tool that accepts
   an uploaded image.
2. Attach **one** screenshot from `public/images/projects/{slug}/`.
3. Paste the **master prompt** below, then the **scene line** for that screen.
4. Check the screen content is unchanged: no invented text, logos or numbers.
5. Save as `public/images/projects/{slug}/mockup-{n}.png` (n = screen number),
   at 3:2 (for example 1800 × 1200).
6. Tell Claude "add the mockups". It converts them to WebP and sets
   `mockup:` on the matching screenshot in `lib/projects.ts`.

## Master prompt

```
Create a premium, photorealistic product mockup using the attached
screenshot as the exact screen content.

Rules:
- Place the screenshot on the device screen exactly as it is. Do not redraw,
  translate, crop out, or add any text, logos, numbers or UI.
- Keep the screen sharp, evenly lit and perfectly readable, with a subtle
  glass reflection only at the edges.
- Background: soft porcelain white (#F8F8F6) studio set with a very light
  jade-green tint (#EAF6F0) in the shadows. No props that compete with the screen.
- Lighting: soft daylight from the top left, gentle long shadow, realistic
  ambient occlusion where the device meets the surface.
- Camera: [SCENE]
- Style: minimal, calm, high-end tech brand. No people, no hands, no text
  overlays, no watermarks.
- Output: 3:2 landscape, 1800 × 1200, the device filling about 70% of the frame.
```

Replace `[SCENE]` with the scene line for the screen.

## Scene lines

| Screen type | Scene line |
|---|---|
| Dashboard or admin view | `a modern silver laptop, three-quarter view from the left, slight top-down angle, on a light stone desk` |
| Website homepage | `a large slim desktop monitor, straight front view, on a minimal white desk, shallow depth of field` |
| Long page or storefront | `a tablet in landscape leaning on a soft stone block, three-quarter view from the right` |
| Form, menu or detail screen | `a laptop and a phone side by side, the screenshot on the laptop, the phone screen dark and out of focus` |
| Reports or charts | `a laptop seen from directly above (flat lay) on a light stone surface with a small green plant at the corner` |

## Screens per project

| Project | Screen | File | Scene line to use |
|---|---|---|---|
| E-Commerce Platform | 1 Dashboard overview | `ecommerce-platform/screen-1.png` | Dashboard or admin view |
| | 2 Product inventory | `ecommerce-platform/screen-2.png` | Form, menu or detail screen |
| | 3 Retail storefront | `ecommerce-platform/screen-3.png` | Long page or storefront |
| | 4 Product browsing | `ecommerce-platform/screen-4.png` | Website homepage |
| School Management | 1 Admin dashboard | `school-management/screen-1.png` | Dashboard or admin view |
| | 2 Teacher portal | `school-management/screen-2.png` | Form, menu or detail screen |
| | 4 Student portal | `school-management/screen-4.png` | Long page or storefront |
| Restaurant POS | 1 POS order view | `restaurant-pos/screen-1.png` | Dashboard or admin view |
| | 2 Restaurant menu | `restaurant-pos/screen-2.png` | Long page or storefront |
| | 4 Revenue dashboard | `restaurant-pos/screen-4.png` | Reports or charts |
| Tax Firm Websites | 2 Firm vision and approach | `tax-websites/screen-2.png` | Done: `mockup-1.webp` |
