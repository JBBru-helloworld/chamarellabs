# Design

The visual world of chamarellabs.com is pinned by the founder's brief. It will be refreshed from the built code once the first page ships.

## The idea

**Daylight over the island.** The site should feel like standing above Chamarel on a clear morning:
- cool white light
- deep sky blue
- one thin seam of coloured earth

Luxury here comes from restraint, space and craft, never from ornament. The site should look expensive because:
- nothing on it is accidental
- every animation is smooth
- the type is set with care

**Physical scene:** a compliance head at a desk in an Ebène office, in daylight, on a desktop monitor, reading carefully. So the site is **light**: cool white, not cream. The warm-cream AI look is the category default we refuse.

## Colour

Colour strategy: **restrained ground with committed sky fields**. Blue owns whole regions (the sky photograph, the demo stage, the closing section), never scattered as accents.

| Token | Value | Role |
|---|---|---|
| `--paper` | `#FFFFFF` | Main ground |
| `--mist` | `#F5F7FA` | Alternate section ground, cool |
| `--ink` | `#0A0B0D` | Text, primary buttons |
| `--ink-2` | `#4A5160` | Secondary text (≥4.5:1 on paper) |
| `--line` | `#E4E8EE` | Hairlines, card borders |
| `--sky-100` | `#EAF5FD` | Sky tint fields |
| `--sky-300` | `#9FD3F7` | Sky light |
| `--sky-500` | `#3A9BE0` | Sky, large fills and illustrations only |
| `--sky-700` | `#0B5FB0` | Links and focus rings (AA on white) |
| `--earth` | gradient of 7 muted stops: `#8C4A3A` `#B5643F` `#C98B4E` `#9E7A5B` `#6F6A8C` `#4F6F8F` `#7C5A7A` | The Seven Coloured Earths. **One** hairline seam only. Never a background, never text, never in the logo. |

- **Blue on blue:** text sitting on a sky field is white or `--ink`; secondary text is tinted from the sky hue, never grey.
- **Selection:** `--sky-100` background with `--ink` text.
- **Caret and focus ring:** `--sky-700`.

## Type

| Role | Face | Notes |
|---|---|---|
| Display | **Gambetta** (Fontshare, free for commercial use), self-hosted | A transitional serif with sharp detail. Headlines only, weight 400 to 500, tracking -0.02em, maximum 6rem. |
| Text and UI | **Geist** (OFL), self-hosted via `next/font` | Body 17 to 18px, measure 65 to 75 characters, line height 1.55. |
| Data | **Geist Mono** | Only for real data inside demos (timestamps, field values, log lines). Never as a decorative "tech" label. |

The heading scale is a ratio of 1.25 on mobile and 1.333 on desktop. Headings use `text-wrap: balance`. Leave more space above a heading than below it.

## Logo

- **Mark:** a nautilus drawn in fine line, ink on light grounds and white on ink or photography. Nature built on precision: a shell that grows chamber by chamber along an exact spiral.
- **Wordmark:** "Chamarel Labs" in Gambetta Regular, converted to outlines.
- **Colour:** the logo is always single colour, `--ink` or white. Never sky blue, never the earth colours, never a gradient. The one exception is the app icon and favicon tile (below).
- **Files** (`brand/logo/final/`):
  - `chamarel-lockup.svg` and `-white.svg`: primary horizontal lockup.
  - `chamarel-mark.svg` and `-white.svg`: the mark alone, at 32 px and above.
  - `favicon.svg`: a white nautilus with heavier strokes on a rounded sky-gradient tile (`#1F7FD0` to `#5AB8F0`). Reads in light and dark browser tabs.
  - `favicon-ink.svg`: the plain ink version, for print and single-colour uses.
  - `favicon-32.png`, `icon-512.png` (rounded tile), `apple-touch-icon.png` (square tile; iOS rounds it), `og-image.png`.
- **Clear space:** at least the height of the mark's inner spiral on every side. Never stretch, rotate, outline or add effects.

## Iconography

- **Phosphor Icons**, Light weight only (`@phosphor-icons/react`), at 20 or 24px, in `currentColor`.
- Custom icons (the logo mark, the strata diagram) are authored SVG in the same 1.5px stroke.
- No emoji, no Unicode glyphs standing in for icons, no second icon library.

## Shape and depth

- **Radius:**
  - 14px on cards and media
  - 999px only on buttons
  - 8px on inputs
- **Depth:** declare it once per element, either a hairline border or a soft offset shadow (`0 12px 40px -12px rgb(10 11 13 / 0.12)`), never both.
- **Glass:** allowed only for the frosted band over the bottom of book covers and for message cards floating on the sky photograph. Never as general decoration.

## Motion

The motion is in Apple's register: slow, weighted, confident.

- **Easing:** exponential ease-out, `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Durations:** 600 to 900ms for reveals, 200ms for hover.
- **Signature moment:** the expanding sky. A rounded photograph grows to full bleed as the visitor scrolls, with agent message cards rising over it (Motion `useScroll` and `useTransform`).
- **Water trail:** on the expanding sky only, the cursor leaves a soft liquid ripple in the photograph (`components/WaterImage.tsx`, raw WebGL flow map). Mouse and trackpad only; off on touch screens and with reduced motion, where the plain photo shows. Never on text or on more than one image per page.
- **Demo player:** scripted timelines with typing, document scanning, PII redaction wiping across text and a guardrail block.
- **Section reveals:** subtle and varied by content; no identical fade-up on every section.
- **Smooth scroll:** Lenis.
- **Reduced motion:** every animation has a static end state shown when `prefers-reduced-motion` is set.

## Imagery

- **Photography:** real sky, cloud and Mauritian landscape photography (Chamarel, Le Morne, the south-west coast). Record each image's licence and source in `public/images/CREDITS.md`.
- **Blog covers:** pixel-art scenes of Mauritius, in the book-card style from the founder's reference. Generated externally, then cropped to 4:3 and upscaled with Real-ESRGAN via `scripts/prepare-covers.py`. Never shown with hard pixelated scaling.
- **No** stock photos of people in suits, robot hands, glowing brains or abstract node graphs.

## Components and patterns

- **Navigation:** wordmark on the left, four plain text links, one black "Book a review" button on the right. Sticky, with a white background that only appears once you scroll.
- **Buttons:**
  - Primary: black pill, white text.
  - Secondary: text link with an underline offset of 0.2em.
  - Only one primary button per viewport.
- **Demo section:** a step list on the left (01 to 04 is allowed here because the steps are a real sequence); a sticky panel on the right over the sky photograph.
- **Book cards:** blog previews styled as hardback books, with a pixel-art cover and a frosted bottom band.
- **Footer:** link columns with small-caps column headings set in Geist (not mono); a giant Gambetta "Chamarel" wordmark fading to the ground colour at its base; a quiet status line.

## Refused on this site

- Badge or chip pills: announcement pills, "NEW" tags, rows of tag chips
- Eyebrow or kicker labels above headings
- Gradient text
- Emoji
- Em dashes
- Cards with a coloured stripe down one side
- Grids of identical icon cards used as page structure
- Hero metrics (big number, small label)
- Testimonials, client logos or statistics that are not real
- Dark mode at launch
