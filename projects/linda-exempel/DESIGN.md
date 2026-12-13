---
name: Linda Exempel — Kollagets Lager
description: Berättelser i kollageform — the artist's own collaged album, built from the pigments of DRÖMMA-00.
colors:
  paper: "#f5efe1"
  paper-sage: "#e9ecdf"
  paper-rose: "#f0e4dd"
  paper-blue: "#e3ebf2"
  ink: "#2a241d"
  ink-soft: "#544a3d"
  ink-djup: "#1b1712"
  pennan: "#8f8577"
  ockra: "#a7702f"
  ockra-ljus: "#c89523"
  citron: "#d3c943"
  blatt: "#b4cee6"
  rosa: "#ab8977"
  salvia: "#b3baaa"
  vermilion: "#bb3126"
  vermilion-dark: "#94281c"
typography:
  display:
    fontFamily: "\"Charis SIL\", \"Bitstream Charter\", Georgia, serif"
    fontSize: "34px / 44px (600px) / 52px (1200px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  body:
    fontFamily: "\"Charis SIL\", \"Bitstream Charter\", Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "system-ui, \"Segoe UI\", \"Helvetica Neue\", Arimo, \"DejaVu Sans\", sans-serif"
    fontSize: "14px"
    fontWeight: 600
    letterSpacing: "0.09em"
  caption-hand:
    fontFamily: "\"Bradley Hand\", \"Segoe Print\", \"Marker Felt\", \"Comic Sans MS\", \"Z003\", cursive"
    fontSize: "17px"
  wordmark:
    fontFamily: "\"Charis SIL\", Georgia, serif"
    fontSize: "21px"
    fontWeight: 700
  stamp:
    fontFamily: "system-ui sans micro stack"
    fontSize: "22px"
    fontWeight: 700
    letterSpacing: "0.14em"
  lager-numeral:
    fontFamily: "\"Charis SIL\", Georgia, serif"
    fontSize: "34px"
    fontWeight: 700
rounded:
  sharp: "0px"
spacing:
  content: "44px"
  scene: "120px (96px at 600px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sharp}"
    padding: "15px 26px"
  button-primary-hover:
    backgroundColor: "{colors.ink-djup}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sharp}"
    padding: "15px 26px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
---

# Design System: Linda Exempel — Kollagets Lager

## Overview

**Creative North Star: "The Collaged Album" ("Kollagets lager")**

The page is the artist's own collaged album: a mounted, printed paper object, not a website
decorated with artwork. Every surface is ivory paper with a visible graphite tooth; every work
is physically mounted on it — taped at the corners, captioned in handwriting, stamped in
vermilion when archived. The palette is not chosen but *sampled*: each token is a measured
pigment of the painting DRÖMMA-00 (`_assets/linda-konstverk2026.jpg` — in this public copy a blurred placeholder plate; the real plate and its documentation live in bryn1/linda, MC 13405), which the
owner pinned as the binding brand truth.

Density is album-like: generous scene pauses between mounted objects, tight factual groups
inside each mount. Depth is never simulated — the page is flat paper, and depth is carried
entirely by the real photography, solid colour tints, and the one ornament (tape). Motion is
the turning of pages: content settles once and stays; nothing loops except the single held
work, breathing almost imperceptibly.

**Key Characteristics:**
- Ivory paper ground with real grain; no gradients, no shadows, anywhere.
- Pigments sampled from the painting; vermilion is the only accent and never body text.
- The tape mount is the single ornament, on meaningful mounted objects only.
- Charis SIL (Charter lineage) typesets everything the album "printed"; system scripts are the
  artist's handwritten skin; a sans micro-label is the archive voice.
- Corners are sharp; edges are straight; only tape is allowed to be casually placed.

## Colors

The palette is the pigment inventory of one real collage; every hex was sampled from
`linda-konstverk2026.jpg`, so the site and the work can never drift apart.

### Primary
- **Vermilion Båge** (`#bb3126`, sampled arc `#be2d30`): the painted red arc's own red —
  SÅLD stamps, layer numerals, link underlines, hairline accents. Never body text, never a
  fill for large areas.

### Secondary
- **Muster & Ockra** (`#a7702f` field, `#c89523` light field, deep `#7e5220` hover): the
  acrylic fields' mustard/ochre family — the tape skin (`--tape` alpha of `#c89523`), hover
  shades.
- **Citron Aquarell** (`#d3c943`): the lemon watercolour wash — selection background and the
  focus ring inside the dark footer only.

### Tertiary
- **Powder-Blått** (`#b4cee6`), **Dusty Rosa** (`#ab8977`), **Salvia** (`#b3baaa`): the cool
  wash family — section grounds at paper tint (`paper-blue`, `paper-rose`, `paper-sage`).

### Neutral
- **Ivory Papper** (`#f5efe1` + three wash tints): the ground of every page.
- **Kolpennans Bläck** (`#2a241d`, soft `#544a3d`, deep `#1b1712`): text, the focus ring, the
  dark footer close.
- **Blyertspenna** (`#8f8577`): every hairline border and dashed honest-empty slot.

### Named Rules
- **The Painting Is the Palette Rule.** No colour may enter the system that cannot be pointed
  at in DRÖMMA-00. Raw hex exists only inside the `:root` token block of
  `css/tokens.css`; components read `var(--…)` only.
- **The One Voice Rule.** Vermilion carries at most a stamp, a numeral, an underline per view.
  Its rarity is the point; large vermilion areas dissolve the paper world.

## Typography

**Display Font:** Charis SIL (subset woff2, self-hosted, SIL OFL 1.1; fallback Bitstream
Charter, Georgia, serif)
**Body Font:** Charis SIL, regular 400 — same family, printed-caption voice
**Label/Mono Font:** system humanist sans (micro-labels only); **Hand skin:** system hand
stacks (Bradley Hand/Segoe Print, Z003 on Linux) for figcaptions

**Character:** a Charter-lineage book serif — the printed page of the collage era itself —
set close and confident under handwriting that only annotates it.

### Hierarchy
- **Display** (700, 34→44→52px, lh 1.08, tracking −0.015em, word-spacing 0.06em): h1/h2; the
  album's printed title voice.
- **Title** (700, ≈0.47×display): h3 (verkstitel, lager); **h4** ≈0.36×display.
- **Body** (400, 17px, lh 1.65, measure ≤66ch): all prose facts.
- **Label** (600, 14px, tracking 0.09em, uppercase): the archive-sticker voice — nav, dt
  keys, figcaption micro, buttons.
- **Caption-hand** (17px): artwork titles and short notes only; a fact never lives only in
  the hand skin.

### Named Rules
- **The Printed-vs-Handwritten Rule.** Type that speaks for the system is set (Charis); type
  that sounds like Linda's pencil is hand-scripted. Handwriting never carries body text,
  prices, or contact facts alone.

## Layout

Two-rhythm vertical model: **scene** padding (`--pad-scene`: 120px at the `:root` default
— phones included — 96px across --bp-sm→--bp-lg, back to 120px from --bp-lg; measured
2026-12-13, .audits/20261213-0657-audit/, tokens.css:84,109,115)
with `min-height: 62vh` for the hero and Om Linda, versus **content**
padding (44px) for the factual sections — declared ratio ≥2.7:1. Container max 1180px; inset
comes from section-level padding (children are never flush to a coloured ground). Breakpoints
are vocabulary tokens: `--bp-sm 600px / --bp-md 900px / --bp-lg 1200px`; the only media
queries in the build are min-widths at exactly those values. Hero: text column + mounted work
(2 columns at ≥900px); the work keeps its true ratio capped at `min(58vh, 560px)` so name,
both CTAs and the real artwork all sit in the first viewport at 1440 and at 375. Detaljer: 1→2
→4 columns. Footer runs full-bleed dark as the graphite close.

## Elevation & Depth

No shadow exists in this system: zero `box-shadow`, zero gradients. Depth is carried by the
declared trio — **photography** (the real work photos are the only deep imagery), **solid
tint** (flat wash grounds per section), and **paper motif** (grain + the tape mount). Hover
lift is a 4px translate, not a shadow.

**Real-perspective depth (amendment 2, CSS-3D):** the three mount hosts (`.hero-art`,
`.verks-bild`, `.om-portrett`) carry `perspective: 1100px` and are clipped
(`overflow: clip; overflow-clip-margin: 28px`) so a tilt can never leak into document
overflow. The hero plate follows the pointer within ±2.5° (rotateX/rotateY, fine-pointer +
no-preference guarded, reset flat on leave); the verk and portrait plates enter from a 5°
rotateX settle. The ladder verdict lives in BASELINE: no 3D object exists (a photographed
flat collage), so CSS transforms are the cheapest rung that answers the need — model-viewer
and three.js rejected.

**Painted-by-scroll (amendment 2):** content arrives in Linda's method order — aquarell wash
spreading (`clip-path` circle), akryl field laid (top-down inset wipe), torn paper and photo
fragments settling onto their rest tilt, pencil strokes wiped last — scrubbed per element by
native `animation-timeline: view()` (no gsap, no ScrollTrigger). The cover paints itself once
on load: wash, then the handwritten caption drawn 950 ms later. End states are identical to
v1 under reduce, no-JS and print.

### Named Rules
- **The Flat Paper Rule.** Paper does not glow. Any future depth must come from a real
  photograph, a flat tint, or the tape — never from a shadow token.

## Shapes

All corners are sharp (0px). Borders are pencil-hairline (`1px solid var(--pennan)` or the
`--linje` rule tint) or 2px ink on interactive objects. Dashed 2px `--pennan` is reserved for
honesty states — the empty "fler verk" slot and the demo band. A rectangular plate carries an
inner `overflow: hidden` only to clip the single breathing image. The one silhouette break is
the tape strip (86×26px, alpha ochre, rotated ±4–5°) on plate corners; nothing else rotates
except nothing — the SÅLD stamp sits straight.

## Components

### Buttons
- **Shape:** sharp rectangles (0px), 2px ink border, uppercase micro-label voice.
- **Primary:** ink ground with paper text (`15px 26px` padding); hover deepens to `--ink-djup`.
- **Secondary:** transparent with ink border; hover fills ink (paper text) — the same-channel
  swap, never a new hue.
- **Hover / Focus:** color swaps only (≤140ms); `:focus-visible` is a 3px ink ring at 2px
  offset (citron in the footer, ≥3:1 on every ground).

### Navigation
Static header (no sticky chrome): wordmark left in display serif; uppercase micro links right,
wrapping on phones. Vermilion underline on hover only.

### Cards / Plates
- **Corner Style:** sharp; **Background:** `--paper` with 1px pencil border; caption strip
  beneath the image inside the plate (`--linje` top rule).
- **Border:** pencil hairline; honesty states dashed.
- **Signature — the tape mount (`data-tape`):** two translucent ochre strips, top corners,
  ∓4–5°, pointer-painting only. Defined once in `css/base.css`, repeated on hero plate, work
  plate, four detalj plates, portrait, sålda demo card, empty slot, visit card, contact cards.

### Signature — SÅLD stamp
Straight vermilion block, paper text, 22px 700, tracking 0.14em, 2px dark-vermilion border;
`aria-hidden` label paired with visible text marking the card as demo state.

### Signature — lager sheet fan
Numbered method sheets (Charis numerals in vermilion) tilted at rest −0.35°/+0.45° like
pressed pages; each sheet's paint-in reveal composes onto its rest pose via the local
`--hall` custom property. The five sheets arrive scrubbed **in Linda's painting order** —
1 wash-spread, 2 akryl-wipe, 3 torn settle, 4 fragment settle, 5 pencil-wipe — the section's
motion IS its content.

## Do's and Don'ts

### Do:
- **Do** sample every new colour from a real work photo before it joins the token block.
- **Do** keep the tape mount's two-strip grammar; it is the only ornament.
- **Do** mark every demo/placeholder state honestly (dashed border + `Demoläge: Linda fyller
  i` micro + `[PLACEHOLDER …]` HTML comment beside it). The "fler verk" slot states the real
  inventory (one work shown) and points at the artist's Instagram for the running process —
  never at invented works.
- **Do** degrade fully: content painted visible without JS; under `prefers-reduced-motion`
  everything sits in its end state (the rest poses stay).
- **Do** keep contact in one channel: the same `tel:`/`mailto:` links repeated verbatim
  wherever contact is offered.

### Don't:
- **Don't** ship a raw hex outside the `:root` block, a `box-shadow`, or a gradient — the
  mechanical gate rejects all three.
- **Don't** rotate text elements that carry contrast (the stamp sits straight; rotation broke
  both its hit-painting and its sampled contrast).
- **Don't** fake torn edges in CSS — the real torn edge is a photographed detalj (`detalj-kant`).
- **Don't** invent prices, sold-states, hours, or biography; every word is spec.md's.
- **Don't** load any remote asset (fonts, CDN, embeds); a Google-Maps href is the only
  outbound navigation allowed by the brief.
