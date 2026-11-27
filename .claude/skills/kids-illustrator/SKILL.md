---
name: kids-illustrator
description: Draws cute, professional picture-book SVG illustrations for PagePals — animal characters, mascots, scene art for printable activity sheets, activity-card thumbnails, and black-and-white coloring pages. Use whenever a task needs an illustration, character, icon-sized picture, coloring page, or any artwork for an activity (bingo pictures, maze start/finish characters, worksheet decorations), or when replacing emoji with real art.
---

# PagePals Illustrator

Make art that looks like it came from one modern picture book: soft, round, flat-colored, a little bit funny. Restraint is what makes it look professional — fewer shapes, fewer colors, cleaner silhouettes. Every illustration must also survive being **printed at home on a cheap printer, often in black and white**.

## 1. What makes it cute (apply every time)

The "baby schema" is the whole trick. Check each one:

- **Big head:** head is 45–55% of the character's total height. Body is a soft bean or pear, limbs are short stubs.
- **Eyes low and wide:** place eyes *below* the horizontal midline of the head, spaced about one eye-width apart or more. A big forehead above the eyes reads as young.
- **Simple eyes:** solid dark ovals (taller than wide) with one large white catchlight top-right and one tiny one bottom-left. Same catchlight position on both eyes. No irises, no eyelashes unless the character needs them.
- **Tiny features:** small nose, small mouth (a short "w" or "u" curve) close under the nose. Never a wide grin with teeth.
- **Blush:** soft ovals under the outer edge of each eye, fill `#F4978E` at `opacity="0.55"`, no outline.
- **Pose with life:** tilt the head 5–10°, give one ear or paw an asymmetric position, or a small hop. Perfectly symmetrical front-facing poses look like stickers, not characters.
- **Readable silhouette:** if you filled the whole character with black, you should still know what animal it is. Exaggerate the one defining feature (long rabbit ears, round owl body, fox tail).

## 2. Style rules

- **Flat color, one shade:** each region gets a base fill plus at most one darker shade shape (e.g. belly patch, shadow under the head) and an optional light highlight. **No gradients by default** — they look like clip art and print as muddy bands. Allowed only for a background sky, and then subtle.
- **Outlines:** colored, not black. Use a darkened version of the fill or the shared line color `#4A3A3B`. Outer contour `stroke-width` 4–5 (at a 600-wide canvas), inner details 2–2.5. Always `stroke-linecap="round"` and `stroke-linejoin="round"`.
- **Shapes:** build from circles, ellipses and rounded rects first, then only use `C`/`Q` paths for ears, tails and connecting curves. Simple primitives give cleaner, more symmetrical results than long hand-written paths.
- **Detail budget:** a character uses roughly 15–40 shapes. If you have more, you are adding noise.
- **No text** in the art (no fonts, no labels). Headings belong in the React page.
- **No filters** (`feDropShadow`, blur). For a grounding shadow, use a flat ellipse under the feet, fill `#000` at `opacity="0.08"`.

## 3. Palette

Use the shared base palette plus **one** theme accent family per image. Pick 4–6 colors total.

| Role | Colors |
|---|---|
| Line | `#4A3A3B` (warm dark) |
| Light / paper | `#FFF8F0` cream, `#FFFFFF` |
| Warm fur | `#F6C28B` honey, `#E89B6C` apricot, `#B07A55` cocoa |
| Cool fur | `#C9CED6` mist grey, `#8E9AAF` slate |
| Cheeks | `#F4978E` |

| Theme | Accents |
|---|---|
| animals / nature | `#A7C957` leaf, `#6A994E` forest, `#F9DC5C` sun |
| ocean | `#8ECAE6` sea, `#219EBC` deep, `#FFB4A2` coral |
| space | `#5E60CE` night, `#A3A1F7` lavender, `#FFD166` star |
| dinosaurs | `#90BE6D` dino green, `#F9844A` orange, `#E9C46A` sand |
| food / seasons / fantasy | `#FFAFCC` candy, `#CDB4DB` lilac, `#FFC8A2` peach |

Make sure the character and the background differ clearly in lightness, not just hue (this is what keeps it readable in greyscale print).

## 4. Formats

Pick the format from where the art will be used:

| Use | viewBox | Background | Notes |
|---|---|---|---|
| Character / sticker (bingo cell, maze start, card thumbnail) | `0 0 600 600` | none (transparent) | Character fills ~80% of the canvas. Must read at 64px. |
| Scene / worksheet header | `0 0 800 600` | yes, simple: sky + one hill + 2–3 props | Keep the bottom third calm if text or a puzzle will sit near it. |
| Coloring page | `0 0 800 1000` (portrait, fits A4/Letter) | outlines only | See section 5. |

Layer order, each a commented `<g>`: `background` → `props` → `character` (tail, body, limbs, head, face) → `foreground`.

## 5. Coloring page mode

Used when the user asks for a coloring page, line art, or a printable to color in.

- All fills `#FFFFFF` (or `none` for open strokes). No grey, no shading, no blush.
- Lines `#222222`. Outer contours `stroke-width` 6, inner lines 3–4. Thicker lines for younger ages (age 3–5: +2).
- **Closed regions:** every area a child should color must be a closed shape. No gaps where lines almost meet.
- **Region size:** no region smaller than roughly 30×30 units for ages 3–6. Big simple areas beat detailed ones.
- Eyes stay solid black with a white catchlight so the character keeps its face before it's colored.
- Leave a margin of at least 40 units on all sides so home printers don't cut lines off.

## 6. Technical standards

- Root element: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="…" role="img" aria-labelledby="…">` with a `<title>` (e.g. "Smiling fox waving"). No fixed `width`/`height`, so it scales.
- **Unique ids:** several SVGs can appear on the same page (e.g. a bingo card), and duplicate ids break each other's `<defs>`. Prefix every id with the file name: `fox-blush`, `fox-leaf`.
- Self-contained: no external fonts, images, stylesheets or `<style>` blocks. Use attributes for styling.
- Round coordinates to whole numbers (one decimal place at most). Target under 15 KB per file.
- Nothing may extend outside the viewBox, including stroke width.

## 7. Where files go in PagePals

- Static art: `public/illustrations/<theme>/<subject>.svg`, kebab-case (`public/illustrations/animals/fox.svg`). Use with `<img src="/illustrations/animals/fox.svg" alt="…">` or `next/image`.
- Coloring pages: `public/illustrations/coloring/<subject>.svg`.
- Only convert to an inline React component (`components/illustrations/Fox.tsx`) when the art needs props (e.g. a color or pose change). Then convert attributes to camelCase (`strokeWidth`, `strokeLinecap`).
- When drawing several characters for one sheet or theme, keep them a set: same line color, same stroke widths, same eye style, same head-to-body ratio.

## 8. Workflow

1. **Plan in 3 bullets:** subject and pose, format (section 4), palette (hex codes).
2. **Draw** the SVG to its file path.
3. **Render and look at it.** You cannot judge art from code. Run:
   ```bash
   node .claude/skills/kids-illustrator/render.mjs public/illustrations/animals/fox.svg
   ```
   It writes three PNGs (full size, greyscale, 64px thumbnail) to a temp folder and prints their paths; pass a second argument to choose the folder (use the scratchpad if you have one). Open the PNGs with the Read tool.
4. **Critique against this checklist**, then fix and re-render (usually 1–3 rounds):
   - Eyes below head midline, symmetric size, catchlights on the same side?
   - Limbs and ears joined cleanly (no gaps, no shapes poking through the outline)?
   - Silhouette readable at 64px? Still readable in greyscale?
   - Nothing clipped at the edges?
   - Coloring mode: every region closed and big enough?
5. Show the user the final PNG and give the file path. Don't commit the PNGs — only the `.svg`.
